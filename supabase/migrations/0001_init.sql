-- School Management — initial schema (Step 2)
-- Run this ONE file once in the Supabase SQL editor on a fresh project.
-- Children's data is protected by Row Level Security on EVERY table below.
-- Grading scales live only in tables (grade_scales / division_scales),
-- never hardcoded in application code.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enum
-- ---------------------------------------------------------------------------
create type public.user_role as enum ('admin', 'teacher', 'parent', 'student');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role public.user_role not null default 'parent',
  created_at timestamptz not null default now()
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  registration_number text not null unique,
  full_name text not null,
  gender text not null check (gender in ('M', 'F')),
  date_of_birth date,
  form integer not null check (form between 1 and 6),
  stream text,
  user_id uuid unique references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.guardians (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  user_id uuid unique references auth.users (id) on delete set null
);

create table public.student_guardians (
  student_id uuid not null references public.students (id) on delete cascade,
  guardian_id uuid not null references public.guardians (id) on delete cascade,
  relationship text not null,
  primary key (student_id, guardian_id)
);

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name_sw text not null,
  name_en text not null
);

create table public.teacher_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete cascade,
  form integer not null check (form between 1 and 6),
  stream text,
  unique (teacher_id, subject_id, form, stream)
);

create table public.exam_types (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name_sw text not null,
  name_en text not null
);

create table public.results (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete cascade,
  exam_type_id uuid not null references public.exam_types (id) on delete cascade,
  academic_year integer not null,
  -- Number of terms per year is still to be confirmed with the school,
  -- so term is kept flexible: any positive integer, no hard upper limit.
  term integer not null check (term >= 1),
  marks numeric not null check (marks between 0 and 100),
  entered_by uuid not null references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, subject_id, exam_type_id, academic_year, term)
);

-- Forms 1-3 use the o_level scale for now (to be confirmed with the school
-- academic office). All scales stay in tables so this can change with data only.
create table public.grade_scales (
  level text not null check (level in ('o_level', 'a_level')),
  grade text not null,
  min_mark integer not null,
  max_mark integer not null,
  points integer not null,
  primary key (level, grade),
  check (min_mark <= max_mark)
);

create table public.division_scales (
  level text not null check (level in ('o_level', 'a_level')),
  division text not null,
  min_points integer not null,
  max_points integer not null,
  primary key (level, division),
  check (min_points <= max_points)
);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer, fixed search_path)
-- These let policies check relationships without causing recursive RLS.
-- ---------------------------------------------------------------------------
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create function public.is_parent_of_student(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.student_guardians sg
    join public.guardians g on g.id = sg.guardian_id
    where sg.student_id = p_student_id
      and g.user_id = auth.uid()
  );
$$;

create function public.teaches_student(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.students s
    join public.teacher_assignments ta
      on ta.form = s.form
     and (ta.stream is null or ta.stream = s.stream)
    where s.id = p_student_id
      and ta.teacher_id = auth.uid()
  );
$$;

create function public.teaches_student_subject(p_student_id uuid, p_subject_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.students s
    join public.teacher_assignments ta
      on ta.form = s.form
     and (ta.stream is null or ta.stream = s.stream)
    where s.id = p_student_id
      and ta.subject_id = p_subject_id
      and ta.teacher_id = auth.uid()
  );
$$;

create function public.is_my_guardian(p_guardian_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.guardians g
    where g.id = p_guardian_id
      and g.user_id = auth.uid()
  );
$$;

create function public.is_student_self(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.students s
    where s.id = p_student_id
      and s.user_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
-- New auth user -> profiles row with role 'parent'.
-- The role is ALWAYS hardcoded to 'parent' here. It is NEVER read from
-- user-supplied metadata, so nobody can sign up as admin by editing metadata.
-- Only an admin can change a role afterwards (see policies + trigger below).
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    'parent'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Belt and braces: even if a policy allowed an UPDATE, a non-admin
-- can never change their own (or anyone's) role or id.
create function public.prevent_non_admin_role_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- auth.uid() is null only for trusted direct database connections
  -- (Supabase SQL Editor bootstrap / backend service), never for a
  -- signed-in app user. That trusted path must be able to create the
  -- first admin; signed-in non-admin users are always blocked here.
  if (new.role is distinct from old.role or new.id is distinct from old.id)
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'Only an admin can change a role';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_role
  before update on public.profiles
  for each row execute function public.prevent_non_admin_role_change();

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger results_set_updated_at
  before update on public.results
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Indexes (foreign keys + students form/stream)
-- ---------------------------------------------------------------------------
create index students_form_stream_idx on public.students (form, stream);
create index students_user_id_idx on public.students (user_id);
create index guardians_user_id_idx on public.guardians (user_id);
create index student_guardians_guardian_id_idx on public.student_guardians (guardian_id);
create index teacher_assignments_teacher_id_idx on public.teacher_assignments (teacher_id);
create index teacher_assignments_subject_id_idx on public.teacher_assignments (subject_id);
create index teacher_assignments_form_stream_idx on public.teacher_assignments (form, stream);
create index results_student_id_idx on public.results (student_id);
create index results_subject_id_idx on public.results (subject_id);
create index results_exam_type_id_idx on public.results (exam_type_id);
create index results_entered_by_idx on public.results (entered_by);

-- ---------------------------------------------------------------------------
-- Row Level Security: enabled on EVERY table. No table is left without RLS.
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.guardians enable row level security;
alter table public.student_guardians enable row level security;
alter table public.subjects enable row level security;
alter table public.teacher_assignments enable row level security;
alter table public.exam_types enable row level security;
alter table public.results enable row level security;
alter table public.grade_scales enable row level security;
alter table public.division_scales enable row level security;

-- Table privileges for the API roles. RLS below still filters every row.
-- (No access is granted to anon; signed-in users go through RLS policies.)
grant select, insert, update, delete
  on public.profiles, public.students, public.guardians, public.student_guardians,
     public.subjects, public.teacher_assignments, public.exam_types, public.results,
     public.grade_scales, public.division_scales
  to authenticated;

-- ---------------------------------------------------------------------------
-- Policies — profiles
-- ---------------------------------------------------------------------------
create policy profiles_select_own_or_admin
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

-- Users may update their own row (e.g. full_name), admin may update any row.
-- The profiles_protect_role trigger additionally blocks non-admin role changes.
create policy profiles_update_own_or_admin
  on public.profiles for update
  to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy profiles_insert_admin
  on public.profiles for insert
  to authenticated
  with check (public.is_admin());

create policy profiles_delete_admin
  on public.profiles for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — students
-- ---------------------------------------------------------------------------
create policy students_select_admin_teacher_parent_self
  on public.students for select
  to authenticated
  using (
    public.is_admin()
    or public.teaches_student(id)
    or public.is_parent_of_student(id)
    or user_id = auth.uid()
  );

create policy students_insert_admin
  on public.students for insert
  to authenticated
  with check (public.is_admin());

create policy students_update_admin
  on public.students for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy students_delete_admin
  on public.students for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — guardians (admin full; parent own records only; no teacher access)
-- ---------------------------------------------------------------------------
create policy guardians_select_admin_or_own
  on public.guardians for select
  to authenticated
  using (public.is_admin() or user_id = auth.uid());

create policy guardians_insert_admin
  on public.guardians for insert
  to authenticated
  with check (public.is_admin());

create policy guardians_update_admin
  on public.guardians for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy guardians_delete_admin
  on public.guardians for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — student_guardians (admin full; parent own links only; no teachers)
-- ---------------------------------------------------------------------------
create policy student_guardians_select_admin_or_own
  on public.student_guardians for select
  to authenticated
  using (public.is_admin() or public.is_my_guardian(guardian_id));

create policy student_guardians_insert_admin
  on public.student_guardians for insert
  to authenticated
  with check (public.is_admin());

create policy student_guardians_update_admin
  on public.student_guardians for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy student_guardians_delete_admin
  on public.student_guardians for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — teacher_assignments (admin full; teacher own rows)
-- ---------------------------------------------------------------------------
create policy teacher_assignments_select_admin_or_own
  on public.teacher_assignments for select
  to authenticated
  using (public.is_admin() or teacher_id = auth.uid());

create policy teacher_assignments_insert_admin
  on public.teacher_assignments for insert
  to authenticated
  with check (public.is_admin());

create policy teacher_assignments_update_admin
  on public.teacher_assignments for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy teacher_assignments_delete_admin
  on public.teacher_assignments for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — results
-- Teacher: only for students in the form/stream AND subject they teach,
--          and entered_by must equal auth.uid().
-- Parent:  only their own children's results.
-- Student: only their own results.
-- Admin:   full access. Delete: admin only.
-- ---------------------------------------------------------------------------
create policy results_select_admin_teacher_parent_student
  on public.results for select
  to authenticated
  using (
    public.is_admin()
    or public.teaches_student_subject(student_id, subject_id)
    or public.is_parent_of_student(student_id)
    or public.is_student_self(student_id)
  );

create policy results_insert_admin_or_assigned_teacher
  on public.results for insert
  to authenticated
  with check (
    public.is_admin()
    or (
      entered_by = auth.uid()
      and public.teaches_student_subject(student_id, subject_id)
    )
  );

create policy results_update_admin_or_assigned_teacher
  on public.results for update
  to authenticated
  using (
    public.is_admin()
    or public.teaches_student_subject(student_id, subject_id)
  )
  with check (
    public.is_admin()
    or (
      entered_by = auth.uid()
      and public.teaches_student_subject(student_id, subject_id)
    )
  );

create policy results_delete_admin
  on public.results for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Policies — lookup tables (subjects, exam_types, grade_scales, division_scales)
-- Every signed-in user can SELECT; only admin can change them.
-- ---------------------------------------------------------------------------
create policy subjects_select_authenticated
  on public.subjects for select to authenticated
  using (auth.uid() is not null);

create policy subjects_insert_admin
  on public.subjects for insert to authenticated
  with check (public.is_admin());

create policy subjects_update_admin
  on public.subjects for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy subjects_delete_admin
  on public.subjects for delete to authenticated
  using (public.is_admin());

create policy exam_types_select_authenticated
  on public.exam_types for select to authenticated
  using (auth.uid() is not null);

create policy exam_types_insert_admin
  on public.exam_types for insert to authenticated
  with check (public.is_admin());

create policy exam_types_update_admin
  on public.exam_types for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy exam_types_delete_admin
  on public.exam_types for delete to authenticated
  using (public.is_admin());

create policy grade_scales_select_authenticated
  on public.grade_scales for select to authenticated
  using (auth.uid() is not null);

create policy grade_scales_insert_admin
  on public.grade_scales for insert to authenticated
  with check (public.is_admin());

create policy grade_scales_update_admin
  on public.grade_scales for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy grade_scales_delete_admin
  on public.grade_scales for delete to authenticated
  using (public.is_admin());

create policy division_scales_select_authenticated
  on public.division_scales for select to authenticated
  using (auth.uid() is not null);

create policy division_scales_insert_admin
  on public.division_scales for insert to authenticated
  with check (public.is_admin());

create policy division_scales_update_admin
  on public.division_scales for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy division_scales_delete_admin
  on public.division_scales for delete to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Seed data (NECTA grading)
-- ---------------------------------------------------------------------------
insert into public.exam_types (code, name_sw, name_en) values
  ('quiz', 'Jaribio la kawaida', 'Quiz'),
  ('midterm', 'Mtihani wa kati ya muhula', 'Midterm test'),
  ('terminal', 'Mtihani wa mwisho wa muhula', 'Terminal test'),
  ('mock', 'Mtihani wa mock', 'Mock test')
on conflict (code) do nothing;

insert into public.subjects (code, name_sw, name_en) values
  ('KIS', 'Kiswahili', 'Kiswahili'),
  ('ENG', 'Kiingereza', 'English'),
  ('MAT', 'Hisabati', 'Mathematics'),
  ('BIO', 'Biolojia', 'Biology'),
  ('CHE', 'Kemia', 'Chemistry'),
  ('PHY', 'Fizikia', 'Physics'),
  ('GEO', 'Jiografia', 'Geography'),
  ('HIS', 'Historia', 'History'),
  ('CIV', 'Uraia', 'Civics')
on conflict (code) do nothing;

-- O-level grades
insert into public.grade_scales (level, grade, min_mark, max_mark, points) values
  ('o_level', 'A', 75, 100, 1),
  ('o_level', 'B', 65, 74, 2),
  ('o_level', 'C', 45, 64, 3),
  ('o_level', 'D', 30, 44, 4),
  ('o_level', 'F', 0, 29, 5),
-- A-level grades
  ('a_level', 'A', 80, 100, 1),
  ('a_level', 'B', 70, 79, 2),
  ('a_level', 'C', 60, 69, 3),
  ('a_level', 'D', 50, 59, 4),
  ('a_level', 'E', 40, 49, 5),
  ('a_level', 'S', 35, 39, 6),
  ('a_level', 'F', 0, 34, 7)
on conflict (level, grade) do nothing;

-- O-level divisions (sum of best 7 subjects)
insert into public.division_scales (level, division, min_points, max_points) values
  ('o_level', 'I', 7, 17),
  ('o_level', 'II', 18, 21),
  ('o_level', 'III', 22, 25),
  ('o_level', 'IV', 26, 33),
  ('o_level', '0', 34, 35),
-- A-level divisions (sum of 3 principal subjects)
  ('a_level', 'I', 3, 9),
  ('a_level', 'II', 10, 12),
  ('a_level', 'III', 13, 17),
  ('a_level', 'IV', 18, 19),
  ('a_level', '0', 20, 21)
on conflict (level, division) do nothing;

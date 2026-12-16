# Testing security (RLS) — step by step

This checks that the database rules really protect children's data.
Do this **before** building any screens.

**Important:** the Supabase Table Editor runs as the database owner and
bypasses Row Level Security (RLS). Testing there gives a false result.
Instead, below you will "impersonate" each test user in the SQL Editor,
so RLS applies like it will in the app.

You need 5 test users: **admin, teacher, parent A, parent B, student**.

---

## Step 0 — Run the migration

1. Open your Supabase project → **SQL Editor**.
2. Paste all of `supabase/migrations/0001_init.sql` and click **Run**.
   It should finish with no errors.

## Step 1 — Create the 5 test users

1. Go to **Authentication → Users → Add user** (or "Create a new user").
2. Create these 5 users with strong test passwords (confirm the email
   if Supabase asks):

   | User | Email (example) | What they are |
   |------|-----------------|---------------|
   | Admin | `admin@test.local` | Will be promoted to admin below |
   | Teacher | `teacher@test.local` | Teacher of Form 2 Mathematics only |
   | Parent A | `parent-a@test.local` | Parent of the Form 2 student |
   | Parent B | `parent-b@test.local` | Parent of the Form 3 student |
   | Student | `student@test.local` | The Form 2 student, with own login |

3. When a user is created, a `profiles` row is created automatically
   with role `parent`. Check in **Table Editor → profiles**.
   All 5 should say `parent` at this point. That is correct —
   the trigger never trusts a role sent by the user.

## Step 2 — Find each user's UUID

In the SQL Editor, run:

```sql
select id, email from auth.users order by email;
```

Copy each UUID. You will need them in Step 3 and Step 4.
Write them down next to the names (admin, teacher, parent A, parent B, student).

## Step 3 — Promote admin and teacher (SQL Editor, as database owner)

```sql
-- Replace the emails with your real test emails.
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'admin@test.local');

update public.profiles set role = 'teacher'
where id = (select id from auth.users where email = 'teacher@test.local');
```

Parents stay `parent`. The student stays `parent` in `profiles` for this
test — students are identified by `students.user_id`, and their results
access is tested in Step 6. (You can also set the student profile role to
`student`; the policies do not depend on it.)

## Step 4 — Create test students, guardians and the teacher assignment

Run this in the SQL Editor (replace the emails with yours):

```sql
-- Teacher teaches Form 2, Mathematics, all streams (stream = null)
insert into public.teacher_assignments (teacher_id, subject_id, form, stream)
select
  (select id from auth.users where email = 'teacher@test.local'),
  (select id from public.subjects where code = 'MAT'),
  2,
  null;
```

```sql
-- Form 2 student = child of Parent A, also the "student" login user
insert into public.students (registration_number, full_name, gender, date_of_birth, form, stream, user_id)
values (
  'TEST-2026-001', 'Amina Test', 'F', '2012-03-04', 2, 'A',
  (select id from auth.users where email = 'student@test.local')
);

-- Form 3 student = child of Parent B
insert into public.students (registration_number, full_name, gender, date_of_birth, form, stream)
values ('TEST-2026-002', 'Baraka Test', 'M', '2011-07-08', 3, 'A', null);
```

```sql
-- Guardians linked to the parent logins
insert into public.guardians (full_name, phone, user_id)
values ('Mzazi A Test', '0700000001',
  (select id from auth.users where email = 'parent-a@test.local'));

insert into public.guardians (full_name, phone, user_id)
values ('Mzazi B Test', '0700000002',
  (select id from auth.users where email = 'parent-b@test.local'));
```

```sql
-- Link each child to their parent
insert into public.student_guardians (student_id, guardian_id, relationship)
select
  (select id from public.students where registration_number = 'TEST-2026-001'),
  (select id from public.guardians where user_id = (select id from auth.users where email = 'parent-a@test.local')),
  'mother';

insert into public.student_guardians (student_id, guardian_id, relationship)
select
  (select id from public.students where registration_number = 'TEST-2026-002'),
  (select id from public.guardians where user_id = (select id from auth.users where email = 'parent-b@test.local')),
  'father';
```

Now add one result for each student, as admin data (SQL Editor):

```sql
insert into public.results (student_id, subject_id, exam_type_id, academic_year, term, marks, entered_by)
values (
  (select id from public.students where registration_number = 'TEST-2026-001'),
  (select id from public.subjects where code = 'MAT'),
  (select id from public.exam_types where code = 'terminal'),
  2026, 1, 82,
  (select id from auth.users where email = 'admin@test.local')
),
(
  (select id from public.students where registration_number = 'TEST-2026-002'),
  (select id from public.subjects where code = 'ENG'),
  (select id from public.exam_types where code = 'terminal'),
  2026, 1, 77,
  (select id from auth.users where email = 'admin@test.local')
);
```

Also add an English result for the Form 2 student (the teacher does
**not** teach Form 2 English — you need this for Test 4):

```sql
insert into public.results (student_id, subject_id, exam_type_id, academic_year, term, marks, entered_by)
values (
  (select id from public.students where registration_number = 'TEST-2026-001'),
  (select id from public.subjects where code = 'ENG'),
  (select id from public.exam_types where code = 'terminal'),
  2026, 1, 90,
  (select id from auth.users where email = 'admin@test.local')
);
```

## Step 5 — How to impersonate a user in the SQL Editor

Use this template. Replace `USER_UUID` with that user's UUID from Step 2.

```sql
begin;
select set_config(
  'request.jwt.claims',
  json_build_object('sub', 'USER_UUID', 'role', 'authenticated')::text,
  true
);
set local role authenticated;

-- your test query here

rollback;
```

- `set local role authenticated` makes RLS apply.
- `rollback` at the end removes any test changes and resets the role.
- Run **one test at a time**, then rollback before the next.

---

## Step 6 — The tests

### Test 1 — Parent A cannot see Parent B's child ✅

Impersonate **Parent A**, then run:

```sql
select registration_number, full_name, form from public.students;
select full_name, phone from public.guardians;
select r.marks from public.results r
join public.students s on s.id = r.student_id;
```

Expected:

- [ ] `students` shows **only** `TEST-2026-001` (their child). No Form 3 student.
- [ ] `guardians` shows **only** Parent A's own record.
- [ ] `results` shows **only** their child's results.

Then impersonate **Parent B** and repeat. Expected: only `TEST-2026-002`.

> This proves: parent A cannot see parent B's child.

### Test 2 — Teacher cannot see Form 3 students ✅

Impersonate the **teacher**, then run:

```sql
select registration_number, full_name, form, stream from public.students;
select * from public.guardians;
select s.registration_number, sub.code, r.marks
from public.results r
join public.students s on s.id = r.student_id
join public.subjects sub on sub.id = r.subject_id;
```

Expected:

- [ ] `students` shows **only Form 2** students. No Form 3 student.
- [ ] `guardians` shows **0 rows** (teachers have no access to guardians).
- [ ] `results` shows **only Form 2 Mathematics** results:
      not the Form 2 English result, and not the Form 3 English result.

> This proves: the teacher cannot see Form 3 students, and only sees
> results for the subject they teach.

Optional stream check: update the assignment to
`stream = 'A'` (as admin in Step 4 style), then repeat as teacher —
only Form 2 stream A students should appear. Change it back afterwards
if you want all Form 2 streams.

### Test 3 — Teacher cannot enter marks for a subject they are not assigned ✅

Impersonate the **teacher**. First the **bad** insert — Form 2 **English**
(teacher only teaches Mathematics), with `entered_by` = teacher's own UUID:

```sql
insert into public.results (student_id, subject_id, exam_type_id, academic_year, term, marks, entered_by)
values (
  (select id from public.students where registration_number = 'TEST-2026-001'),
  (select id from public.subjects where code = 'ENG'),
  (select id from public.exam_types where code = 'quiz'),
  2026, 1, 55,
  'TEACHER_UUID'
);
```

Expected:

- [ ] Error: `new row violates row-level security policy`.
      The mark was **not** saved.

Also try a Form 3 Mathematics insert as the teacher (subject matches,
form does not). Expected: same RLS error.

Now the **good** insert — Form 2 Mathematics, `entered_by` = teacher:

```sql
insert into public.results (student_id, subject_id, exam_type_id, academic_year, term, marks, entered_by)
values (
  (select id from public.students where registration_number = 'TEST-2026-001'),
  (select id from public.subjects where code = 'MAT'),
  (select id from public.exam_types where code = 'quiz'),
  2026, 1, 66,
  'TEACHER_UUID'
);
```

Expected:

- [ ] It succeeds. (If you wrapped the test in `begin; ... rollback;`,
      it disappears again afterwards — that is fine, it proved the point.)

Also try inserting with `entered_by` set to somebody else's UUID.
Expected: RLS error.

> This proves: the teacher cannot enter marks for a subject they are
> not assigned to, cannot enter marks for other forms, and cannot
> pretend somebody else entered the marks.

### Test 4 — Student cannot change their own role ✅

Impersonate the **student**, then run:

```sql
update public.profiles
set role = 'admin'
where id = auth.uid();

select role from public.profiles where id = auth.uid();
```

Expected:

- [ ] Error: `Only an admin can change a role` (or an RLS error).
- [ ] The role is **still not** `admin` afterwards.

Also check what the student can see:

```sql
select s.registration_number, sub.code, r.marks
from public.results r
join public.students s on s.id = r.student_id
join public.subjects sub on sub.id = r.subject_id;

select registration_number, full_name from public.students;
```

Expected:

- [ ] Results: **only their own** results.
- [ ] Students: **only their own row**.

> This proves: a student cannot change their own role, and can only
> see their own record and results.

### Test 5 — Signing up cannot make you admin (metadata trick) ✅

1. In **Authentication → Users**, create a new user `sneaky@test.local`.
2. If the form lets you add user metadata, add: `{"role": "admin"}`.
   (If the dashboard does not offer metadata, skip this test — the
   trigger never reads `role` from metadata either way.)
3. Open **Table Editor → profiles** and find the new user.

Expected:

- [ ] The new profile role is **`parent`**, not `admin`.

### Test 6 — Nobody signed in sees nothing ✅

Without impersonating anyone (plain SQL Editor is the owner, so instead
use the REST API from a terminal, or simply trust this check):

- Call the REST endpoint for `students` **without** a user token
  (anon key only). Expected: **0 rows** or an error — never student data.

You can do this later from the app too: the app must require login
before showing any student data.

---

## Step 7 — Clean up test data when finished

Delete the test rows (SQL Editor, as owner). Order matters because of
links:

```sql
delete from public.results
where entered_by in (select id from auth.users where email like '%@test.local');

delete from public.student_guardians
where student_id in (select id from public.students where registration_number like 'TEST-%');

delete from public.guardians
where user_id in (select id from auth.users where email like '%@test.local');

delete from public.students where registration_number like 'TEST-%';

delete from public.teacher_assignments
where teacher_id in (select id from auth.users where email = 'teacher@test.local');
```

Then delete the `@test.local` users in **Authentication → Users**.
Their `profiles` rows are deleted automatically (foreign key cascade).

---

## If a test fails

- **Stop.** Do not build screens on top of broken rules.
- Note which test failed and the exact error message.
- Common cause: you forgot `set local role authenticated;`, or you
  tested in the Table Editor (which bypasses RLS).
- Fix the policy in `0001_init.sql`, re-run the whole file on a fresh
  project, and test again from Step 0.

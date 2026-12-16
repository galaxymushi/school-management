"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

type Profile = {
  full_name: string | null;
  role: string;
};

const roleLabels: Record<string, string> = {
  admin: "Msimamizi",
  teacher: "Mwalimu",
  parent: "Mzazi",
  student: "Mwanafunzi",
};

function CapIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4 2.5 9 12 14l9.5-5z" />
      <path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5" />
      <path d="M21.5 9v5" />
    </svg>
  );
}

function GridIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3.5 19c.8-2.8 2.9-4.5 5.5-4.5s4.7 1.7 5.5 4.5" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16.2 14.7c2 .3 3.5 1.8 4.1 4.3" />
    </svg>
  );
}

function BoardIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M12 16v3M8.5 21 12 19l3.5 2" />
      <path d="M7 9h4M7 12.5h7" />
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4v16h16" />
      <path d="M8.5 16v-4.5M12.5 16V8M16.5 16v-7" />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 7.8h.01" />
    </svg>
  );
}

function EditIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h4.5L20 8.5a2.1 2.1 0 0 0-3-3L5.5 17z" />
      <path d="M14.5 7.5l2 2" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

const navItems = [
  { label: "Muhtasari", href: "/dashboard", Icon: GridIcon },
  { label: "Wanafunzi", href: "/dashboard/students", Icon: UsersIcon },
  { label: "Walimu", href: "/dashboard/teachers", Icon: BoardIcon },
  { label: "Matokeo", href: "/dashboard/results", Icon: ChartIcon },
  { label: "Kuingiza matokeo", href: "/dashboard/results/entry", Icon: EditIcon },
  { label: "Msimamizi", href: "/dashboard/admin", Icon: ShieldIcon },
];

export default function DashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [preview, setPreview] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.auth.getUser();

        if (cancelled) return;

        if (error) {
          // Backend is not reachable yet: show the screens in preview mode
          // so the appearance can be reviewed. Once Supabase is connected,
          // a logged out visitor is redirected to the login page below.
          setPreview(true);
          return;
        }

        if (!data.user) {
          router.replace("/login");
          return;
        }

        setUser(data.user);

        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", data.user.id)
          .maybeSingle();

        if (cancelled) return;

        if (profileError) {
          setNotice(
            "Imeshindwa kupata jukumu lako kwenye database. Mfumo bado haujaunganishwa kikamilifu.",
          );
        } else {
          setProfile(profileData as Profile | null);
        }
      } catch {
        if (!cancelled) {
          setPreview(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [router]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // Even if the network call fails, return to the login page.
    }
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <p className="text-slate-600" role="status">
          Inapakia...
        </p>
      </main>
    );
  }

  const roleLabel = profile?.role
    ? (roleLabels[profile.role] ?? profile.role)
    : null;

  const linkClass = (href: string) =>
    pathname === href
      ? "border-blue-700 bg-blue-700 text-white"
      : "border-white/70 bg-white/70 text-slate-700 backdrop-blur hover:border-blue-600 hover:text-blue-800";

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 shadow-sm shadow-blue-900/5 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-lg ${focusRing}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-700 text-white">
              <CapIcon className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-slate-900">
                Usimamizi wa Shule
              </span>
              <span className="block text-xs text-slate-500">
                Fomu 1 hadi 6
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {preview ? (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
                Hali ya majaribio
              </span>
            ) : null}
            {roleLabel ? (
              <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 sm:inline-flex">
                {roleLabel}
              </span>
            ) : null}
            {user?.email ? (
              <span className="hidden max-w-56 truncate text-sm text-slate-600 md:block">
                {user.email}
              </span>
            ) : null}
            {preview ? (
              <Link
                href="/login"
                className={`rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
              >
                Ingia
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className={`rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
              >
                {loggingOut ? "Inatoka..." : "Toka"}
              </button>
            )}
          </div>
        </div>
      </header>

      {preview || notice ? (
        <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
          {preview ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
            >
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>
                Unaangalia mwonekano bila kuingia (hali ya majaribio). Login
                halisi itafanya kazi baada ya kuunganisha Supabase.
              </span>
            </div>
          ) : null}
          {notice ? (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
            >
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{notice}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:py-8">
        <aside className="shrink-0 lg:w-60">
          <nav
            aria-label="Sehemu za mfumo"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {navItems.map(({ label, href, Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${linkClass(href)} ${focusRing}`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            ))}
            <span
              aria-disabled="true"
              className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap text-slate-400"
            >
              <HomeIcon className="h-5 w-5" />
              Wazazi
              <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500">
                Inakuja
              </span>
            </span>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: ReactNode }) {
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
      {children}
    </svg>
  );
}

const CapIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4 2.5 9 12 14l9.5-5z" />
    <path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5" />
    <path d="M21.5 9v5" />
  </Svg>
);
const GridIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </Svg>
);
const UsersIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3.5 19c.8-2.8 2.9-4.5 5.5-4.5s4.7 1.7 5.5 4.5" />
    <circle cx="17" cy="9" r="2.6" />
    <path d="M16.2 14.7c2 .3 3.5 1.8 4.1 4.3" />
  </Svg>
);
const BoardIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M12 16v3M8.5 21 12 19l3.5 2" />
    <path d="M7 9h4M7 12.5h7" />
  </Svg>
);
const BookIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
    <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z" />
    <path d="M8 7h8M8 10.5h6" />
  </Svg>
);
const ChartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 4v16h16" />
    <path d="M8.5 16v-4.5M12.5 16V8M16.5 16v-7" />
  </Svg>
);
const EditIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20h4.5L20 8.5a2.1 2.1 0 0 0-3-3L5.5 17z" />
    <path d="M14.5 7.5l2 2" />
  </Svg>
);
const ShieldIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
);
const CalendarIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
);
const CashIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M6.5 12h.01M17.5 12h.01" />
  </Svg>
);
const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);
const MegaphoneIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1z" />
    <path d="M16 8.5a5 5 0 0 1 0 7" />
  </Svg>
);
const FileIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h6" />
  </Svg>
);
const SettingsIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" />
  </Svg>
);
const BellIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </Svg>
);
const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-3.8-3.8" />
  </Svg>
);
const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
const InfoIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <path d="M12 7.8h.01" />
  </Svg>
);
const LogoutIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14 4h-8v16h8" />
    <path d="M10 12h11M18 8.5l3.5 3.5-3.5 3.5" />
  </Svg>
);

type NavItem = {
  label: string;
  href: string | null;
  Icon: (props: IconProps) => ReactNode;
};

const navSections: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Shule",
    items: [
      { label: "Muhtasari", href: "/dashboard", Icon: GridIcon },
      { label: "Wanafunzi", href: "/dashboard/students", Icon: UsersIcon },
      { label: "Walimu", href: "/dashboard/teachers", Icon: BoardIcon },
      { label: "Madarasa", href: "/dashboard/classes", Icon: BookIcon },
    ],
  },
  {
    title: "Taaluma",
    items: [
      { label: "Matokeo", href: "/dashboard/results", Icon: ChartIcon },
      {
        label: "Kuingiza matokeo",
        href: "/dashboard/results/entry",
        Icon: EditIcon,
      },
    ],
  },
  {
    title: "Usimamizi",
    items: [
      { label: "Msimamizi", href: "/dashboard/admin", Icon: ShieldIcon },
      { label: "Mahudhurio", href: "/dashboard/attendance", Icon: CalendarIcon },
      { label: "Fedha", href: "/dashboard/finance", Icon: CashIcon },
      { label: "Ratiba", href: "/dashboard/timetable", Icon: ClockIcon },
      { label: "Mawasiliano", href: "/dashboard/communications", Icon: MegaphoneIcon },
      { label: "Ripoti", href: "/dashboard/reports", Icon: FileIcon },
      { label: "Mipangilio", href: "/dashboard/settings", Icon: SettingsIcon },
    ],
  },
];

const sampleNotifications = [
  "Mwalimu John Pallangyo aliingiza alama za Mathematics, Fomu 2.",
  "Mwanafunzi mpya MFN-009 alisajiliwa.",
  "Matokeo ya Muhula wa 1 yanasubiri kuidhinishwa.",
];

export default function DashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [preview, setPreview] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [query, setQuery] = useState("");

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

  const filteredSections = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return navSections;
    return navSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.label.toLowerCase().includes(normalized),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [query]);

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
    : preview
      ? "Msimamizi (mfano)"
      : null;
  const displayName = profile?.full_name?.trim() || (preview ? "Msimamizi" : "Mtumiaji");
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between gap-3 border-b border-white/10 px-5">
        <Link
          href="/"
          className={`flex items-center gap-3 rounded-lg ${focusRing}`}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-white">
            <CapIcon className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-white">
              Usimamizi wa Shule
            </span>
            <span className="block text-[11px] text-slate-400">
              Fomu 1 hadi 6
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className={`rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden ${focusRing}`}
        >
          <CloseIcon className="h-5 w-5" />
          <span className="sr-only">Funga menyu</span>
        </button>
      </div>

      <nav
        aria-label="Sehemu za mfumo"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
      >
        {filteredSections.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              {section.title}
            </p>
            <ul className="mt-2 space-y-1">
              {section.items.map(({ label, href, Icon }) => {
                const active = href !== null && pathname === href;
                if (href === null) {
                  return (
                    <li key={label}>
                      <span className="flex cursor-not-allowed items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-500">
                        <Icon className="h-5 w-5" />
                        {label}
                        <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-bold">
                          Inakuja
                        </span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      onClick={() => {
                        setMenuOpen(false);
                        setNotificationsOpen(false);
                      }}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${focusRing} ${
                        active
                          ? "bg-primary text-white"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {filteredSections.length === 0 ? (
          <p className="px-2 text-sm text-slate-400">
            Hakuna sehemu inayolingana na “{query}”.
          </p>
        ) : null}
      </nav>

      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-[11px] text-slate-400">
          Mwaka wa masomo 2026 &middot; Toleo la majaribio
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-1 bg-app">
      <aside className="hidden w-64 shrink-0 bg-navy lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebar}
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Funga menyu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-slate-900/50"
          />
          <aside
            id="sidebar"
            className="absolute inset-y-0 left-0 w-72 max-w-[85%] bg-navy shadow-2xl"
          >
            {sidebar}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="sidebar"
              className={`rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden ${focusRing}`}
            >
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">Fungua menyu</span>
            </button>

            <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 sm:inline-flex">
              Mwaka wa masomo 2026
            </span>

            <div className="relative ml-auto hidden w-64 md:block">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="nav-search" className="sr-only">
                Tafuta sehemu
              </label>
              <input
                id="nav-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tafuta sehemu..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-expanded={notificationsOpen}
                aria-controls="notifications-panel"
                className={`relative rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 ${focusRing}`}
              >
                <BellIcon className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger" />
                <span className="sr-only">Taarifa</span>
              </button>

              {notificationsOpen ? (
                <div
                  id="notifications-panel"
                  className="absolute right-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
                >
                  <p className="px-3 py-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                    Taarifa za mfano
                  </p>
                  <ul className="divide-y divide-slate-100">
                    {sampleNotifications.map((item) => (
                      <li key={item} className="px-3 py-2.5 text-sm text-slate-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="px-3 pt-1 pb-2 text-xs text-slate-500">
                    Taarifa halisi zitakuja database itakapounganishwa.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="flex items-center gap-3 border-l border-slate-200 pl-3">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-bold text-white"
              >
                {initials}
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block max-w-40 truncate text-sm font-semibold text-slate-900">
                  {displayName}
                </span>
                <span className="block text-xs text-slate-500">
                  {roleLabel ?? "Hakuna jukumu"}
                </span>
              </span>
              {preview ? (
                <Link
                  href="/login"
                  className={`rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 ${focusRing}`}
                >
                  Ingia
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className={`rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                >
                  <LogoutIcon className="h-5 w-5" />
                  <span className="sr-only">
                    {loggingOut ? "Inatoka..." : "Toka"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {preview ? (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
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
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
            >
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{notice}</span>
            </div>
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}

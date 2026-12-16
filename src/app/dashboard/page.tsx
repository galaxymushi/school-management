"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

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

const modules = [
  {
    title: "Wanafunzi",
    text: "Kumbukumbu za usajili wa wanafunzi kwa fomu na stream.",
  },
  {
    title: "Walimu",
    text: "Majukumu ya walimu kwa somo, fomu na stream.",
  },
  {
    title: "Wazazi na walezi",
    text: "Taarifa za mawasiliano na uhusiano wa watoto wao.",
  },
  {
    title: "Matokeo",
    text: "Alama, madaraja na division kwa mizani ya NECTA.",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const supabase = createClient();
        const {
          data: { user: currentUser },
        } = await supabase.auth.getUser();

        if (cancelled) return;

        if (!currentUser) {
          router.replace("/login");
          return;
        }

        setUser(currentUser);

        const { data, error } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", currentUser.id)
          .maybeSingle();

        if (cancelled) return;

        if (error) {
          setNotice(
            "Imeshindwa kupata jukumu lako kwenye database. Mfumo bado haujaunganishwa kikamilifu.",
          );
        } else {
          setProfile(data as Profile | null);
        }
      } catch {
        if (!cancelled) {
          setNotice(
            "Mfumo bado haujaunganishwa na database. Tafadhali wasiliana na msimamizi.",
          );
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
      <main className="flex flex-1 items-center justify-center bg-stone-50 px-4 py-20">
        <p className="text-stone-600" role="status">
          Inapakia akaunti yako...
        </p>
      </main>
    );
  }

  const roleLabel = profile?.role
    ? (roleLabels[profile.role] ?? profile.role)
    : null;
  const displayName = profile?.full_name?.trim()
    ? profile.full_name.trim()
    : null;

  return (
    <>
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-lg ${focusRing}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-700 text-white">
              <CapIcon className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-stone-900">
                Usimamizi wa Shule
              </span>
              <span className="block text-xs text-stone-500">
                Fomu 1 hadi 6
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {roleLabel ? (
              <span className="hidden rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 sm:inline-flex">
                {roleLabel}
              </span>
            ) : null}
            <span className="hidden max-w-56 truncate text-sm text-stone-600 md:block">
              {user?.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className={`rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:border-teal-600 hover:text-teal-800 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              {loggingOut ? "Inatoka..." : "Toka"}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Karibu{displayName ? `, ${displayName}` : ""}.
          </h1>
          <p className="mt-3 max-w-2xl text-stone-600">
            {user?.email}
            {roleLabel ? `, jukumu lako: ${roleLabel}.` : "."} Chagua sehemu
            unayotaka kufanya kazi nayo.
          </p>

          {notice ? (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
            >
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{notice}</span>
            </div>
          ) : null}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-stone-200 bg-white p-5"
              >
                <h2 className="text-lg font-semibold text-stone-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.text}
                </p>
                <span className="mt-4 inline-flex rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">
                  Inakuja hivi karibuni
                </span>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

function BackIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M10.5 6 4.5 12l6 6" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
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
      <path d="M12 7.5V13" />
      <path d="M12 16.2h.01" />
    </svg>
  );
}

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

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        throw signInError;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (/missing|fetch|network/i.test(message)) {
        setError(
          "Mfumo bado haujaunganishwa na database. Tafadhali wasiliana na msimamizi.",
        );
      } else {
        setError("Barua pepe au nenosiri si sahihi. Jaribu tena.");
      }
      setLoading(false);
    }
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-stone-900 placeholder:text-stone-400 transition-colors hover:border-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <main className="flex flex-1 items-center justify-center bg-stone-50 px-4 py-14 sm:py-20">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 rounded-md text-sm font-medium text-stone-600 hover:text-teal-800 ${focusRing}`}
        >
          <BackIcon className="h-4 w-4" />
          Rudi mwanzo
        </Link>

        <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-700 text-white">
              <CapIcon className="h-7 w-7" />
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900">
              Ingia kwenye mfumo
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              Tumia barua pepe na nenosiri ulivyosajiliwa.
            </p>
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
            >
              <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate={false}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-stone-800"
              >
                Barua pepe
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={loading}
                placeholder="mfano: mzazi@mfano.co.tz"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-stone-800"
              >
                Nenosiri
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={loading}
                placeholder="Nenosiri lako"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className={`w-full rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800 active:bg-teal-900 disabled:cursor-not-allowed disabled:bg-teal-700/60 ${focusRing}`}
            >
              {loading ? "Inaingia..." : "Ingia"}
            </button>
          </form>

          <p className="mt-6 border-t border-stone-200 pt-5 text-center text-sm text-stone-600">
            Huna akaunti? Mwombe msimamizi wa shule akusajili.
          </p>
        </div>
      </div>
    </main>
  );
}

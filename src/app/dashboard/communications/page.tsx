"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

type Announcement = {
  title: string;
  body: string;
  audience: string;
  date: string;
  pending: boolean;
};

const audiences = ["Wote", "Wazazi", "Walimu", "Wanafunzi"];

const initialAnnouncements: Announcement[] = [
  {
    title: "Matokeo ya Muhula wa 1 yametolewa",
    body: "Wazazi wanaweza kuona matokeo ya watoto wao kwenye sehemu ya Matokeo.",
    audience: "Wazazi",
    date: "2026-12-10",
    pending: false,
  },
  {
    title: "Mkutano wa walimu",
    body: "Mkutano wa walimu wote utafanyika Jumatatu saa 4 asubuhi kwenye ukumbi.",
    audience: "Walimu",
    date: "2026-12-12",
    pending: false,
  },
];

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

export default function CommunicationsPage() {
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(initialAnnouncements);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("Wote");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (title.trim().length < 4) {
      nextErrors.title = "Kichwa cha tangazo kihitaji herufi 4 au zaidi.";
    }
    if (body.trim().length < 10) {
      nextErrors.body = "Ujumbe uwe mrefu kidogo (herufi 10 au zaidi).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage(null);
      return;
    }

    setAnnouncements((previous) => [
      {
        title: title.trim(),
        body: body.trim(),
        audience,
        date: "2026-12-16",
        pending: true,
      },
      ...previous,
    ]);
    setMessage(
      "Tangazo limeongezwa kwenye orodha ya majaribio. Halijatumwa kwa mtu yeyote bado.",
    );
    setTitle("");
    setBody("");
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none";

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Mawasiliano
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Matangazo
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Tuma taarifa kwa wazazi, walimu au wanafunzi.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: matangazo hapa ni ya majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="card h-fit p-5"
          aria-labelledby="tangazo-heading"
        >
          <h2 id="tangazo-heading" className="text-lg font-bold text-slate-900">
            Tangazo jipya
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="a-title" className="block text-sm font-semibold text-slate-800">
                Kichwa
              </label>
              <input
                id="a-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                aria-invalid={errors.title ? true : undefined}
                aria-describedby={errors.title ? "a-title-error" : undefined}
                className={inputClass}
                placeholder="Mf. Mkutano wa wazazi"
              />
              {errors.title ? (
                <p id="a-title-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.title}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="a-body" className="block text-sm font-semibold text-slate-800">
                Ujumbe
              </label>
              <textarea
                id="a-body"
                rows={4}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                aria-invalid={errors.body ? true : undefined}
                aria-describedby={errors.body ? "a-body-error" : undefined}
                className={inputClass}
                placeholder="Andika ujumbe wa tangazo..."
              />
              {errors.body ? (
                <p id="a-body-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.body}
                </p>
              ) : null}
            </div>

            <ChipGroup
              legend="Wapokeaji"
              options={audiences}
              value={audience}
              onChange={setAudience}
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Tuma tangazo
          </button>

          <p aria-live="polite" className="mt-3 min-h-6 text-sm font-medium text-slate-700">
            {message}
          </p>
        </form>

        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">
            Matangazo ({announcements.length})
          </h2>
          {announcements.map((item, index) => (
            <article key={`${item.title}-${index}`} className="card p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                  {item.audience}
                </span>
                {item.pending ? (
                  <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    Haijatumwa
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
              <p className="mt-3 text-xs text-slate-500">{item.date}</p>
            </article>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

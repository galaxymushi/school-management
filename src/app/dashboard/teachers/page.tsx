"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

type TeacherAssignment = {
  name: string;
  email: string;
  subject: string;
  form: number;
  stream: string;
  pending: boolean;
};

// Sample data for the appearance only. Real assignments will come from
// the database once Supabase is connected.
const sampleAssignments: TeacherAssignment[] = [
  { name: "Aisha Said", email: "a.said@shule.ac.tz", subject: "Kiswahili", form: 1, stream: "A", pending: false },
  { name: "John Pallangyo", email: "j.pallangyo@shule.ac.tz", subject: "Mathematics", form: 2, stream: "Zote", pending: false },
  { name: "Neema Kimaro", email: "n.kimaro@shule.ac.tz", subject: "Biology", form: 3, stream: "B", pending: false },
  { name: "David Massawe", email: "d.massawe@shule.ac.tz", subject: "Chemistry", form: 4, stream: "A", pending: false },
  { name: "Sarah Lyimo", email: "s.lyimo@shule.ac.tz", subject: "English", form: 5, stream: "Zote", pending: false },
  { name: "Peter Nnko", email: "p.nnko@shule.ac.tz", subject: "Physics", form: 6, stream: "A", pending: false },
];

const subjects = [
  "Kiswahili",
  "English",
  "Mathematics",
  "Biology",
  "Chemistry",
  "Physics",
  "Geography",
  "History",
  "Civics",
];

const forms = [1, 2, 3, 4, 5, 6];
const streams = ["Zote", "A", "B", "C"];

function SearchIcon({ className }: { className?: string }) {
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
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-3.8-3.8" />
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

export default function TeachersPage() {
  const [assignments, setAssignments] =
    useState<TeacherAssignment[]>(sampleAssignments);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [form, setForm] = useState(1);
  const [stream, setStream] = useState("Zote");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = assignments.filter(
    (item) =>
      normalizedQuery === "" ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.subject.toLowerCase().includes(normalizedQuery),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 3) {
      nextErrors.name = "Andika jina kamili la mwalimu.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Weka barua pepe sahihi (mf. jina@shule.ac.tz).";
    }
    if (
      assignments.some(
        (item) =>
          item.name.toLowerCase() === name.trim().toLowerCase() &&
          item.subject === subject &&
          item.form === form &&
          item.stream === stream,
      )
    ) {
      nextErrors.duplicate =
        "Jukumu hili tayari lipo kwa mwalimu huyu, somo, fomu na stream hizi.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage(null);
      return;
    }

    setAssignments((previous) => [
      {
        name: name.trim(),
        email: email.trim(),
        subject,
        form,
        stream,
        pending: true,
      },
      ...previous,
    ]);
    setMessage(
      `Jukumu la ${name.trim()} (${subject}, Fomu ${form}) limeongezwa kwenye orodha ya majaribio. Halijahifadhiwa kwenye database bado.`,
    );
    setName("");
    setEmail("");
    setShowForm(false);
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none";

  return (
    <DashboardShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
            Walimu
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Majukumu ya walimu
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Kila mwalimu amepewa somo, fomu na stream maalum. Mfumo
            humruhusu kuingiza alama za sehemu yake tu.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          aria-expanded={showForm}
          aria-controls="teacher-form"
          className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
        >
          {showForm ? "Funga fomu" : "Ongeza jukumu"}
        </button>
      </div>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: walimu hapa ni wa majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      {message ? (
        <p
          aria-live="polite"
          className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-3 text-sm font-medium text-blue-900"
        >
          {message}
        </p>
      ) : null}

      {showForm ? (
        <form
          id="teacher-form"
          onSubmit={handleSubmit}
          noValidate
          className="card mt-5 p-5"
          aria-labelledby="teacher-form-heading"
        >
          <h2
            id="teacher-form-heading"
            className="text-lg font-bold text-slate-900"
          >
            Ongeza jukumu la mwalimu
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="t-name" className="block text-sm font-semibold text-slate-800">
                Jina la mwalimu
              </label>
              <input
                id="t-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "t-name-error" : undefined}
                className={inputClass}
                placeholder="Mf. Neema Kimaro"
              />
              {errors.name ? (
                <p id="t-name-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="t-email" className="block text-sm font-semibold text-slate-800">
                Barua pepe
              </label>
              <input
                id="t-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "t-email-error" : undefined}
                className={inputClass}
                placeholder="Mf. n.kimaro@shule.ac.tz"
              />
              {errors.email ? (
                <p id="t-email-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <ChipGroup
              legend="Somo"
              options={subjects}
              value={subject}
              onChange={setSubject}
            />
            <ChipGroup
              legend="Fomu"
              options={forms}
              value={form}
              onChange={setForm}
              formatOption={(value) => `Fomu ${value}`}
            />
            <ChipGroup
              legend="Stream"
              options={streams}
              value={stream}
              onChange={setStream}
            />
          </div>

          {errors.duplicate ? (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
            >
              {errors.duplicate}
            </p>
          ) : null}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className={`rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
            >
              Hifadhi jukumu
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={`rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-800 ${focusRing}`}
            >
              Ghairi
            </button>
          </div>
        </form>
      ) : null}

      <div className="relative mt-6 max-w-md">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <label htmlFor="teacher-search" className="sr-only">
          Tafuta mwalimu au somo
        </label>
        <input
          id="teacher-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tafuta kwa jina la mwalimu au somo..."
          className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-10 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none"
        />
      </div>

      <p className="mt-5 text-sm text-slate-600" role="status">
        Inaonyesha majukumu {filtered.length}.
      </p>

      <div className="card mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">Mwalimu</th>
              <th scope="col" className="px-4 py-3 font-semibold">Barua pepe</th>
              <th scope="col" className="px-4 py-3 font-semibold">Somo</th>
              <th scope="col" className="px-4 py-3 font-semibold">Fomu</th>
              <th scope="col" className="px-4 py-3 font-semibold">Stream</th>
              <th scope="col" className="px-4 py-3 font-semibold">Hali</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((item, index) => (
              <tr key={`${item.name}-${item.subject}-${item.form}-${item.stream}-${index}`} className="text-slate-800">
                <td className="px-4 py-3 font-semibold text-slate-900">{item.name}</td>
                <td className="px-4 py-3 whitespace-nowrap">{item.email}</td>
                <td className="px-4 py-3">{item.subject}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                    Fomu {item.form}
                  </span>
                </td>
                <td className="px-4 py-3">{item.stream}</td>
                <td className="px-4 py-3">
                  {item.pending ? (
                    <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                      Haijahifadhiwa
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-800">
                      Mfano
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 ? (
          <p className="p-6 text-center text-slate-600">
            Hakuna jukumu linaloendana na utafutaji wako.
          </p>
        ) : null}
      </div>
    </DashboardShell>
  );
}

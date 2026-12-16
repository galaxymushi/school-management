"use client";

import { useState } from "react";
import DashboardShell from "@/components/dashboard-shell";

type Teacher = {
  name: string;
  subject: string;
  form: number;
  stream: string;
};

// Sample data for the appearance only. Real assignments will come from
// the database once Supabase is connected.
const sampleTeachers: Teacher[] = [
  { name: "Aisha Said", subject: "Kiswahili", form: 1, stream: "A" },
  { name: "John Pallangyo", subject: "Mathematics", form: 2, stream: "Yote" },
  { name: "Neema Kimaro", subject: "Biology", form: 3, stream: "B" },
  { name: "David Massawe", subject: "Chemistry", form: 4, stream: "A" },
  { name: "Sarah Lyimo", subject: "English", form: 5, stream: "Yote" },
  { name: "Peter Nnko", subject: "Physics", form: 6, stream: "A" },
];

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
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = sampleTeachers.filter(
    (teacher) =>
      normalizedQuery === "" ||
      teacher.name.toLowerCase().includes(normalizedQuery) ||
      teacher.subject.toLowerCase().includes(normalizedQuery),
  );

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
        Walimu
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
        Majukumu ya walimu
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Kila mwalimu amepewa somo, fomu na stream maalum. Mfumo humruhusu
        kuingiza alama za sehemu yake tu.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: walimu hapa ni wa majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="relative mt-6 max-w-md">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-stone-400" />
        <label htmlFor="teacher-search" className="sr-only">
          Tafuta mwalimu au somo
        </label>
        <input
          id="teacher-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tafuta kwa jina la mwalimu au somo..."
          className="block w-full rounded-lg border border-stone-300 bg-white py-2.5 pr-3 pl-10 text-stone-900 placeholder:text-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none"
        />
      </div>

      <p className="mt-5 text-sm text-stone-600" role="status">
        Inaonyesha majukumu {filtered.length} ya mfano.
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-stone-600">
              <th scope="col" className="px-4 py-3 font-semibold">Jina la mwalimu</th>
              <th scope="col" className="px-4 py-3 font-semibold">Somo</th>
              <th scope="col" className="px-4 py-3 font-semibold">Fomu</th>
              <th scope="col" className="px-4 py-3 font-semibold">Stream</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {filtered.map((teacher) => (
              <tr key={`${teacher.name}-${teacher.subject}`} className="text-stone-800">
                <td className="px-4 py-3 font-semibold text-stone-900">
                  {teacher.name}
                </td>
                <td className="px-4 py-3">{teacher.subject}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                    Fomu {teacher.form}
                  </span>
                </td>
                <td className="px-4 py-3">{teacher.stream}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 ? (
          <p className="p-6 text-center text-stone-600">
            Hakuna jukumu la mfano linaloendana na utafutaji wako.
          </p>
        ) : null}
      </div>
    </DashboardShell>
  );
}

"use client";

import { useState } from "react";
import DashboardShell from "@/components/dashboard-shell";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

type Student = {
  reg: string;
  name: string;
  gender: "Kike" | "Kiume";
  form: number;
  stream: string;
  guardian: string;
  phone: string;
};

// Sample data for the appearance only. Real students will come from the
// database once Supabase is connected.
const sampleStudents: Student[] = [
  { reg: "MFN-001", name: "Amina J. Mhando", gender: "Kike", form: 1, stream: "A", guardian: "Neema Mhando", phone: "0712 345 678" },
  { reg: "MFN-002", name: "Baraka S. Kimaro", gender: "Kiume", form: 1, stream: "B", guardian: "Salome Kimaro", phone: "0755 210 934" },
  { reg: "MFN-003", name: "Zawadi T. Lyimo", gender: "Kike", form: 2, stream: "A", guardian: "Tumaini Lyimo", phone: "0766 881 045" },
  { reg: "MFN-004", name: "Elisante P. Massawe", gender: "Kiume", form: 3, stream: "A", guardian: "Pendo Massawe", phone: "0713 902 221" },
  { reg: "MFN-005", name: "Furaha D. Nnko", gender: "Kike", form: 4, stream: "B", guardian: "Daniel Nnko", phone: "0784 556 109" },
  { reg: "MFN-006", name: "Godfrey R. Shirima", gender: "Kiume", form: 5, stream: "A", guardian: "Rehema Shirima", phone: "0744 663 812" },
  { reg: "MFN-007", name: "Happiness M. Kavishe", gender: "Kike", form: 6, stream: "A", guardian: "Mbaraka Kavishe", phone: "0777 120 476" },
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

export default function StudentsPage() {
  const [query, setQuery] = useState("");
  const [formFilter, setFormFilter] = useState<number | "all">("all");

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = sampleStudents.filter((student) => {
    const matchesForm = formFilter === "all" || student.form === formFilter;
    const matchesQuery =
      normalizedQuery === "" ||
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.reg.toLowerCase().includes(normalizedQuery);
    return matchesForm && matchesQuery;
  });

  const formOptions: Array<number | "all"> = ["all", 1, 2, 3, 4, 5, 6];

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
        Wanafunzi
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
        Kumbukumbu za wanafunzi
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Tafuta mwanafunzi kwa jina au nambari ya usajili, au chumiza kwa
        fomu.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: wanafunzi hapa ni wa majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="relative max-w-md">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-stone-400" />
          <label htmlFor="student-search" className="sr-only">
            Tafuta mwanafunzi
          </label>
          <input
            id="student-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tafuta kwa jina au nambari ya usajili..."
            className="block w-full rounded-lg border border-stone-300 bg-white py-2.5 pr-3 pl-10 text-stone-900 placeholder:text-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Chumiza kwa fomu">
          {formOptions.map((option) => {
            const active = formFilter === option;
            return (
              <button
                key={String(option)}
                type="button"
                aria-pressed={active}
                onClick={() => setFormFilter(option)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-teal-700 bg-teal-700 text-white hover:bg-teal-800"
                    : "border-stone-300 bg-white text-stone-700 hover:border-teal-600 hover:text-teal-800"
                } ${focusRing}`}
              >
                {option === "all" ? "Fomu zote" : `Fomu ${option}`}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-sm text-stone-600" role="status">
        Inaonyesha wanafunzi {filtered.length} wa mfano.
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-stone-600">
              <th scope="col" className="px-4 py-3 font-semibold">Nambari ya usajili</th>
              <th scope="col" className="px-4 py-3 font-semibold">Jina kamili</th>
              <th scope="col" className="px-4 py-3 font-semibold">Jinsia</th>
              <th scope="col" className="px-4 py-3 font-semibold">Fomu na stream</th>
              <th scope="col" className="px-4 py-3 font-semibold">Mzazi au mlezi</th>
              <th scope="col" className="px-4 py-3 font-semibold">Simu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {filtered.map((student) => (
              <tr key={student.reg} className="text-stone-800">
                <td className="px-4 py-3 font-medium">{student.reg}</td>
                <td className="px-4 py-3 font-semibold text-stone-900">
                  {student.name}
                </td>
                <td className="px-4 py-3">{student.gender}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                    Fomu {student.form} &middot; Stream {student.stream}
                  </span>
                </td>
                <td className="px-4 py-3">{student.guardian}</td>
                <td className="px-4 py-3 whitespace-nowrap">{student.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 ? (
          <p className="p-6 text-center text-stone-600">
            Hakuna mwanafunzi wa mfano anayeendana na utafutaji wako.
          </p>
        ) : null}
      </div>
    </DashboardShell>
  );
}

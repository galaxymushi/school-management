"use client";

import { useState } from "react";
import Link from "next/link";
import DashboardShell from "@/components/dashboard-shell";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

type ResultRow = {
  subject: string;
  marks: number;
  grade: string;
};

type ExamType = {
  code: string;
  label: string;
  division: string;
};

// Sample rows for the appearance only. Grades here are labels given with
// the sample data, not computed in code. The real system will read the
// NECTA scales from database tables.
const examTypes: ExamType[] = [
  { code: "quiz", label: "Jaribio la kawaida", division: "Haihesabiwi" },
  { code: "midterm", label: "Mtihani wa kati ya muhula", division: "II" },
  { code: "terminal", label: "Mtihani wa mwisho wa muhula", division: "II" },
  { code: "mock", label: "Mtihani wa mock", division: "I" },
];

const resultsByExam: Record<string, ResultRow[]> = {
  quiz: [
    { subject: "Kiswahili", marks: 18, grade: "B" },
    { subject: "English", marks: 16, grade: "C" },
    { subject: "Mathematics", marks: 14, grade: "C" },
    { subject: "Biology", marks: 17, grade: "B" },
    { subject: "Chemistry", marks: 12, grade: "D" },
    { subject: "Physics", marks: 15, grade: "C" },
  ],
  midterm: [
    { subject: "Kiswahili", marks: 72, grade: "B" },
    { subject: "English", marks: 68, grade: "B" },
    { subject: "Mathematics", marks: 61, grade: "C" },
    { subject: "Biology", marks: 76, grade: "A" },
    { subject: "Chemistry", marks: 58, grade: "C" },
    { subject: "Physics", marks: 64, grade: "C" },
  ],
  terminal: [
    { subject: "Kiswahili", marks: 82, grade: "A" },
    { subject: "English", marks: 74, grade: "B" },
    { subject: "Mathematics", marks: 69, grade: "B" },
    { subject: "Biology", marks: 88, grade: "A" },
    { subject: "Chemistry", marks: 63, grade: "C" },
    { subject: "Physics", marks: 71, grade: "B" },
  ],
  mock: [
    { subject: "Kiswahili", marks: 85, grade: "A" },
    { subject: "English", marks: 79, grade: "A" },
    { subject: "Mathematics", marks: 76, grade: "A" },
    { subject: "Biology", marks: 91, grade: "A" },
    { subject: "Chemistry", marks: 70, grade: "B" },
    { subject: "Physics", marks: 78, grade: "A" },
  ],
};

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

function gradeChipClass(grade: string) {
  if (grade === "F") {
    return "border-red-200 bg-red-50 text-red-700";
  }
  if (grade === "A" || grade === "B") {
    return "border-blue-200 bg-blue-50 text-blue-800";
  }
  return "border-slate-200 bg-slate-100 text-slate-700";
}

export default function ResultsPage() {
  const [examCode, setExamCode] = useState("terminal");

  const activeExam =
    examTypes.find((exam) => exam.code === examCode) ?? examTypes[2];
  const rows = resultsByExam[activeExam.code] ?? [];

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Matokeo
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        Matokeo ya mwanafunzi
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Chagua aina ya mtihani kuona alama kwa kila somo.
      </p>

      <Link
        href="/dashboard/results/entry"
        className={`mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
      >
        Kuingiza matokeo mapya
      </Link>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: alama na madaraja hapa ni ya majaribio tu.
          Database halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="glass mt-6 flex flex-wrap items-center gap-4 rounded-2xl p-5">
        <span
          aria-hidden="true"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-700 text-base font-bold text-white"
        >
          AJ
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-slate-900">Amina J. Mhando (mfano)</p>
          <p className="text-sm text-slate-600">
            Fomu 2, Stream A &middot; Mwaka wa masomo 2026
          </p>
        </div>
        <span className="ml-auto rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-800">
          Division ya mfano: {activeExam.division}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Chagua aina ya mtihani">
        {examTypes.map((exam) => {
          const active = exam.code === examCode;
          return (
            <button
              key={exam.code}
              type="button"
              aria-pressed={active}
              onClick={() => setExamCode(exam.code)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                active
                  ? "border-blue-700 bg-blue-700 text-white hover:bg-blue-800"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-800"
              } ${focusRing}`}
            >
              {exam.label}
            </button>
          );
        })}
      </div>

      <div className="glass mt-4 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/70 bg-white/60 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">Somo</th>
              <th scope="col" className="px-4 py-3 font-semibold">Alama</th>
              <th scope="col" className="px-4 py-3 font-semibold">Daraja</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row) => (
              <tr key={row.subject} className="text-slate-800">
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {row.subject}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {row.marks}
                  {activeExam.code === "quiz" ? " / 20" : " / 100"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex min-w-9 justify-center rounded-md border px-2 py-0.5 text-sm font-bold ${gradeChipClass(row.grade)}`}
                  >
                    {row.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Madaraja hapa ni ya mfano wa kuonyesha tu. Mfumo halisi utatoa
        daraja na division kwa mizani ya NECTA iliyohifadhiwa kwenye
        database, si kwa kuhesabu kwenye code ya skrini.
      </p>
    </DashboardShell>
  );
}

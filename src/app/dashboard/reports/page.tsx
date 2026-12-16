"use client";

import { useState } from "react";
import DashboardShell from "@/components/dashboard-shell";

type ReportType = {
  code: string;
  title: string;
  description: string;
};

const reportTypes: ReportType[] = [
  {
    code: "report-card",
    title: "Kadi ya matokeo ya mwanafunzi",
    description: "Alama za kila somo, jumla na nafasi kwa muhula uliochaguliwa.",
  },
  {
    code: "class-report",
    title: "Ripoti ya darasa",
    description: "Utendaji wa darasa zima: wastani, madaraja na nafasi.",
  },
  {
    code: "subject-report",
    title: "Ripoti ya somo",
    description: "Utendaji wa somo moja kwa madarasa yote.",
  },
  {
    code: "attendance-report",
    title: "Ripoti ya mahudhurio",
    description: "Mahudhurio ya mwezi kwa mwanafunzi au darasa.",
  },
  {
    code: "finance-report",
    title: "Ripoti ya fedha",
    description: "Ada zilizotarajiwa, zilizolipwa na salio.",
  },
  {
    code: "enrollment-report",
    title: "Ripoti ya usajili",
    description: "Idadi ya wanafunzi kwa fomu, stream na jinsia.",
  },
];

// Sample marks for the appearance only. Real marks will come from the
// database once Supabase is connected.
const sampleMarks = [
  { subject: "Kiswahili", marks: 82, grade: "A" },
  { subject: "English", marks: 74, grade: "B" },
  { subject: "Mathematics", marks: 69, grade: "B" },
  { subject: "Biology", marks: 88, grade: "A" },
  { subject: "Chemistry", marks: 63, grade: "C" },
  { subject: "Physics", marks: 71, grade: "B" },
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

function DownloadIcon({ className }: { className?: string }) {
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
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export default function ReportsPage() {
  const [selected, setSelected] = useState("report-card");
  const activeReport =
    reportTypes.find((report) => report.code === selected) ?? reportTypes[0];

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Ripoti
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Ripoti na nyaraka
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Chagua aina ya ripoti ili kuona jinsi itakavyoonekana.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: ripoti hii ina data ya majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card h-fit p-2">
          <ul className="divide-y divide-slate-100" role="list">
            {reportTypes.map((report) => {
              const active = report.code === selected;
              return (
                <li key={report.code}>
                  <button
                    type="button"
                    onClick={() => setSelected(report.code)}
                    aria-pressed={active}
                    className={`w-full rounded-lg px-3 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none ${
                      active
                        ? "bg-blue-50 text-blue-900"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-sm font-semibold">
                      {report.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {report.description}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <section
          aria-labelledby="ripoti-preview"
          className="card p-5 lg:col-span-2"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="ripoti-preview" className="text-lg font-bold text-slate-900">
                {activeReport.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {activeReport.description}
              </p>
            </div>
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2 text-sm font-semibold text-slate-400"
            >
              <DownloadIcon className="h-4 w-4" />
              Pakua PDF
            </button>
          </div>

          {selected === "report-card" ? (
            <div className="mt-5 rounded-xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Shule ya Sekondari Mfano
                  </p>
                  <p className="text-xs text-slate-500">
                    Kadi ya matokeo &middot; Muhula wa 1, 2026
                  </p>
                </div>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  Mfano
                </span>
              </div>

              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-slate-500">Mwanafunzi</dt>
                  <dd className="font-semibold text-slate-900">Amina J. Mhando</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Darasa</dt>
                  <dd className="font-semibold text-slate-900">Fomu 2 &middot; Stream A</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Nambari</dt>
                  <dd className="font-semibold text-slate-900">MFN-001</dd>
                </div>
              </dl>

              <table className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600">
                    <th scope="col" className="py-2 font-semibold">Somo</th>
                    <th scope="col" className="py-2 font-semibold">Alama</th>
                    <th scope="col" className="py-2 font-semibold">Daraja</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sampleMarks.map((row) => (
                    <tr key={row.subject} className="text-slate-800">
                      <td className="py-2">{row.subject}</td>
                      <td className="py-2">{row.marks}</td>
                      <td className="py-2 font-bold">{row.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="mt-4 text-xs text-slate-500">
                Madaraja hapa ni ya mfano. Mfumo halisi huyapata kutoka
                mizani ya NECTA kwenye database.
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="font-semibold text-slate-700">
                Ripoti hii itatengenezwa database itakapounganishwa.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Hivi sasa tunashindwa kuonyesha data halisi kwa sababu hakuna
                chanzo cha data kilichounganishwa.
              </p>
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}

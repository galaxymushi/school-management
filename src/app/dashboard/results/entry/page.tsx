"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

type EntryStudent = {
  reg: string;
  name: string;
  form: number;
  stream: string;
};

const sampleStudents: EntryStudent[] = [
  { reg: "MFN-001", name: "Amina J. Mhando", form: 1, stream: "A" },
  { reg: "MFN-002", name: "Baraka S. Kimaro", form: 1, stream: "B" },
  { reg: "MFN-003", name: "Zawadi T. Lyimo", form: 2, stream: "A" },
  { reg: "MFN-008", name: "Juma A. Mushi", form: 2, stream: "A" },
  { reg: "MFN-004", name: "Elisante P. Massawe", form: 3, stream: "A" },
  { reg: "MFN-009", name: "Neema K. Shayo", form: 3, stream: "B" },
  { reg: "MFN-005", name: "Furaha D. Nnko", form: 4, stream: "B" },
  { reg: "MFN-006", name: "Godfrey R. Shirima", form: 5, stream: "A" },
  { reg: "MFN-007", name: "Happiness M. Kavishe", form: 6, stream: "A" },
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

const examTypes = [
  { code: "quiz", label: "Jaribio la kawaida" },
  { code: "midterm", label: "Mtihani wa kati ya muhula" },
  { code: "terminal", label: "Mtihani wa mwisho wa muhula" },
  { code: "mock", label: "Mtihani wa mock" },
];

const forms = [1, 2, 3, 4, 5, 6];
const streams = ["A", "B", "C"];
const terms = [1, 2, 3];
const years = [2026, 2025];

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

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/70 bg-white/55 p-5 shadow-[0_8px_32px_rgba(37,99,235,0.08)] backdrop-blur-xl sm:p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-blue-800">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        ) : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function StatBlock({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/60 px-4 py-3 text-center shadow-sm backdrop-blur">
      <p className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-2xl font-bold text-transparent">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-600">{label}</p>
    </div>
  );
}

export default function ResultsEntryPage() {
  const [form, setForm] = useState(2);
  const [stream, setStream] = useState("A");
  const [subject, setSubject] = useState("Mathematics");
  const [examType, setExamType] = useState("terminal");
  const [year, setYear] = useState(2026);
  const [term, setTerm] = useState(1);

  const [marks, setMarks] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const roster = sampleStudents.filter(
    (student) => student.form === form && student.stream === stream,
  );
  const enteredCount = roster.filter(
    (student) => (marks[student.reg] ?? "").trim() !== "",
  ).length;
  const examLabel =
    examTypes.find((exam) => exam.code === examType)?.label ?? examType;
  const progress =
    roster.length === 0 ? 0 : Math.round((enteredCount / roster.length) * 100);

  function updateMarks(reg: string, value: string) {
    setMarks((previous) => ({ ...previous, [reg]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[reg];
      return next;
    });
    setStatusMessage(null);
  }

  function handleSave() {
    const nextErrors: Record<string, string> = {};
    let savedCount = 0;

    for (const student of roster) {
      const raw = (marks[student.reg] ?? "").trim();
      if (raw === "") continue;

      const value = Number(raw);
      if (Number.isNaN(value) || value < 0 || value > 100) {
        nextErrors[student.reg] = "Weka alama kati ya 0 na 100.";
      } else {
        savedCount++;
      }
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("Kuna makosa kwenye alama. Rekebisha kisha ujaribu tena.");
      return;
    }

    if (savedCount === 0) {
      setStatusMessage("Hakuna alama ulizoingiza bado.");
      return;
    }

    setStatusMessage(
      `Hali ya majaribio: alama ${savedCount} zimehakikiwa lakini hazijahifadhiwa. Kuhifadhi kutawezekana database itakapounganishwa.`,
    );
  }

  return (
    <DashboardShell>
      <div className="relative space-y-6 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-blue-400/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-cyan-300/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"
        />

        <div className="relative rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_8px_32px_rgba(37,99,235,0.10)] backdrop-blur-xl">
          <Link
            href="/dashboard/results"
            className={`inline-flex items-center gap-2 rounded-md text-sm font-medium text-blue-700 hover:text-blue-900 ${focusRing}`}
          >
            <BackIcon className="h-4 w-4" />
            Rudi matokeo
          </Link>
          <p className="mt-4 text-sm font-semibold tracking-wide text-blue-700 uppercase">
            Matokeo
          </p>
          <h1 className="mt-2 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            Kuingiza matokeo
          </h1>
          <p className="mt-3 max-w-2xl text-slate-700">
            Chagua fomu, somo na aina ya mtihani, kisha andika alama za wanafunzi.
          </p>
        </div>

        <div className="relative rounded-3xl border border-amber-200/70 bg-amber-50/70 p-4 shadow-sm backdrop-blur-xl">
          <div className="flex items-start gap-2.5 text-sm text-amber-900">
            <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              Mwonekano wa mfano: wanafunzi na alama hapa ni za majaribio tu.
              Database halisi bado haijaunganishwa, kwa hiyo hakuna kinachohifadhiwa.
            </span>
          </div>
        </div>

        <div className="relative grid gap-4 xl:grid-cols-2">
          <SectionCard
            title="Muktadha wa mtihani"
            description="Chagua darasa, stream na aina ya mtihani."
          >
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
            <ChipGroup
              legend="Aina ya mtihani"
              options={examTypes.map((exam) => exam.code)}
              value={examType}
              onChange={setExamType}
              formatOption={(code) =>
                examTypes.find((exam) => exam.code === code)?.label ?? code
              }
            />
          </SectionCard>

          <SectionCard
            title="Somo na kipindi"
            description="Chagua somo, mwaka wa masomo na muhula."
          >
            <ChipGroup
              legend="Somo"
              options={subjects}
              value={subject}
              onChange={setSubject}
            />
            <ChipGroup
              legend="Mwaka wa masomo"
              options={years}
              value={year}
              onChange={setYear}
            />
            <ChipGroup
              legend="Muhula (term)"
              options={terms}
              value={term}
              onChange={setTerm}
              formatOption={(value) => `Muhula ${value}`}
            />
          </SectionCard>
        </div>

        <section className="relative rounded-3xl border border-white/70 bg-gradient-to-br from-white/70 to-blue-50/70 p-5 shadow-[0_8px_32px_rgba(37,99,235,0.10)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-900">
                {examLabel} &middot; {subject}
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Fomu {form} Stream {stream} &middot; {year}, Muhula {term}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <StatBlock label="Wanafunzi" value={roster.length} />
              <StatBlock label="Zilizoingizwa" value={enteredCount} />
              <StatBlock label="Maendeleo" value={`${progress}%`} />
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-blue-100/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/60 shadow-[0_8px_32px_rgba(37,99,235,0.10)] backdrop-blur-xl">
          <div className="flex flex-col gap-2 border-b border-white/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-blue-900">
                Orodha ya wanafunzi
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Andika alama kati ya 0 na 100. Alama tupu zitaachwa.
              </p>
            </div>
            <p className="text-sm font-medium text-slate-700" role="status">
              {enteredCount} kati ya {roster.length} zimeingizwa
            </p>
          </div>

          {roster.length === 0 ? (
            <p className="p-6 text-center text-slate-600">
              Hakuna wanafunzi wa mfano kwenye fomu na stream ulizochagua.
            </p>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/40 text-slate-600">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Nambari ya usajili
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Jina
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Alama (0 hadi 100)
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Hali
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/60">
                    {roster.map((student) => {
                      const inputId = `marks-${student.reg}`;
                      const errorId = `marks-error-${student.reg}`;
                      const error = errors[student.reg];
                      const hasValue =
                        (marks[student.reg] ?? "").trim() !== "";

                      return (
                        <tr
                          key={student.reg}
                          className="text-slate-800 transition-colors hover:bg-blue-50/60"
                        >
                          <td className="px-5 py-4 font-medium whitespace-nowrap">
                            {student.reg}
                          </td>
                          <td className="px-5 py-4 font-semibold text-slate-900">
                            {student.name}
                          </td>
                          <td className="px-5 py-4">
                            <input
                              id={inputId}
                              type="number"
                              inputMode="numeric"
                              min={0}
                              max={100}
                              step={1}
                              value={marks[student.reg] ?? ""}
                              onChange={(event) =>
                                updateMarks(student.reg, event.target.value)
                              }
                              aria-label={`Alama za ${student.name}`}
                              aria-invalid={error ? true : undefined}
                              aria-describedby={error ? errorId : undefined}
                              placeholder="Mf. 65"
                              className={`block w-28 rounded-xl border bg-white/70 px-3 py-2 text-slate-900 shadow-sm backdrop-blur placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                                error
                                  ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                                  : "border-white/70 focus:border-blue-500 focus:ring-blue-400"
                              }`}
                            />
                          </td>
                          <td className="px-5 py-4">
                            {error ? (
                              <span
                                id={errorId}
                                className="text-sm font-medium text-red-700"
                              >
                                {error}
                              </span>
                            ) : hasValue ? (
                              <span className="inline-flex rounded-full border border-blue-200/70 bg-blue-50/70 px-2.5 py-1 text-xs font-semibold text-blue-800 backdrop-blur">
                                Tayari kuhifadhi
                              </span>
                            ) : (
                              <span className="text-sm text-slate-500">
                                Haijaingizwa
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-white/60 md:hidden">
                {roster.map((student) => {
                  const inputId = `marks-${student.reg}`;
                  const errorId = `marks-error-${student.reg}`;
                  const error = errors[student.reg];
                  const hasValue =
                    (marks[student.reg] ?? "").trim() !== "";

                  return (
                    <div key={student.reg} className="p-4 transition-colors hover:bg-blue-50/50">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {student.name}
                          </p>
                          <p className="text-xs font-medium text-slate-500">
                            {student.reg}
                          </p>
                        </div>
                        {error ? (
                          <span className="text-xs font-semibold text-red-700">
                            {error}
                          </span>
                        ) : hasValue ? (
                          <span className="inline-flex rounded-full border border-blue-200/70 bg-blue-50/70 px-2.5 py-1 text-xs font-semibold text-blue-800 backdrop-blur">
                            Tayari
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">
                            Haijaingizwa
                          </span>
                        )}
                      </div>
                      <label
                        htmlFor={inputId}
                        className="mt-3 block text-xs font-semibold text-slate-600"
                      >
                        Alama (0 hadi 100)
                      </label>
                      <input
                        id={inputId}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={100}
                        step={1}
                        value={marks[student.reg] ?? ""}
                        onChange={(event) =>
                          updateMarks(student.reg, event.target.value)
                        }
                        aria-label={`Alama za ${student.name}`}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? errorId : undefined}
                        placeholder="Mf. 65"
                        className={`mt-1 block w-full rounded-xl border bg-white/70 px-3 py-2 text-slate-900 shadow-sm backdrop-blur placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                          error
                            ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                            : "border-white/70 focus:border-blue-500 focus:ring-blue-400"
                        }`}
                      />
                      {error ? (
                        <span
                          id={errorId}
                          className="mt-1 block text-sm font-medium text-red-700"
                        >
                          {error}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>

        <section className="relative rounded-3xl border border-white/70 bg-white/60 p-5 shadow-[0_8px_32px_rgba(37,99,235,0.10)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-slate-700">
              Daraja na division hazitahesabiwa hapa. Mfumo huzipata kutoka
              mizani ya NECTA iliyohifadhiwa kwenye database.
            </p>
            <button
              type="button"
              onClick={handleSave}
              className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-700 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-800 hover:to-cyan-600 active:translate-y-0 ${focusRing}`}
            >
              Hakiki na hifadhi matokeo
            </button>
          </div>
          <p
            aria-live="polite"
            className="mt-4 min-h-6 text-sm font-medium text-slate-700"
          >
            {statusMessage}
          </p>
        </section>
      </div>
    </DashboardShell>
  );
}

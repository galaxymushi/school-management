"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import DashboardShell from "@/components/dashboard-shell";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

type EntryStudent = {
  reg: string;
  name: string;
  form: number;
  stream: string;
};

// Sample roster for the appearance only. The real roster will come from
// the students table once Supabase is connected.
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

function ChipGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  formatOption,
}: {
  legend: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
  formatOption?: (value: T) => string;
}) {
  const name = useId();

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-800">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${String(option)}`;
          return (
            <label key={id} htmlFor={id} className="cursor-pointer">
              <input
                id={id}
                type="radio"
                name={name}
                value={String(option)}
                checked={value === option}
                onChange={() => onChange(option)}
                className="peer sr-only"
              />
              <span className="inline-flex rounded-full border border-slate-300 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition-colors peer-checked:border-blue-700 peer-checked:bg-blue-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2 hover:border-blue-600 hover:text-blue-800">
                {formatOption ? formatOption(option) : String(option)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function FieldGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/40 p-4 backdrop-blur">
      <h2 className="text-xs font-bold tracking-wide text-blue-700 uppercase">
        {title}
      </h2>
      <div className="mt-3 space-y-4">{children}</div>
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
      <Link
        href="/dashboard/results"
        className={`inline-flex items-center gap-2 rounded-md text-sm font-medium text-slate-600 hover:text-blue-800 ${focusRing}`}
      >
        <BackIcon className="h-4 w-4" />
        Rudi matokeo
      </Link>

      <p className="mt-4 text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Matokeo
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        Kuingiza matokeo
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Chagua fomu, somo na aina ya mtihani, kisha andika alama za wanafunzi.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: wanafunzi na alama hapa ni za majaribio tu.
          Database halisi bado haijaunganishwa, kwa hiyo hakuna kinachohifadhiwa.
        </span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <FieldGroup title="Muktadha wa mtihani">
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
        </FieldGroup>

        <FieldGroup title="Somo na kipindi">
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
        </FieldGroup>
      </div>

      <p className="mt-5 text-sm text-slate-600" role="status">
        {examLabel} &middot; {subject} &middot; Fomu {form} Stream {stream}
        &middot; {year}, Muhula {term} &middot; wanafunzi {roster.length},
        alama zilizoingizwa {enteredCount}.
      </p>

      <div className="glass mt-3 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/70 bg-white/60 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">
                Nambari ya usajili
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Jina
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Alama (0 hadi 100)
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Hali
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {roster.map((student) => {
              const inputId = `marks-${student.reg}`;
              const errorId = `marks-error-${student.reg}`;
              const error = errors[student.reg];

              return (
                <tr key={student.reg} className="text-slate-800">
                  <td className="px-4 py-3 font-medium whitespace-nowrap">
                    {student.reg}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {student.name}
                  </td>
                  <td className="px-4 py-3">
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
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? errorId : undefined}
                      placeholder="Mf. 65"
                      className={`block w-28 rounded-lg border bg-white/80 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                        error
                          ? "border-red-500 focus:border-red-600 focus:ring-red-600"
                          : "border-slate-300 focus:border-blue-600 focus:ring-blue-600"
                      }`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    {error ? (
                      <span id={errorId} className="text-sm font-medium text-red-700">
                        {error}
                      </span>
                    ) : (marks[student.reg] ?? "").trim() !== "" ? (
                      <span className="text-sm font-medium text-blue-800">
                        Tayari kuhifadhi
                      </span>
                    ) : (
                      <span className="text-sm text-slate-500">Haijaingizwa</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {roster.length === 0 ? (
          <p className="p-6 text-center text-slate-600">
            Hakuna wanafunzi wa mfano kwenye fomu na stream ulizochagua.
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-slate-600">
          Daraja na division hazitahesabiwa hapa. Mfumo huzipata kutoka
          mizani ya NECTA iliyohifadhiwa kwenye database.
        </p>
        <button
          type="button"
          onClick={handleSave}
          className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
        >
          Hakiki na hifadhi matokeo
        </button>
      </div>

      <p aria-live="polite" className="mt-4 min-h-6 text-sm font-medium text-slate-700">
        {statusMessage}
      </p>
    </DashboardShell>
  );
}

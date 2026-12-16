"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

type SchoolClass = {
  id: string;
  form: number;
  stream: string;
  classTeacher: string;
  students: number;
};

// Sample data for the appearance only. Real classes will come from the
// database once Supabase is connected.
const initialClasses: SchoolClass[] = [
  { id: "1-A", form: 1, stream: "A", classTeacher: "Aisha Said", students: 42 },
  { id: "1-B", form: 1, stream: "B", classTeacher: "Baraka Mwakyusa", students: 38 },
  { id: "2-A", form: 2, stream: "A", classTeacher: "John Pallangyo", students: 45 },
  { id: "3-A", form: 3, stream: "A", classTeacher: "Neema Kimaro", students: 40 },
  { id: "4-B", form: 4, stream: "B", classTeacher: "David Massawe", students: 36 },
  { id: "5-A", form: 5, stream: "A", classTeacher: "Sarah Lyimo", students: 31 },
  { id: "6-A", form: 6, stream: "A", classTeacher: "Peter Nnko", students: 28 },
];

const teacherOptions = [
  "Aisha Said",
  "Baraka Mwakyusa",
  "John Pallangyo",
  "Neema Kimaro",
  "David Massawe",
  "Sarah Lyimo",
  "Peter Nnko",
];

const forms = [1, 2, 3, 4, 5, 6];
const streams = ["A", "B", "C"];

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

export default function ClassesPage() {
  const [classes, setClasses] = useState<SchoolClass[]>(initialClasses);
  const [form, setForm] = useState(1);
  const [stream, setStream] = useState("A");
  const [classTeacher, setClassTeacher] = useState(teacherOptions[0]);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const totalStudents = classes.reduce(
    (sum, item) => sum + item.students,
    0,
  );
  const sorted = [...classes].sort(
    (a, b) => a.form - b.form || a.stream.localeCompare(b.stream),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    if (classes.some((item) => item.form === form && item.stream === stream)) {
      setError(`Fomu ${form} Stream ${stream} tayari ipo.`);
      return;
    }

    setError(null);
    setClasses((previous) => [
      ...previous,
      {
        id: `${form}-${stream}`,
        form,
        stream,
        classTeacher,
        students: 0,
      },
    ]);
    setMessage(
      `Fomu ${form} Stream ${stream} imeongezwa kwenye orodha ya majaribio (haijahifadhiwa kwenye database).`,
    );
  }

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Madarasa
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Madarasa na streams
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Fomu 1 hadi 6, kila stream na mwalimu wake wa darasa.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: madarasa na walimu hapa ni ya majaribio tu.
          Database halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Madarasa</p>
          <p className="mt-1 text-3xl font-bold text-blue-800">
            {classes.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">ya mfano</p>
        </div>
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Wanafunzi</p>
          <p className="mt-1 text-3xl font-bold text-blue-800">
            {totalStudents}
          </p>
          <p className="mt-1 text-xs text-slate-500">ya mfano</p>
        </div>
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Fomu</p>
          <p className="mt-1 text-3xl font-bold text-blue-800">6</p>
          <p className="mt-1 text-xs text-slate-500">Fomu 1 hadi 6</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="card h-fit p-5 lg:col-span-1"
          aria-labelledby="ongeza-darasa"
        >
          <h2
            id="ongeza-darasa"
            className="text-lg font-bold text-slate-900"
          >
            Ongeza darasa
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Chagua fomu, stream na mwalimu wa darasa.
          </p>

          <div className="mt-4 space-y-4">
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
              legend="Mwalimu wa darasa"
              options={teacherOptions}
              value={classTeacher}
              onChange={setClassTeacher}
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Ongeza darasa
          </button>

          <p
            aria-live="polite"
            className="mt-3 min-h-6 text-sm font-medium text-slate-700"
          >
            {message}
          </p>
        </form>

        <div className="card overflow-x-auto lg:col-span-2">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">
              Orodha ya madarasa yaliyopo
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Darasa
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Mwalimu wa darasa
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Wanafunzi
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Kitendo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sorted.map((item) => (
                <tr key={item.id} className="text-slate-800">
                  <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                    Fomu {item.form} &middot; Stream {item.stream}
                  </td>
                  <td className="px-4 py-3">{item.classTeacher}</td>
                  <td className="px-4 py-3">{item.students}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled
                      className="cursor-not-allowed rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-400"
                    >
                      Badilisha
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}

"use client";

import { useState } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

type Status = "present" | "absent" | "late" | "excused";

const statusLabels: Record<Status, string> = {
  present: "Yupo",
  absent: "Hayupo",
  late: "Amechelewa",
  excused: "Ruhusa",
};

const statusStyles: Record<Status, string> = {
  present: "border-green-600 bg-green-600 text-white",
  absent: "border-red-600 bg-red-600 text-white",
  late: "border-amber-600 bg-amber-600 text-white",
  excused: "border-slate-600 bg-slate-600 text-white",
};

const statuses: Status[] = ["present", "absent", "late", "excused"];

type RosterStudent = { reg: string; name: string; form: number; stream: string };

const roster: RosterStudent[] = [
  { reg: "MFN-001", name: "Amina J. Mhando", form: 1, stream: "A" },
  { reg: "MFN-002", name: "Baraka S. Kimaro", form: 1, stream: "B" },
  { reg: "MFN-003", name: "Zawadi T. Lyimo", form: 2, stream: "A" },
  { reg: "MFN-008", name: "Juma A. Mushi", form: 2, stream: "A" },
  { reg: "MFN-009", name: "Neema K. Shayo", form: 2, stream: "B" },
  { reg: "MFN-004", name: "Elisante P. Massawe", form: 3, stream: "A" },
  { reg: "MFN-005", name: "Furaha D. Nnko", form: 4, stream: "B" },
  { reg: "MFN-006", name: "Godfrey R. Shirima", form: 5, stream: "A" },
  { reg: "MFN-007", name: "Happiness M. Kavishe", form: 6, stream: "A" },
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

export default function AttendancePage() {
  const [form, setForm] = useState(2);
  const [stream, setStream] = useState("A");
  const [date, setDate] = useState("2026-12-16");
  const [statusesByReg, setStatusesByReg] = useState<Record<string, Status>>({});
  const [message, setMessage] = useState<string | null>(null);

  const students = roster.filter(
    (student) => student.form === form && student.stream === stream,
  );

  const counts = statuses.reduce(
    (acc, status) => {
      acc[status] = students.filter(
        (student) => statusesByReg[student.reg] === status,
      ).length;
      return acc;
    },
    {} as Record<Status, number>,
  );

  const markedCount = students.filter(
    (student) => statusesByReg[student.reg] !== undefined,
  ).length;

  function mark(reg: string, status: Status) {
    setStatusesByReg((previous) => ({ ...previous, [reg]: status }));
    setMessage(null);
  }

  function markAll(status: Status) {
    setStatusesByReg((previous) => {
      const next = { ...previous };
      for (const student of students) next[student.reg] = status;
      return next;
    });
    setMessage(null);
  }

  function handleSave() {
    if (markedCount === 0) {
      setMessage("Hakuna mwanafunzi uliyeweka hali bado.");
      return;
    }
    setMessage(
      `Hali ya majaribio: mahudhurio ${markedCount} yamehakikiwa lakini hayajahifadhiwa. Kuhifadhi kutawezekana database itakapounganishwa.`,
    );
  }

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Mahudhurio
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Mahudhurio ya wanafunzi
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Chagua tarehe, fomu na stream, kisha weka hali ya kila mwanafunzi.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: orodha ya wanafunzi ni ya majaribio tu. Database
          halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="card mt-6 p-5">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="att-date" className="block text-sm font-semibold text-slate-800">
              Tarehe
            </label>
            <input
              id="att-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>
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
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-slate-700">
          Weka wote:
        </span>
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => markAll(status)}
            className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {statusLabels[status]}
          </button>
        ))}
      </div>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">Nambari</th>
              <th scope="col" className="px-4 py-3 font-semibold">Jina</th>
              <th scope="col" className="px-4 py-3 font-semibold">Hali</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {students.map((student) => {
              const current = statusesByReg[student.reg];
              return (
                <tr key={student.reg} className="text-slate-800">
                  <td className="px-4 py-3 font-medium whitespace-nowrap">
                    {student.reg}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {student.name}
                  </td>
                  <td className="px-4 py-3">
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label={`Hali ya ${student.name}`}
                    >
                      {statuses.map((status) => {
                        const active = current === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            aria-pressed={active}
                            onClick={() => mark(student.reg, status)}
                            className={`rounded-md border px-2.5 py-1 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none ${
                              active
                                ? statusStyles[status]
                                : "border-slate-300 bg-white text-slate-600 hover:border-slate-500"
                            }`}
                          >
                            {statusLabels[status]}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {students.length === 0 ? (
          <p className="p-6 text-center text-slate-600">
            Hakuna wanafunzi wa mfano kwenye fomu na stream ulizochagua.
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600" role="status">
          {date} &middot; waliowekwa {markedCount} kati ya {students.length}
          {markedCount > 0
            ? ` (${statuses
                .filter((status) => counts[status] > 0)
                .map((status) => `${statusLabels[status]}: ${counts[status]}`)
                .join(", ")})`
            : ""}
        </p>
        <button
          type="button"
          onClick={handleSave}
          className="shrink-0 rounded-lg bg-blue-700 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Hifadhi mahudhurio
        </button>
      </div>

      <p aria-live="polite" className="mt-3 min-h-6 text-sm font-medium text-slate-700">
        {message}
      </p>
    </DashboardShell>
  );
}

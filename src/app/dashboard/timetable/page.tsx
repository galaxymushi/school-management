"use client";

import { useState } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

const days = ["Jumatatu", "Jumanne", "Jumatano", "Alhamisi", "Ijumaa"] as const;

const periods = [
  { no: 1, time: "07:30 - 08:10" },
  { no: 2, time: "08:10 - 08:50" },
  { no: 3, time: "08:50 - 09:30" },
  { no: 4, time: "09:30 - 10:10" },
  { no: 5, time: "10:10 - 10:30" },
  { no: 6, time: "10:30 - 11:10" },
  { no: 7, time: "11:10 - 11:50" },
  { no: 8, time: "11:50 - 12:30" },
];

// Sample timetable for the appearance only. Real timetables will come
// from the database once Supabase is connected.
const schedule: Record<(typeof days)[number], string[]> = {
  Jumatatu: ["Hisabati", "Kiswahili", "English", "Biology", "Mapumziko", "Chemistry", "Physics", "Geography"],
  Jumanne: ["English", "Hisabati", "Physics", "Kiswahili", "Mapumziko", "Biology", "History", "Civics"],
  Jumatano: ["Biology", "Chemistry", "Hisabati", "English", "Mapumziko", "Kiswahili", "Geography", "Physics"],
  Alhamisi: ["Kiswahili", "Physics", "Chemistry", "History", "Mapumziko", "Hisabati", "English", "Biology"],
  Ijumaa: ["Geography", "Civics", "Biology", "Hisabati", "Mapumziko", "English", "Kiswahili", "History"],
};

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

export default function TimetablePage() {
  const [form, setForm] = useState(2);
  const [stream, setStream] = useState("A");

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Ratiba
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Ratiba ya wiki
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Ratiba ya vipindi kwa darasa lililochaguliwa.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: ratiba hii ni ya majaribio tu. Database halisi
          bado haijaunganishwa.
        </span>
      </div>

      <div className="card mt-6 p-5">
        <div className="grid gap-5 sm:grid-cols-2">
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

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <caption className="sr-only">
            Ratiba ya Fomu {form} Stream {stream}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">
                Kipindi
              </th>
              {days.map((day) => (
                <th key={day} scope="col" className="px-4 py-3 font-semibold">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {periods.map((period, index) => (
              <tr key={period.no} className="text-slate-800">
                <th scope="row" className="px-4 py-2.5 text-left font-medium whitespace-nowrap">
                  <span className="block font-semibold text-slate-900">
                    Kipindi {period.no}
                  </span>
                  <span className="text-xs text-slate-500">{period.time}</span>
                </th>
                {days.map((day) => {
                  const subject = schedule[day][index];
                  const isBreak = subject === "Mapumziko";
                  return (
                    <td key={`${day}-${period.no}`} className="px-4 py-2.5">
                      {isBreak ? (
                        <span className="text-xs font-semibold text-slate-500 uppercase">
                          Mapumziko
                        </span>
                      ) : (
                        <span className="inline-flex rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-800">
                          {subject}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Ukaguzi wa migongano (mwalimu au chumba kimoja kutumika mara mbili)
        utafanyika database ikishirikishwa, si kwenye skrini hii.
      </p>
    </DashboardShell>
  );
}

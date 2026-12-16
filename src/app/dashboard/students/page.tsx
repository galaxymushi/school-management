"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

type Student = {
  reg: string;
  name: string;
  gender: "Kike" | "Kiume";
  form: number;
  stream: string;
  guardian: string;
  phone: string;
  pending: boolean;
};

// Sample data for the appearance only. Real students will come from the
// database once Supabase is connected.
const sampleStudents: Student[] = [
  { reg: "MFN-001", name: "Amina J. Mhando", gender: "Kike", form: 1, stream: "A", guardian: "Neema Mhando", phone: "0712 345 678", pending: false },
  { reg: "MFN-002", name: "Baraka S. Kimaro", gender: "Kiume", form: 1, stream: "B", guardian: "Salome Kimaro", phone: "0755 210 934", pending: false },
  { reg: "MFN-003", name: "Zawadi T. Lyimo", gender: "Kike", form: 2, stream: "A", guardian: "Tumaini Lyimo", phone: "0766 881 045", pending: false },
  { reg: "MFN-004", name: "Elisante P. Massawe", gender: "Kiume", form: 3, stream: "A", guardian: "Pendo Massawe", phone: "0713 902 221", pending: false },
  { reg: "MFN-005", name: "Furaha D. Nnko", gender: "Kike", form: 4, stream: "B", guardian: "Daniel Nnko", phone: "0784 556 109", pending: false },
  { reg: "MFN-006", name: "Godfrey R. Shirima", gender: "Kiume", form: 5, stream: "A", guardian: "Rehema Shirima", phone: "0744 663 812", pending: false },
  { reg: "MFN-007", name: "Happiness M. Kavishe", gender: "Kike", form: 6, stream: "A", guardian: "Mbaraka Kavishe", phone: "0777 120 476", pending: false },
];

const forms = [1, 2, 3, 4, 5, 6];
const streams = ["A", "B", "C"];
const genders = ["Kike", "Kiume"] as const;

type Gender = (typeof genders)[number];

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
  const [students, setStudents] = useState<Student[]>(sampleStudents);
  const [query, setQuery] = useState("");
  const [formFilter, setFormFilter] = useState<number | "all">("all");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [reg, setReg] = useState("");
  const [gender, setGender] = useState<Gender>("Kike");
  const [dob, setDob] = useState("");
  const [form, setForm] = useState(1);
  const [stream, setStream] = useState("A");
  const [guardian, setGuardian] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = students.filter((student) => {
    const matchesForm = formFilter === "all" || student.form === formFilter;
    const matchesQuery =
      normalizedQuery === "" ||
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.reg.toLowerCase().includes(normalizedQuery);
    return matchesForm && matchesQuery;
  });

  function resetForm() {
    setName("");
    setReg("");
    setGender("Kike");
    setDob("");
    setForm(1);
    setStream("A");
    setGuardian("");
    setPhone("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 3) {
      nextErrors.name = "Andika jina kamili la mwanafunzi.";
    }

    const cleanReg = reg.trim().toUpperCase();
    if (cleanReg === "") {
      nextErrors.reg = "Nambari ya usajili inahitajika.";
    } else if (students.some((student) => student.reg.toUpperCase() === cleanReg)) {
      nextErrors.reg = "Nambari hii ya usajili tayari ipo. Tumia nyingine.";
    }

    if (dob !== "") {
      const birthDate = new Date(dob);
      if (Number.isNaN(birthDate.getTime()) || birthDate > new Date()) {
        nextErrors.dob = "Tarehe ya kuzaliwa si sahihi.";
      }
    }

    const cleanPhone = phone.replace(/\s+/g, "");
    if (cleanPhone !== "" && !/^\+?\d{9,13}$/.test(cleanPhone)) {
      nextErrors.phone = "Weka nambari ya simu sahihi (mf. 0712345678).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage(null);
      return;
    }

    setStudents((previous) => [
      {
        reg: cleanReg,
        name: name.trim(),
        gender,
        form,
        stream,
        guardian: guardian.trim() === "" ? "-" : guardian.trim(),
        phone: phone.trim() === "" ? "-" : phone.trim(),
        pending: true,
      },
      ...previous,
    ]);
    setMessage(
      `Mwanafunzi ${name.trim()} ameongezwa kwenye orodha ya majaribio. Haijahifadhiwa kwenye database bado.`,
    );
    resetForm();
    setShowForm(false);
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none";

  return (
    <DashboardShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
            Wanafunzi
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Kumbukumbu za wanafunzi
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Tafuta mwanafunzi kwa jina au nambari ya usajili, au sajili
            mwanafunzi mpya.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          aria-expanded={showForm}
          aria-controls="student-form"
          className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
        >
          {showForm ? "Funga fomu" : "Sajili mwanafunzi"}
        </button>
      </div>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: wanafunzi hapa ni wa majaribio tu. Database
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
          id="student-form"
          onSubmit={handleSubmit}
          noValidate
          className="card mt-5 p-5"
          aria-labelledby="student-form-heading"
        >
          <h2
            id="student-form-heading"
            className="text-lg font-bold text-slate-900"
          >
            Sajili mwanafunzi mpya
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="s-name" className="block text-sm font-semibold text-slate-800">
                Jina kamili
              </label>
              <input
                id="s-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "s-name-error" : undefined}
                className={inputClass}
                placeholder="Mf. Amina J. Mhando"
              />
              {errors.name ? (
                <p id="s-name-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="s-reg" className="block text-sm font-semibold text-slate-800">
                Nambari ya usajili
              </label>
              <input
                id="s-reg"
                value={reg}
                onChange={(event) => setReg(event.target.value)}
                aria-invalid={errors.reg ? true : undefined}
                aria-describedby={errors.reg ? "s-reg-error" : undefined}
                className={inputClass}
                placeholder="Mf. MFN-010"
              />
              {errors.reg ? (
                <p id="s-reg-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.reg}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="s-dob" className="block text-sm font-semibold text-slate-800">
                Tarehe ya kuzaliwa
              </label>
              <input
                id="s-dob"
                type="date"
                value={dob}
                onChange={(event) => setDob(event.target.value)}
                aria-invalid={errors.dob ? true : undefined}
                aria-describedby={errors.dob ? "s-dob-error" : undefined}
                className={inputClass}
              />
              {errors.dob ? (
                <p id="s-dob-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.dob}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="s-guardian" className="block text-sm font-semibold text-slate-800">
                Mzazi au mlezi
              </label>
              <input
                id="s-guardian"
                value={guardian}
                onChange={(event) => setGuardian(event.target.value)}
                className={inputClass}
                placeholder="Mf. Neema Mhando"
              />
            </div>

            <div>
              <label htmlFor="s-phone" className="block text-sm font-semibold text-slate-800">
                Simu ya mzazi
              </label>
              <input
                id="s-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "s-phone-error" : undefined}
                className={inputClass}
                placeholder="Mf. 0712345678"
              />
              {errors.phone ? (
                <p id="s-phone-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <ChipGroup
              legend="Jinsia"
              options={[...genders]}
              value={gender}
              onChange={setGender}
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

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className={`rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 ${focusRing}`}
            >
              Hifadhi mwanafunzi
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

      <div className="mt-6 flex flex-col gap-4">
        <div className="relative max-w-md">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <label htmlFor="student-search" className="sr-only">
            Tafuta mwanafunzi
          </label>
          <input
            id="student-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tafuta kwa jina au nambari ya usajili..."
            className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-10 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Chumiza kwa fomu">
          {(["all", ...forms] as Array<"all" | number>).map((option) => {
            const active = formFilter === option;
            return (
              <button
                key={String(option)}
                type="button"
                aria-pressed={active}
                onClick={() => setFormFilter(option)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-blue-700 bg-blue-700 text-white hover:bg-blue-800"
                    : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-800"
                } ${focusRing}`}
              >
                {option === "all" ? "Fomu zote" : `Fomu ${option}`}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-600" role="status">
        Inaonyesha wanafunzi {filtered.length}.
      </p>

      <div className="card mt-3 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">Nambari ya usajili</th>
              <th scope="col" className="px-4 py-3 font-semibold">Jina kamili</th>
              <th scope="col" className="px-4 py-3 font-semibold">Jinsia</th>
              <th scope="col" className="px-4 py-3 font-semibold">Fomu na stream</th>
              <th scope="col" className="px-4 py-3 font-semibold">Mzazi au mlezi</th>
              <th scope="col" className="px-4 py-3 font-semibold">Simu</th>
              <th scope="col" className="px-4 py-3 font-semibold">Hali</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((student) => (
              <tr key={student.reg} className="text-slate-800">
                <td className="px-4 py-3 font-medium whitespace-nowrap">{student.reg}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{student.name}</td>
                <td className="px-4 py-3">{student.gender}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                    Fomu {student.form} &middot; Stream {student.stream}
                  </span>
                </td>
                <td className="px-4 py-3">{student.guardian}</td>
                <td className="px-4 py-3 whitespace-nowrap">{student.phone}</td>
                <td className="px-4 py-3">
                  {student.pending ? (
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
            Hakuna mwanafunzi anayeendana na utafutaji wako.
          </p>
        ) : null}
      </div>
    </DashboardShell>
  );
}

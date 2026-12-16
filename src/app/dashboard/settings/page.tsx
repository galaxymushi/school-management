"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

const years = [2026, 2025, 2024];
const languages = ["Kiswahili", "English"];

export default function SettingsPage() {
  const [name, setName] = useState("Shule ya Sekondari Mfano");
  const [regNo, setRegNo] = useState("S.1234");
  const [address, setAddress] = useState("S.L.P 123, Dar es Salaam");
  const [phone, setPhone] = useState("0712 000 000");
  const [email, setEmail] = useState("info@shule.ac.tz");
  const [year, setYear] = useState(2026);
  const [language, setLanguage] = useState("Kiswahili");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 3) {
      nextErrors.name = "Andika jina la shule.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Weka barua pepe sahihi ya shule.";
    }
    if (phone.trim() !== "" && !/^\+?\d[\d\s]{8,14}$/.test(phone.trim())) {
      nextErrors.phone = "Weka nambari ya simu sahihi.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage(null);
      return;
    }

    setMessage(
      "Hali ya majaribio: mabadiliko yamehakikiwa lakini hayajahifadhiwa. Kuhifadhi kutawezekana database itakapounganishwa.",
    );
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none";

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Mipangilio
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Mipangilio ya shule
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Taarifa za shule, mwaka wa masomo na lugha ya mfumo.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-3xl space-y-6">
        <section aria-labelledby="taarifa-shule" className="card p-5">
          <h2 id="taarifa-shule" className="text-lg font-bold text-slate-900">
            Taarifa za shule
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="set-name" className="block text-sm font-semibold text-slate-800">
                Jina la shule
              </label>
              <input
                id="set-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "set-name-error" : undefined}
                className={inputClass}
              />
              {errors.name ? (
                <p id="set-name-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="set-reg" className="block text-sm font-semibold text-slate-800">
                Nambari ya usajili wa shule
              </label>
              <input
                id="set-reg"
                value={regNo}
                onChange={(event) => setRegNo(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="set-address" className="block text-sm font-semibold text-slate-800">
                Anwani
              </label>
              <input
                id="set-address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="set-phone" className="block text-sm font-semibold text-slate-800">
                Simu
              </label>
              <input
                id="set-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "set-phone-error" : undefined}
                className={inputClass}
              />
              {errors.phone ? (
                <p id="set-phone-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="set-email" className="block text-sm font-semibold text-slate-800">
                Barua pepe
              </label>
              <input
                id="set-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "set-email-error" : undefined}
                className={inputClass}
              />
              {errors.email ? (
                <p id="set-email-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="masomo-mipangilio" className="card p-5">
          <h2 id="masomo-mipangilio" className="text-lg font-bold text-slate-900">
            Mwaka wa masomo na lugha
          </h2>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <ChipGroup
              legend="Mwaka wa masomo"
              options={years}
              value={year}
              onChange={setYear}
            />
            <ChipGroup
              legend="Lugha ya mfumo"
              options={languages}
              value={language}
              onChange={setLanguage}
            />
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Mabadiliko ya lugha yataanza kufanya kazi baada ya tafsiri za
            kurasa kuwekwa. Kwa sasa Kiswahili ni chaguo-msingi.
          </p>
        </section>

        <section aria-labelledby="usalama-mipangilio" className="card p-5">
          <h2 id="usalama-mipangilio" className="text-lg font-bold text-slate-900">
            Usalama
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Majukumu hubadilishwa na msimamizi pekee.</li>
            <li>Database inalinda data kwa Row Level Security kwa kila jukumu.</li>
            <li>Hakuna ufunguo wa service_role kwenye mfumo huu wa mbele.</li>
          </ul>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Hifadhi mipangilio
          </button>
          <p aria-live="polite" className="text-sm font-medium text-slate-700">
            {message}
          </p>
        </div>
      </form>
    </DashboardShell>
  );
}

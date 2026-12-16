"use client";

import { useState, type FormEvent } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { ChipGroup } from "@/components/chip-group";

type Invoice = {
  reg: string;
  name: string;
  form: number;
  expected: number;
  paid: number;
};

type Receipt = {
  reg: string;
  amount: number;
  method: string;
  pending: boolean;
};

// Sample data for the appearance only. Real figures will come from the
// database once Supabase is connected.
const initialInvoices: Invoice[] = [
  { reg: "MFN-001", name: "Amina J. Mhando", form: 1, expected: 450000, paid: 450000 },
  { reg: "MFN-002", name: "Baraka S. Kimaro", form: 1, expected: 450000, paid: 250000 },
  { reg: "MFN-003", name: "Zawadi T. Lyimo", form: 2, expected: 500000, paid: 500000 },
  { reg: "MFN-004", name: "Elisante P. Massawe", form: 3, expected: 500000, paid: 150000 },
  { reg: "MFN-005", name: "Furaha D. Nnko", form: 4, expected: 520000, paid: 0 },
  { reg: "MFN-006", name: "Godfrey R. Shirima", form: 5, expected: 550000, paid: 300000 },
];

const methods = ["M-Pesa", "Tigo Pesa", "Airtel Money", "Benki", "Taslimu"];

function formatTzs(value: number) {
  return `TZS ${value.toLocaleString("en-US")}`;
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

export default function FinancePage() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [receipts, setReceipts] = useState<Receipt[]>([]);

  const [reg, setReg] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState(methods[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  const totalExpected = invoices.reduce((sum, item) => sum + item.expected, 0);
  const totalPaid = invoices.reduce((sum, item) => sum + item.paid, 0);
  const outstanding = totalExpected - totalPaid;
  const collectionRate =
    totalExpected === 0 ? 0 : Math.round((totalPaid / totalExpected) * 100);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const cleanReg = reg.trim().toUpperCase();
    const value = Number(amount);

    const invoice = invoices.find(
      (item) => item.reg.toUpperCase() === cleanReg,
    );
    if (cleanReg === "") {
      nextErrors.reg = "Andika nambari ya usajili wa mwanafunzi.";
    } else if (!invoice) {
      nextErrors.reg = "Hakuna mwanafunzi wa mfano mwenye nambari hii.";
    }

    const balance = invoice ? invoice.expected - invoice.paid : 0;
    if (amount.trim() === "" || Number.isNaN(value) || value <= 0) {
      nextErrors.amount = "Weka kiasi sahihi cha malipo.";
    } else if (invoice && value > balance) {
      nextErrors.amount = `Kiasi hiki kinazidi salio (${formatTzs(balance)}).`;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !invoice) {
      setMessage(null);
      return;
    }

    setInvoices((previous) =>
      previous.map((item) =>
        item.reg === invoice.reg ? { ...item, paid: item.paid + value } : item,
      ),
    );
    setReceipts((previous) => [
      { reg: invoice.reg, amount: value, method, pending: true },
      ...previous,
    ]);
    setMessage(
      `Risiti ya ${formatTzs(value)} kwa ${invoice.name} imeandikishwa kwenye orodha ya majaribio. Haijahifadhiwa kwenye database bado.`,
    );
    setReg("");
    setAmount("");
  }

  const inputClass =
    "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:outline-none";

  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Fedha
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        Ada na malipo
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Muhtasari wa ada zilizotarajiwa, zilizolipwa na salio la wanafunzi.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: kiasi, ankara na risiti hapa ni za majaribio tu.
          Database halisi bado haijaunganishwa.
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Ada inayotarajiwa</p>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {formatTzs(totalExpected)}
          </p>
        </div>
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Iliyolipwa</p>
          <p className="mt-1 text-xl font-bold text-green-700">
            {formatTzs(totalPaid)}
          </p>
        </div>
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Salio</p>
          <p className="mt-1 text-xl font-bold text-red-700">
            {formatTzs(outstanding)}
          </p>
        </div>
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-600">Asilimia ya makusanyo</p>
          <p className="mt-1 text-xl font-bold text-blue-800">{collectionRate}%</p>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
            role="img"
            aria-label={`Makusanyo ni asilimia ${collectionRate}`}
          >
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${collectionRate}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="card h-fit p-5"
          aria-labelledby="malipo-heading"
        >
          <h2 id="malipo-heading" className="text-lg font-bold text-slate-900">
            Rekodi malipo
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="pay-reg" className="block text-sm font-semibold text-slate-800">
                Nambari ya usajili
              </label>
              <input
                id="pay-reg"
                value={reg}
                onChange={(event) => setReg(event.target.value)}
                aria-invalid={errors.reg ? true : undefined}
                aria-describedby={errors.reg ? "pay-reg-error" : undefined}
                className={inputClass}
                placeholder="Mf. MFN-002"
              />
              {errors.reg ? (
                <p id="pay-reg-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.reg}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="pay-amount" className="block text-sm font-semibold text-slate-800">
                Kiasi (TZS)
              </label>
              <input
                id="pay-amount"
                type="number"
                inputMode="numeric"
                min={1}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-invalid={errors.amount ? true : undefined}
                aria-describedby={errors.amount ? "pay-amount-error" : undefined}
                className={inputClass}
                placeholder="Mf. 100000"
              />
              {errors.amount ? (
                <p id="pay-amount-error" className="mt-1 text-sm font-medium text-red-700">
                  {errors.amount}
                </p>
              ) : null}
            </div>

            <ChipGroup
              legend="Njia ya malipo"
              options={methods}
              value={method}
              onChange={setMethod}
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Rekodi malipo
          </button>

          <p
            aria-live="polite"
            className="mt-3 min-h-6 text-sm font-medium text-slate-700"
          >
            {message}
          </p>
        </form>

        <div className="space-y-6 lg:col-span-2">
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Ankara za ada</caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th scope="col" className="px-4 py-3 font-semibold">Mwanafunzi</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Fomu</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Inayotarajiwa</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Iliyolipwa</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Salio</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Hali</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invoices.map((invoice) => {
                  const balance = invoice.expected - invoice.paid;
                  return (
                    <tr key={invoice.reg} className="text-slate-800">
                      <td className="px-4 py-3">
                        <span className="block font-semibold text-slate-900">
                          {invoice.name}
                        </span>
                        <span className="text-xs text-slate-500">{invoice.reg}</span>
                      </td>
                      <td className="px-4 py-3">{invoice.form}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{formatTzs(invoice.expected)}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{formatTzs(invoice.paid)}</td>
                      <td className="px-4 py-3 font-semibold whitespace-nowrap">
                        {formatTzs(balance)}
                      </td>
                      <td className="px-4 py-3">
                        {balance === 0 ? (
                          <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-800">
                            Amelipa yote
                          </span>
                        ) : invoice.paid === 0 ? (
                          <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                            Hajalipa
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                            Amelipa kiasi
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="card p-5">
            <h2 className="text-lg font-bold text-slate-900">Risiti za hivi karibuni</h2>
            {receipts.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">
                Hakuna risiti bado. Rekodi malipo upande wa kushoto.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-200">
                {receipts.map((receipt, index) => (
                  <li
                    key={`${receipt.reg}-${index}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <span className="font-medium text-slate-900">
                      {receipt.reg} &middot; {receipt.method}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="font-semibold">{formatTzs(receipt.amount)}</span>
                      <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900">
                        Haijahifadhiwa
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

import DashboardShell from "@/components/dashboard-shell";

type Role = "admin" | "teacher" | "parent" | "student";

const roleLabels: Record<Role, string> = {
  admin: "Msimamizi",
  teacher: "Mwalimu",
  parent: "Mzazi",
  student: "Mwanafunzi",
};

const roleChipClasses: Record<Role, string> = {
  admin: "border-blue-300 bg-blue-100 text-blue-900",
  teacher: "border-sky-200 bg-sky-50 text-sky-800",
  parent: "border-slate-300 bg-slate-100 text-slate-700",
  student: "border-cyan-200 bg-cyan-50 text-cyan-800",
};

type AdminUser = {
  name: string;
  email: string;
  role: Role;
};

// Sample data for the appearance only. Real users will come from the
// profiles table once Supabase is connected.
const sampleUsers: AdminUser[] = [
  { name: "Msimamizi Mkuu", email: "admin@shule.ac.tz", role: "admin" },
  { name: "John Pallangyo", email: "j.pallangyo@shule.ac.tz", role: "teacher" },
  { name: "Neema Kimaro", email: "n.kimaro@shule.ac.tz", role: "teacher" },
  { name: "Mzazi A", email: "mzazi.a@shule.ac.tz", role: "parent" },
  { name: "Mzazi B", email: "mzazi.b@shule.ac.tz", role: "parent" },
  { name: "Amina J. Mhando", email: "a.mhando@shule.ac.tz", role: "student" },
];

const stats: Array<{ label: string; value: string; note: string }> = [
  { label: "Wanafunzi", value: "9", note: "wa mfano" },
  { label: "Walimu", value: "6", note: "wa mfano" },
  { label: "Wazazi", value: "2", note: "wa mfano" },
  { label: "Matokeo ya 2026", value: "4", note: "ya mfano" },
];

const securityChecks = [
  "RLS imewashwa kwenye majedwali yote ya database.",
  "Akaunti mpya huanza kama mzazi, kamwe si msimamizi.",
  "Msimamizi pekee anaweza kubadilisha jukumu la mtumiaji.",
  "Mwalimu anaona fomu na somo lake tu.",
  "Mzazi anaona mtoto wake tu, mwanafunzi anaona matokeo yake tu.",
];

const recentActivity: Array<{ text: string; time: string }> = [
  { text: "Mwalimu John Pallangyo aliingiza alama za Mathematics, Fomu 2.", time: "Leo, saa 3" },
  { text: "Msimamizi alisajili mwanafunzi mpya MFN-009.", time: "Jana, saa 6" },
  { text: "Mzazi A alifungua matokeo ya mtoto wake.", time: "Jana, saa 2" },
  { text: "Msimamizi alibadilisha jukumu la Neema Kimaro kuwa mwalimu.", time: "Siku 2 zilizopita" },
];

function ShieldIcon({ className }: { className?: string }) {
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
      <path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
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
      <path d="M4.5 12.5l4.5 4.5L19.5 6.5" />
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

export default function AdminPage() {
  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Msimamizi
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        Sehemu ya msimamizi
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Hapa msimamizi huona muhtasari wa shule, watumiaji na majukumu yao,
        pamoja na hali ya usalama.
      </p>

      <div
        role="alert"
        className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
      >
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          Mwonekano wa mfano: takwimu, watumiaji na shughuli hapa ni za
          majaribio tu. Database halisi bado haijaunganishwa.
        </span>
      </div>

      <section aria-labelledby="muhtasari-heading" className="mt-6">
        <h2 id="muhtasari-heading" className="sr-only">
          Muhtasari
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5">
              <p className="text-sm font-medium text-slate-600">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-blue-800">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="watumiaji-heading" className="mt-8">
        <h2
          id="watumiaji-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Watumiaji na majukumu
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Msimamizi pekee ndiye anayeweza kubadilisha jukumu la mtumiaji.
        </p>

        <div className="glass mt-3 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/70 bg-white/60 text-slate-600">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Jina
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Barua pepe
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Jukumu
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Kitendo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sampleUsers.map((user) => (
                <tr key={user.email} className="text-slate-800">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {user.name}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{user.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${roleChipClasses[user.role]}`}
                    >
                      {roleLabels[user.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled
                      className="cursor-not-allowed rounded-lg border border-slate-300 bg-white/70 px-3 py-1.5 text-sm font-semibold text-slate-400"
                    >
                      Badilisha jukumu
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Kubadilisha jukumu hufanya kazi database itakapounganishwa, na ni
          msimamizi aliyeingia pekee anayeweza.
        </p>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="usalama-heading">
          <h2
            id="usalama-heading"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900"
          >
            <ShieldIcon className="h-6 w-6 text-blue-700" />
            Hali ya usalama
          </h2>
          <ul className="glass mt-3 space-y-3 rounded-2xl p-5">
            {securityChecks.map((check) => (
              <li key={check} className="flex gap-3 text-sm text-slate-700">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-700 text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{check}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="shughuli-heading">
          <h2
            id="shughuli-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Shughuli za hivi karibuni
          </h2>
          <ul className="glass mt-3 divide-y divide-slate-200 rounded-2xl">
            {recentActivity.map((activity) => (
              <li
                key={activity.text}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-slate-700">{activity.text}</span>
                <span className="text-xs whitespace-nowrap text-slate-500">
                  {activity.time}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}

import Link from "next/link";
import DashboardShell from "@/components/dashboard-shell";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

function UsersIcon({ className }: { className?: string }) {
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
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3.5 19c.8-2.8 2.9-4.5 5.5-4.5s4.7 1.7 5.5 4.5" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16.2 14.7c2 .3 3.5 1.8 4.1 4.3" />
    </svg>
  );
}

function BoardIcon({ className }: { className?: string }) {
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
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M12 16v3M8.5 21 12 19l3.5 2" />
      <path d="M7 9h4M7 12.5h7" />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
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
      <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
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
      <path d="M4 4v16h16" />
      <path d="M8.5 16v-4.5M12.5 16V8M16.5 16v-7" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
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
      <path d="M4 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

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

const modules = [
  {
    title: "Wanafunzi",
    text: "Kumbukumbu za usajili wa wanafunzi kwa fomu na stream, pamoja na walezi wao.",
    href: "/dashboard/students",
    Icon: UsersIcon,
  },
  {
    title: "Walimu",
    text: "Majukumu ya walimu kwa somo, fomu na stream.",
    href: "/dashboard/teachers",
    Icon: BoardIcon,
  },
  {
    title: "Matokeo",
    text: "Alama za wanafunzi na madaraja kwa mizani ya NECTA.",
    href: "/dashboard/results",
    Icon: ChartIcon,
  },
  {
    title: "Kuingiza matokeo",
    text: "Andika alama za mtihani kwa fomu, stream na somo.",
    href: "/dashboard/results/entry",
    Icon: ChartIcon,
  },
  {
    title: "Msimamizi",
    text: "Watumiaji na majukumu yao, pamoja na hali ya usalama.",
    href: "/dashboard/admin",
    Icon: ShieldIcon,
  },
];

export default function DashboardHomePage() {
  return (
    <DashboardShell>
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Dashboard
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Karibu kwenye mfumo wako.
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Chagua sehemu unayotaka kufanya kazi nayo. Sehemu hizi kwa sasa
        zinaonyesha mwonekano wenye data ya mfano hadi database halisi
        itakapounganishwa.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {modules.map(({ title, text, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className={`group glass rounded-2xl p-5 transition hover:shadow-xl hover:shadow-blue-900/10 ${focusRing}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-6 w-6" />
              </span>
              <ArrowIcon className="h-5 w-5 text-slate-400 transition-colors group-hover:text-blue-700" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {text}
            </p>
            <span className="mt-4 inline-flex text-sm font-semibold text-blue-700">
              Fungua sehemu
            </span>
          </Link>
        ))}

        <article className="cursor-not-allowed rounded-2xl border border-white/60 bg-white/40 p-5 backdrop-blur">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-slate-400">
            <HomeIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-400">Wazazi</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Taarifa za walezi na uhusiano wa watoto wao.
          </p>
          <span className="mt-4 inline-flex rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-500">
            Inakuja hivi karibuni
          </span>
        </article>
      </div>
    </DashboardShell>
  );
}

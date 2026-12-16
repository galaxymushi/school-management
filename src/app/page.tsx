import Link from "next/link";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

function CapIcon({ className }: { className?: string }) {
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
      <path d="M12 4 2.5 9 12 14l9.5-5z" />
      <path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5" />
      <path d="M21.5 9v5" />
    </svg>
  );
}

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

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-lg ${focusRing}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-700 text-white">
              <CapIcon className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-stone-900">
                Usimamizi wa Shule
              </span>
              <span className="block text-xs text-stone-500">
                Fomu 1 hadi 6
              </span>
            </span>
          </Link>

          <nav
            aria-label="Urambazaji mkuu"
            className="hidden items-center gap-8 text-sm font-medium text-stone-700 md:flex"
          >
            <a href="#huduma" className={`rounded-md hover:text-teal-800 ${focusRing}`}>
              Huduma
            </a>
            <a href="#usalama" className={`rounded-md hover:text-teal-800 ${focusRing}`}>
              Usalama
            </a>
            <a href="#hatua" className={`rounded-md hover:text-teal-800 ${focusRing}`}>
              Hatua za kuanza
            </a>
          </nav>

          <Link
            href="/login"
            className={`inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 active:bg-teal-900 ${focusRing}`}
          >
            Ingia
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section id="mwanzo" className="bg-stone-50">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 uppercase">
                <ShieldIcon className="h-4 w-4" />
                Mfumo rasmi wa shule
              </p>
              <h1 className="mt-5 text-5xl leading-[1.05] font-bold tracking-tight text-stone-900 sm:text-6xl">
                Taarifa za shule mahali pamoja.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
                Wanafunzi, walimu na wazazi wanaingia kwenye mfumo mmoja.
                Kila mtu anaona taarifa zinazomhusu yeye tu, salama na kwa
                utaratibu.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/login"
                  className={`inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800 active:bg-teal-900 ${focusRing}`}
                >
                  Ingia kwenye mfumo
                  <ArrowIcon className="h-5 w-5" />
                </Link>
                <a
                  href="#huduma"
                  className={`inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-6 py-3 font-semibold text-stone-800 transition-colors hover:border-teal-600 hover:text-teal-800 ${focusRing}`}
                >
                  Angalia huduma
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm text-stone-600">
                <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                Taarifa za wanafunzi zinalindwa na sheria za ufikiaji kwa
                mujibu wa jukumu la kila mtumiaji.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xl shadow-stone-900/5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-stone-900">Muhtasari wa mfumo</p>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                  Muonekano wa mfano
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-xl font-bold text-teal-800">6</p>
                  <p className="mt-1 text-xs text-stone-500">Fomu, 1 hadi 6</p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-xl font-bold text-teal-800">9</p>
                  <p className="mt-1 text-xs text-stone-500">Masomo ya msingi</p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-sm leading-6 font-bold text-teal-800">NECTA</p>
                  <p className="mt-1 text-xs text-stone-500">Viwango vya alama</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  { subject: "Kiswahili", grade: "A", width: "82%" },
                  { subject: "Mathematics", grade: "B", width: "68%" },
                  { subject: "English", grade: "C", width: "52%" },
                ].map((row) => (
                  <div key={row.subject} className="flex items-center gap-3">
                    <span className="w-24 shrink-0 text-sm font-medium text-stone-700">
                      {row.subject}
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200">
                      <span
                        className="block h-full rounded-full bg-teal-600"
                        style={{ width: row.width }}
                      />
                    </span>
                    <span className="w-8 shrink-0 rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 text-center text-sm font-bold text-teal-800">
                      {row.grade}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-stone-200 pt-4 text-xs text-stone-500">
                Madaraja ya mwisho huhesabiwa na mfumo kulingana na mizani
                iliyohifadhiwa kwenye database.
              </p>
            </div>
          </div>
        </section>

        <section id="huduma" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
              Huduma
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Kila mtumiaji ana kazi yake
            </h2>
            <p className="mt-4 max-w-2xl text-stone-600">
              Mfumo hutoa sehemu tofauti kwa msimamizi, mwalimu, mzazi na
              mwanafunzi. Hakuna anayeona taarifa za mtu mwingine bila
              ruhusa.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <article className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-lg hover:shadow-stone-900/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <UsersIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  Wanafunzi
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Usajili wa wanafunzi kwa fomu na stream, pamoja na
                  taarifa za mawasiliano ya walezi.
                </p>
              </article>

              <article className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-lg hover:shadow-stone-900/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <BoardIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  Walimu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Majukumu ya walimu kwa somo, fomu na stream. Mwalimu
                  huingiza alama za masomo aliyopewa tu.
                </p>
              </article>

              <article className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-lg hover:shadow-stone-900/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <HomeIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  Wazazi
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Mzazi anafuata maendeleo na matokeo ya mtoto wake tu,
                  salama kupitia akaunti yake.
                </p>
              </article>

              <article className="rounded-2xl border border-teal-900 bg-teal-900 p-6 text-white transition hover:shadow-lg hover:shadow-stone-900/10">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-teal-100">
                  <ChartIcon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">Matokeo</h3>
                <p className="mt-2 text-sm leading-relaxed text-teal-50">
                  Alama hubadilishwa kuwa madaraja na division kwa mizani
                  ya NECTA iliyohifadhiwa kwenye mfumo.
                </p>
                <div className="mt-4 flex gap-1.5" aria-hidden="true">
                  {["A", "B", "C", "D", "F"].map((grade) => (
                    <span
                      key={grade}
                      className="rounded-md border border-white/25 px-2 py-0.5 text-xs font-bold"
                    >
                      {grade}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="usalama" className="bg-teal-50">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
                Usalama
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Usalama wa taarifa za watoto kwanza
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-stone-600">
                Sheria za ufikiaji ziko kwenye database yenyewe. Hata kama
                mtu anajaribu kubadilisha anwani ya ukurasa, mfumo
                humzuia kuona taarifa ambazo si zake.
              </p>
            </div>

            <ul className="space-y-5">
              {[
                {
                  title: "Kila mtu anaona zake tu",
                  text: "Mwalimu huona fomu na somo lake, mzazi huona mtoto wake, na mwanafunzi huona matokeo yake mwenyewe.",
                },
                {
                  title: "Hakuna anayejiingiza kama msimamizi",
                  text: "Akaunti mpya huanza kama ya mzazi. Msimamizi pekee ndiye anayeweza kubadilisha jukumu la mtumiaji.",
                },
                {
                  title: "Viwango haviko kwenye code",
                  text: "Mizani ya alama na division imehifadhiwa kwenye majedwali, hivyo shule inaweza kuibadilisha bila kubadilisha mfumo.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-700 text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold text-stone-900">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                      {item.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="hatua" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
              Hatua za kuanza
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Kuanza ni rahisi
            </h2>

            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Tengeneza akaunti",
                  text: "Msimamizi wa shule husajili akaunti za wafanyakazi, wazazi na wanafunzi.",
                },
                {
                  step: "2",
                  title: "Ingia kwenye mfumo",
                  text: "Tumia barua pepe na nenosiri lako kwenye ukurasa wa kuingia.",
                },
                {
                  step: "3",
                  title: "Tazama taarifa zako",
                  text: "Mwanafunzi, mzazi na mwalimu wanaona sehemu zao tu za mfumo.",
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-700 text-base font-bold text-white">
                    {item.step}
                  </span>
                  <span>
                    <span className="block font-semibold text-stone-900">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-stone-600">
                      {item.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-14 flex flex-col gap-5 rounded-3xl bg-teal-900 p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Tayari kuingia?
                </h2>
                <p className="mt-2 max-w-xl text-teal-50">
                  Wafanyakazi na wazazi waliosajiliwa wanaweza kuendelea
                  kwenye mfumo wao.
                </p>
              </div>
              <Link
                href="/login"
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-teal-900 transition-colors hover:bg-teal-50 active:bg-teal-100 ${focusRing}`}
              >
                Ingia sasa
                <ArrowIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-2 font-medium text-stone-700">
            <CapIcon className="h-5 w-5 text-teal-700" />
            Mfumo wa Usimamizi wa Shule
          </p>
          <p>
            Shule ya sekondari, Fomu 1 hadi 6 &middot; &copy; {year} Haki zote
            zimehifadhiwa.
          </p>
        </div>
      </footer>
    </>
  );
}

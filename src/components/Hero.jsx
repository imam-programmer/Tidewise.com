import Link from "next/link";
import PublicHeroStats from "@/mockData/PublicHeroStats.json"


export default function Hero() {
  return (
    <section className="bg-[radial-gradient(circle_at_85%_20%,#e6f5f4,transparent_55%)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

        {/*  text part*/}
        <div>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-deep sm:text-5xl lg:text-6xl">
            Get paid for the work you love.
          </h1>

          <p className="mt-5 max-w-md text-lg text-slate-600">
            Plan projects, track time and send invoices that clients actually
            pay, all in one calm workspace.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="rounded-xl bg-amber-brand px-6 py-3 font-semibold text-deep transition hover:brightness-95"
            >
              Start free
            </Link>
            <a
              href="#demo"
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-deep transition hover:bg-white"
            >
              Watch demo
            </a>
          </div>
        </div>


        {/* chart part*/}
        <div className="relative mx-auto h-72 w-full max-w-lg sm:h-80">
          {/* Revenue card */}
          <div className="absolute inset-0 bottom-10 left-6 rounded-3xl bg-deep p-5 text-white shadow-2xl">
            <p className="font-bold">Revenue</p>
            <svg viewBox="0 0 300 110" className="mt-4 h-32 w-full">
              <path
                d="M0 90 C40 70 70 85 105 55 S170 60 205 35 S265 40 300 10"
                fill="none"
                stroke="#f5a524"
                strokeWidth="3"
              />
              <path
                d="M0 100 C50 90 90 95 140 75 S230 70 300 50"
                fill="none"
                stroke="#0b8f8c"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/*this is for hero two Badges */}
          <div className="absolute -top-5 left-0 z-10 rounded-xl bg-amber-brand px-3 py-2 font-extrabold text-deep shadow-lg">
            + $1,250 paid
          </div>

          <div className="absolute -right-2 bottom-0 z-10 w-44 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
            <p className="font-bold text-deep">Invoice #1042</p>
            <p className="text-sm text-slate-500">Lumen Co.</p>
            <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Paid
            </span>
          </div>

        {/* ============================================ */}
        </div>
      </div>

      {/*this is for Trust stats */}
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-3 px-6 py-5 text-slate-500">
          {PublicHeroStats.map((s) => (
            <span key={s.label}>
              <b className="mr-1.5 text-lg text-deep">{s.value}</b>
              {s.label}
            </span>
          ))}
        </div>
      </div>
      {/* ==================================================== */}
    </section>
  );
}
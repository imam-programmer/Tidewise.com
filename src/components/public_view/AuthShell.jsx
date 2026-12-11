import Link from "next/link";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto my-8 grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
      {/* Left panel (mobile-e lukano) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-teal-brand to-deep p-10 text-white md:flex">
        <Link href="/" className="relative z-10 flex items-center gap-2 text-lg font-extrabold">
          <span className="h-6 w-6 rounded-lg bg-linear-to-br from-teal-brand to-amber-brand" />
          Tidewise
        </Link>

        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold leading-tight">
            Run your freelance work from one calm place.
          </h2>
          <p className="mt-3 max-w-xs text-white/80">
            Track projects, send invoices, get paid on time.
          </p>
        </div>

        <span className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-amber-brand" />
        <span className="pointer-events-none absolute bottom-14 right-16 h-24 w-24 rounded-full border-14 border-white/25" />
      </div>

      {/* Right: form */}
      <div className="p-8 sm:p-12">
        <h1 className="text-2xl font-extrabold text-deep">{title}</h1>
        <p className="mt-1 text-slate-500">{subtitle}</p>

        <div className="mt-8">{children}</div>

        <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
      </div>
    </div>
  );
}
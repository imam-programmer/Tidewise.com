function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a6 6 0 0 0-6 6v3.6c0 .5-.2 1-.5 1.4L4 15v1h16v-1l-1.5-2c-.3-.4-.5-.9-.5-1.4V8a6 6 0 0 0-6-6Z" />
      <path d="M9.5 18a2.5 2.5 0 0 0 5 0h-5Z" />
    </svg>
  );
}

export default function PrivetNav({buttonText}) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
      <div className="relative w-full max-w-xs">
        <label htmlFor="global-search" className="sr-only">
          Search projects and clients
        </label>
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-teal-700/60">
          <SearchIcon />
        </span>
        <input
          id="global-search"
          type="search"
          placeholder="Search projects, clients..."
          className="h-10 w-full rounded-lg bg-teal-50 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-500 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-teal-600"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="h-10 whitespace-nowrap rounded-lg bg-[#f5a623] px-4 text-sm font-bold text-amber-950 transition hover:bg-[#e8961a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
        >
          + {buttonText}
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-amber-500 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <BellIcon />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-teal-50" />
        </button>

        <button
          type="button"
          aria-label="Account menu"
          className="grid h-10 w-10 place-items-center rounded-full bg-[#f5a623] text-sm font-bold text-amber-950 transition hover:bg-[#e8961a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
        >
          MI
        </button>
      </div>
    </header>
  );
}
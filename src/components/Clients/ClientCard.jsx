const AVATAR = {
  amber: "bg-[#f5a623] text-amber-950",
  teal: "bg-[#0f8f82] text-white",
  coral: "bg-[#ef5f67] text-white",
  violet: "bg-[#7c5cd6] text-white",
};

export default function ClientCard({ name, initials, projects, tone }) {
  return (
    <article className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-4 pb-5 pt-6 text-center transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        aria-hidden="true"
        className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${AVATAR[tone]}`}
      >
        {initials}
      </div>
      <h2 className="mt-3 text-[15px] font-bold text-tide-900">{name}</h2>
      <p className="mt-0.5 text-sm text-slate-500">
        {projects} {projects === 1 ? "project" : "projects"}
      </p>
    </article>
  );
}
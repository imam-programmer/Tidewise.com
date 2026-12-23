const DOT = {
  red: "bg-[#ef5f67]",
  amber: "bg-[#f5a623]",
  teal: "bg-[#0f8f82]",
};

export default function DueThisWeek({ items }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-bold text-tide-900">Due this week</h2>
      <ul className="mt-4 flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.title} className="flex items-center gap-3 text-sm text-slate-700">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[item.tone]}`} aria-hidden="true" />
            {item.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
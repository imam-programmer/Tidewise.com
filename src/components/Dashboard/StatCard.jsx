export default function StatCard({ label, value, note, trend }) {
  return (
    <div className="rounded-xl bg-teal-50 px-4 py-3.5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-[26px] font-bold leading-tight text-tide-900">{value}</p>
      <p className="mt-1.5 text-[13px] font-semibold text-teal-700">
        {trend === "up" && <span aria-label="up">▲ </span>}
        {trend === "down" && <span aria-label="down">▼ </span>}
        {note}
      </p>
    </div>
  );
}
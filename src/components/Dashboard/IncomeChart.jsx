function smoothPath(pts) {
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x},${p2.y}`;
  }
  return d;
}

export default function IncomeChart({ data }) {
  const W = 400;
  const H = 150;
  const padTop = 14;
  const min = Math.min(...data) - 1.5;
  const max = Math.max(...data);
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: padTop + (1 - (v - min) / (max - min)) * (H - padTop - 4),
  }));
  const line = smoothPath(pts);
  const area = `${line} L${W},${H} L0,${H} Z`;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-bold text-tide-900">Income, last 6 months</h2>
      <svg
        role="img"
        aria-label={`Income trend over six months, rising from $${data[0]}k to $${data[data.length - 1]}k`}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="mt-3 h-40 w-full"
      >
        <defs>
          <linearGradient id="income-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0f9e8f" stopOpacity=".35" />
            <stop offset="1" stopColor="#0f9e8f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#income-fill)" />
        <path
          d={line}
          fill="none"
          stroke="#0f8f82"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
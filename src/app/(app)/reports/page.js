import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { title: "Reports" };

// Bar heights are percentages of the chart area, estimated from the screenshot
const bars = [40, 59, 46, 75, 66, 96];

const clientTypes = [
  { name: "Startups", share: 55, color: "#0b8f8c" },
  { name: "Agencies", share: 25, color: "#f5a524" },
  { name: "Other", share: 20, color: "#f0655a" },
];

// Builds "color start% end%" stops for the donut
let total = 0;
const stops = clientTypes
  .map(({ color, share }) => `${color} ${total}% ${(total += share)}%`)
  .join(", ");

const card = "rounded-2xl border border-gray-200 p-4";

export default function ReportsPage() {
  return (
    <main className={`${inter.className} min-h-screen bg-[#dfe7e8] p-3 sm:p-8`}>
      <section className="mx-auto min-h-[30rem] rounded-3xl bg-white p-5 text-[#12292f] shadow-sm sm:p-6">
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="mt-1 text-[#6b7f84]">Income and where it comes from.</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-[7fr_5fr]">
          <article className={card}>
            <h2 className="font-bold">Monthly income</h2>
            <div
              role="img"
              aria-label="Bar chart of monthly income, trending upward"
              className="mt-4 flex h-36 items-end gap-2"
            >
              {bars.map((height, index) => (
                <div
                  key={index}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-t-lg rounded-b-sm ${
                    index % 2 === 0 ? "bg-[#0b8f8c]" : "bg-[#f5a524]"
                  }`}
                />
              ))}
            </div>
          </article>

          <article className={card}>
            <h2 className="font-bold">By client type</h2>
            <div
              role="img"
              aria-label={clientTypes.map((t) => `${t.name} ${t.share}%`).join(", ")}
              style={{ background: `conic-gradient(${stops})` }}
              className="mx-auto mt-4 grid size-24 place-items-center rounded-full"
            >
              <span className="grid size-16 place-items-center rounded-full bg-white font-bold">
                {clientTypes[0].share}%
              </span>
            </div>
            <p className="mt-3 text-center text-sm text-[#6b7f84]">
              Startups, agencies, other
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
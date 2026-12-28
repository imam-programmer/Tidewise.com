import Greeting from "@/components/Dashboard/Greeting";
import { DUE_THIS_WEEK, INCOME, STATS, USER_NAME } from "@/lib/data";
import PrivetNav from "@/components/privet_view/PrivetNav";
import Sidebar from "@/components/privet_view/Sidebar";
import StatCard from "@/components/Dashboard/StatCard";
import IncomeChart from "@/components/Dashboard/IncomeChart";
import DueThisWeek from "@/components/Dashboard/DueThisWeek";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* <Sidebar /> */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* <PrivetNav /> */}
        <main className="flex flex-col gap-5 p-6">
          <Greeting name={USER_NAME} />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-[3fr_2fr]">
            <IncomeChart data={INCOME} />
            <DueThisWeek items={DUE_THIS_WEEK} />
          </div>
        </main>
      </div>
    </div>
  );
}
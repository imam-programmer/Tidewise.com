import {
  FolderKanban,
  FileText,
  Clock,
  Users,
  BarChart3,
  Bell,
} from "lucide-react";
import features from "../mockData/PublicFeaturesData.json";


export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-deep sm:text-4xl">
            Everything you need to run your freelance business
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Simple tools that save you hours every week, so you can focus on the
            work itself.
          </p>
        </div>

        {/*this part for features Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-teal-brand hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft text-teal-brand transition group-hover:bg-teal-brand group-hover:text-white">
                {item.icon === "FolderKanban" && <FolderKanban size={24} />}
                {item.icon === "FileText" && <FileText size={24} />}
                {item.icon === "Clock" && <Clock size={24} />}
                {item.icon === "Users" && <Users size={24} />}
                {item.icon === "BarChart3" && <BarChart3 size={24} />}
                {item.icon === "Bell" && <Bell size={24} />}
              </div>
              <h3 className="mt-5 text-lg font-bold text-deep">{item.title}</h3>
              <p className="mt-2 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
        {/* ========================================================== */}
      </div>
    </section>
  );
}
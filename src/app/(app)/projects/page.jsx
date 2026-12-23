import DashboardShell from "@/components/Project/DashboardShell";
import ProjectBoard from "@/components/Project/ProjectBoard";

export const metadata = { title: "Projects · Tidewise" };

export default function ProjectsPage() {
  return (
    <DashboardShell>
      <div>
        <h1 className="text-[22px] font-bold tracking-tight text-tide-900">Projects</h1>
        <p className="mt-1 text-sm text-slate-500">Move cards between stages.</p>
      </div>
      <ProjectBoard />
    </DashboardShell>
  );
}
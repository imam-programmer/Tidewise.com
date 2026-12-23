import Sidebar from "../privet_view/Sidebar";
import PrivetNav from "../privet_view/PrivetNav";

export default function DashboardShell({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <PrivetNav buttonText="New project"/>
        <main className="flex flex-col gap-5 p-6">{children}</main>
      </div>
    </div>
  );
}
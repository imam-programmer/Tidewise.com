import ClientCard from "@/components/Clients/ClientCard";
import DashboardShell from "@/components/Project/DashboardShell";
import { CLIENTS } from "@/lib/clients";

export const metadata = { title: "Clients · Tidewise" };

export default function ClientsPage() {
  return (
    <DashboardShell>
      <div>
        <h1 className="text-[22px] font-bold tracking-tight text-tide-900">Clients</h1>
        <p className="mt-1 text-sm text-slate-500">The people and teams you work with.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {CLIENTS.map((c) => (
          <ClientCard key={c.id} {...c} />
        ))}
      </div>
    </DashboardShell>
  );
}
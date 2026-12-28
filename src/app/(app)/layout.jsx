import Sidebar from "@/components/privet_view/Sidebar";
import "../globals.css";
import DashboardShell from "@/components/Project/DashboardShell";

export const metadata = {
  title: "Tidewise",
  description: "Studio dashboard",
};

const layout = ({ children }) => {
  return (
    <div>
      <DashboardShell>
        {children}
      </DashboardShell>
    </div>

  )
}

export default layout
"use client"
import Sidebar from "../privet_view/Sidebar";
import PrivetNav from "../privet_view/PrivetNav";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardShell({ children }) {
    const [button, setbutton] = useState("")
const path=usePathname()
console.log(path)
useEffect(() => {
 setbutton(
  path === "/projects" ? "New project" :
  path === "/clients" ? "Add client" :
  path === "/reports" ? "Export" :
  path === "/invoices" ? "New invoice" :
  path === "/plans" ? "Compare" :
  path === "/profile" ? "Share" :
  path === "/dashboard" ? "New invoice" :
  "New invoice"
);
 


}, [])
console.log(button)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <PrivetNav buttonText={button}/>
        <main className="flex flex-col gap-5 p-6">{children}</main>
      </div>
    </div>
  );
}
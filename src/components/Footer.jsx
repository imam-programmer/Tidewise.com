"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import columns from "@/mockData/FooterLInkData.json"


export default function Footer() {
    const [date, setdate] = useState("")
    useEffect(() => {
    setdate(new Date().getFullYear())
    }, [])
    
  return (
    <footer className="bg-deep text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-white">
            <span className="h-6 w-6 rounded-lg bg-linear-to-br from-teal-brand to-amber-brand" />
            Tidewise
          </Link>
          <p className="mt-4 max-w-xs text-sm text-slate-400">
            Projects, time and invoices for freelancers, all in one calm
            workspace.
          </p>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-bold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-5 text-sm text-slate-400">
          <p>© {date} Tidewise. All rights reserved.</p>
          <p>Designed and built by Md. Imam</p>
        </div>
      </div>
    </footer>
  );
}
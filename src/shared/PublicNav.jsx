"use client";

import Link from "next/link";
import { useState } from "react";
import PublicNavLink from "@/mockData/PublicNavLink.json"


export default function PublicNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full  px-0 pt-1.5">
      <nav
        aria-label="Main"
        className="mx-auto w-full max-w-350 rounded-t-2xl border-b border-slate-200/80 bg-white"
      >
        <div className="flex h-13 items-center justify-between px-5 md:px-6">
          {/* Left: logo + links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
            >
              <span
                aria-hidden="true"
                className="h-7.5 w-7.5 rounded-lg bg-linear-to-br from-emerald-600 via-lime-600 to-amber-500"
              />
              <span className="text-[17px] font-bold tracking-tight text-slate-900">
                Tidewise
              </span>
            </Link>

            <ul className="hidden items-center gap-6 md:flex">
              {PublicNavLink.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded text-[15px] font-medium text-[#5b7573] transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: auth actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/sign-in"
              className="hidden rounded text-[15px] font-medium text-[#4a6361] transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-[#0f9488] px-4 py-2 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0c7f75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Get started free
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-600 md:hidden cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="border-t border-slate-100 px-5 pb-4 pt-2 md:hidden">
            <ul className="flex flex-col">
              {[...PublicNavLink, { href: "/sign-in", label: "Sign in" }].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2 py-2.5 text-[15px] font-medium text-[#4a6361] hover:bg-slate-50 hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
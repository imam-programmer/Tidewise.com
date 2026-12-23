// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const NAV_ITEMS = [
//   { label: "Overview", href: "/" },
//   { label: "Projects", href: "/projects" },
//   { label: "Clients", href: "/clients" },
//   { label: "Invoices", href: "/invoices" },
//   { label: "Reports", href: "/reports" },
//   { label: "Plans", href: "/plans" },
//   { label: "Profile", href: "/profile" },
// ];

// function Logo() {
//   return (
//     <svg
//       width="32"
//       height="32"
//       viewBox="0 0 32 32"
//       fill="none"
//       aria-hidden="true"
//       className="shrink-0"
//     >
//       <defs>
//         <linearGradient id="tw-logo" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse">
//           <stop stopColor="#d9e24a" />
//           <stop offset="1" stopColor="#2fa56a" />
//         </linearGradient>
//       </defs>
//       <rect width="32" height="32" rx="9" fill="url(#tw-logo)" />
//       <path
//         d="M0 20c5-4 9-4 16 0s11 4 16 0v12H0z"
//         fill="#0f2d2d"
//         fillOpacity=".35"
//       />
//     </svg>
//   );
// }

// export default function Sidebar() {
//   const pathname = usePathname();

//   return (
//     <aside className="flex h-screen lg:w-64 shrink-0 flex-col bg-tide-900 p-4 text-tide-100">
//       <div className="flex items-center gap-3 px-2 pt-2">
//         <Logo />
//         <span className="text-xl font-bold tracking-tight text-white">Tidewise</span>
//       </div>

//       <nav aria-label="Main" className="mt-6 flex-1">
//         <ul className="flex flex-col gap-1.5">
//           {NAV_ITEMS.map(({ label, href }) => {
//             const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
//             return (
//               <li key={href}>
//                 <Link
//                   href={href}
//                   aria-current={active ? "page" : undefined}
//                   className={[
//                     "block rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors",
//                     "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
//                     active
//                       ? "bg-tide-accent text-white"
//                       : "text-tide-200 hover:bg-white/5 hover:text-white",
//                   ].join(" ")}
//                 >
//                   {label}
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>

//       <div className="rounded-xl bg-tide-800 px-4 py-3.5">
//         <p className="text-sm font-semibold text-white">Studio plan</p>
//         <p className="mt-0.5 text-sm text-tide-300">Renews Jan 4</p>
//       </div>
//     </aside>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "/clients" },
  { label: "Invoices", href: "/invoices" },
  { label: "Reports", href: "/reports" },
  { label: "Plans", href: "/plans" },
  { label: "Profile", href: "/profile" },
];

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id="tw-logo" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d9e24a" />
          <stop offset="1" stopColor="#2fa56a" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#tw-logo)" />
      <path d="M0 20c5-4 9-4 16 0s11 4 16 0v12H0z" fill="#0f2d2d" fillOpacity=".35" />
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col bg-tide-900 p-4 text-tide-100 lg:flex">
      <div className="flex items-center gap-3 px-2 pt-2">
        <Logo />
        <span className="text-xl font-bold tracking-tight text-white">Tidewise</span>
      </div>

      <nav aria-label="Main" className="mt-6 flex-1">
        <ul className="flex flex-col gap-1.5">
          {NAV_ITEMS.map(({ label, href }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "block rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                    active
                      ? "bg-tide-accent text-white"
                      : "text-tide-200 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="rounded-xl bg-tide-800 px-4 py-3.5">
        <p className="text-sm font-semibold text-white">Studio plan</p>
        <p className="mt-0.5 text-sm text-tide-300">Renews Jan 4</p>
      </div>
    </aside>
  );
}
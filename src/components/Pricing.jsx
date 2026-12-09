"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import plans from "@/mockData/PublicPricingData.json"

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="scroll-mt-20 bg-soft/60 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-deep sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start free. Upgrade when you need more. Cancel any time.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                !yearly ? "bg-teal-brand text-white" : "text-slate-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                yearly ? "bg-teal-brand text-white" : "text-slate-600"
              }`}
            >
              Yearly
              <span className="ml-2 rounded-full bg-amber-brand px-2 py-0.5 text-xs text-deep">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/*this part for pricing Cards */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl bg-white p-8 ${
                p.popular
                  ? "border-2 border-teal-brand shadow-xl lg:-translate-y-3"
                  : "border border-slate-200"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-brand px-3 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              )}

              <h3 className="text-xl font-bold text-deep">{p.name}</h3>
              <p className="mt-1 text-slate-500">{p.desc}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-deep">
                  ${yearly ? p.yearly : p.monthly}
                </span>
                <span className="text-slate-500">/ month</span>
              </p>
              <p className="mt-1 h-5 text-sm text-slate-500">
                {yearly && p.yearly > 0 && `Billed $${p.yearly * 12} yearly`}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-700">
                    <Check size={18} className="shrink-0 text-teal-brand" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={p.href}
                className={`mt-8 rounded-xl px-5 py-3 text-center font-semibold transition ${
                  p.popular
                    ? "bg-teal-brand text-white hover:brightness-110"
                    : "border border-slate-300 text-deep hover:bg-slate-50"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
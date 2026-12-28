import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { title: "Choose your plan" };

const plans = [
  { name: "Starter", price: "$0", features: ["3 projects", "Basic invoices"], cta: "Start free" },
  {
    name: "Studio",
    price: "$12",
    features: ["Unlimited projects", "Payment reminders"],
    cta: "Choose Studio",
    popular: true,
  },
  { name: "Agency", price: "$29", features: ["Team seats", "Client portal"], cta: "Talk to us" },
];

export default function PricingPage() {
  return (
    <main className={`${inter.className} min-h-screen bg-[#dfe7e8] p-3 sm:p-8`}>
      <section className="mx-auto min-h-120 rounded-3xl bg-white p-5 text-[#12292f] shadow-sm sm:p-6">
        <h1 className="text-2xl font-bold">Choose your plan</h1>
        <p className="mt-1 text-[#6b7f84]">Switch or cancel any time.</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl p-4 ${
                plan.popular
                  ? "border-2 border-[#0b8f8c] bg-[#e6f4f3]"
                  : "border border-gray-200"
              }`}
            >
              {plan.popular && <p className="mb-1 font-bold text-[#0b8f8c]">Most popular</p>}
              <h2 className="text-[#6b7f84]">{plan.name}</h2>
              <p className="my-2 text-3xl font-bold">{plan.price}</p>
              <ul className="mb-4 space-y-1 text-[15px] text-[#6b7f84]">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`w-full rounded-xl border py-2.5 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b8f8c] ${
                  plan.popular
                    ? "border-[#0b8f8c] bg-[#0b8f8c] text-white hover:bg-[#097a78]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
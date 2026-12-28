import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { title: "My profile" };

const fields = [
  { name: "fullName", label: "Full name", placeholder: "Full name: Md. Imam" },
  { name: "businessName", label: "Business name", placeholder: "Business name" },
  { name: "currency", label: "Currency", placeholder: "Currency: USD" },
  { name: "paymentTerms", label: "Payment terms", placeholder: "Payment terms: Net 14" },
];

export default function ProfilePage() {
  return (
    <main className={`${inter.className} min-h-screen bg-[#dfe7e8] p-3 sm:p-8`}>
      <section className="mx-auto min-h-[30rem]  rounded-3xl bg-white p-5 text-[#12292f] shadow-sm sm:p-6">
        <h1 className="text-2xl font-bold">My profile</h1>
        <p className="mt-1 text-[#6b7f84]">Details shown on your invoices.</p>

        <div className="mt-4 flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#0c2b30] to-[#0b8f8c] p-5 text-white">
          <div
            aria-hidden="true"
            className="grid size-[4.5rem] shrink-0 place-items-center rounded-full border-4 border-white bg-[#f5a524] text-xl font-bold text-[#12292f]"
          >
            MI
          </div>
          <div>
            <h2 className="text-xl font-bold">Md. Imam</h2>
            <p className="text-white/85">Frontend Developer, Dhaka</p>
          </div>
        </div>

        <form className="mt-4">
          <div className="grid gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-y-6">
            {fields.map((field) => (
              <input
                key={field.name}
                type="text"
                name={field.name}
                aria-label={field.label}
                placeholder={field.placeholder}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 placeholder:text-[#6b7f84] focus:border-[#0b8f8c] focus:outline-none focus:ring-2 focus:ring-[#0b8f8c]/30"
              />
            ))}
          </div>
          <button
            type="button"
            className="mt-4 rounded-xl bg-[#0b8f8c] px-4 py-2.5 font-semibold text-white hover:bg-[#097a78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b8f8c]"
          >
            Save changes
          </button>
        </form>
      </section>
    </main>
  );
}
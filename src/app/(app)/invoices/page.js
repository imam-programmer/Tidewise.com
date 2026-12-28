import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { title: "Invoices" };

const invoices = [
  { id: 1042, client: "Lumen Co.", amount: 1250, due: "Dec 14", status: "Due" },
  { id: 1041, client: "Northwind", amount: 2800, due: "Dec 02", status: "Paid" },
  { id: 1040, client: "Kite Studio", amount: 640, due: "Nov 28", status: "Late" },
  { id: 1039, client: "Bloom Labs", amount: 1900, due: "Nov 20", status: "Paid" },
  { id: 1038, client: "Orbit Pay", amount: 3100, due: "Nov 12", status: "Paid" },
];

const badge = {
  Paid: "bg-[#dcf5ec] text-[#0f7a5a]",
  Due: "bg-[#fdf0d5] text-[#a16207]",
  Late: "bg-[#fde8e4] text-[#c2410c]",
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const columns = ["No.", "Client", "Amount", "Due", "Status"];

export default function InvoicesPage() {
  return (
    <main className={`${inter.className} min-h-screen bg-[#dfe7e8] p-3 sm:p-8`}>
      <section className="mx-auto min-h-120  rounded-3xl bg-white p-5 text-[#12292f] shadow-sm sm:p-7">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <p className="mt-1 text-[#6b7f84]">Track what is paid and what is due.</p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead>
              <tr className="border-b border-gray-200 text-[#6b7f84]">
                {columns.map((column) => (
                  <th key={column} scope="col" className="px-2 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-200">
                  <td className="px-2 py-3.5">#{invoice.id}</td>
                  <td className="px-2 py-3.5">{invoice.client}</td>
                  <td className="px-2 py-3.5">{money.format(invoice.amount)}</td>
                  <td className="px-2 py-3.5">{invoice.due}</td>
                  <td className="px-2 py-3.5">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${badge[invoice.status]}`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
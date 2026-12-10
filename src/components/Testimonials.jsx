import { Star } from "lucide-react";
import reviews from "@/mockData/ReviewData.json";


export default function Testimonials() {
  return (
    <section id="customers" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-deep sm:text-4xl">
            Loved by freelancers everywhere
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Join thousands of people who get paid faster and stress less.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >

              {/*this is for Stars icons*/}
              <div className="flex gap-1 text-amber-brand" aria-label="5 out of 5 stars">
                { Array.from({ length: 5 }, (i, k) => (
                  <Star key={k} size={18} fill="currentColor" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-slate-700">
                “{r.text}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-bold ${r.color}`}
                >
                  {r.initials}
                </div>
                <div>
                  <p className="font-bold text-deep">{r.name}</p>
                  <p className="text-sm text-slate-500">{r.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
// components/CTA.jsx
import Link from "next/link";

export default function CTA() {
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-teal-brand to-deep px-8 py-16 text-center text-white sm:px-16">
        {/* Decorative circles */}
        <span className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-amber-brand opacity-90" />
        <span className="pointer-events-none absolute bottom-10 right-14 h-24 w-24 rounded-full border-[14px] border-white/25" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to get paid faster?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Join thousands of freelancers running their work from one calm
            place. No credit card needed.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/signup"
              className="rounded-xl bg-amber-brand px-7 py-3 font-semibold text-deep transition hover:brightness-95"
            >
              Start free
            </Link>
            <a
              href="mailto:hello@tidewise.app"
              className="rounded-xl border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
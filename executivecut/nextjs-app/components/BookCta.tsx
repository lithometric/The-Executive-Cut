import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";

export default function BookCta() {
  return (
    <section className="slats relative overflow-hidden border-t border-line bg-coal">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 hairline" />
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            The chair is waiting
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Look sharp for whatever
            <br />
            comes <span className="gold-text italic">next</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-bone">
            Booking online takes under a minute and guarantees your time — no
            waiting room, no rush, just a precise cut in a private suite.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_32px_rgba(200,161,95,0.4)]"
            >
              Book Your Appointment
            </a>
            <a
              href={site.phoneHref}
              className="rounded-full border border-line px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Call {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

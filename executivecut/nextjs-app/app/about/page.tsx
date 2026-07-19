import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import BookCta from "@/components/BookCta";
import { site, reviews } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Meet Jesus, Your Barber",
  description:
    "Meet Jesus, master barber and owner of The Executive Cut in Union, NJ. A private, one-on-one barbering experience rated 5.0 stars across 141 Google reviews.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Private, not pretentious",
    text: "A one-chair suite means your appointment is actually yours. No audience, no rush — just a good conversation and a great cut.",
  },
  {
    title: "Patience is the technique",
    text: "The reviews say it best: patient with kids, meticulous with fades, consistent every single visit. Detail work isn't an add-on here.",
  },
  {
    title: "Your time, respected",
    text: "Appointments run on schedule because they're booked, not queued. In and out looking sharp, back to your day.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-20 pt-40">
        <div className="slats absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
            About
          </p>
          <h1 className="animate-rise delay-100 mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.08] sm:text-6xl">
            The barber behind the{" "}
            <span className="gold-text italic">blade</span>.
          </h1>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl items-start gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div className="img-frame relative aspect-square overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/jesus-portrait.jpg"
                alt="Jesus, master barber and owner of The Executive Cut"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-semibold leading-tight">
                Jesus — <span className="gold-text">Master Barber</span> &amp;
                Owner
              </h2>
              <p className="mt-6 text-base leading-relaxed text-bone">
                Walk up to Suite 203 inside Phenix Salon Suites and you&rsquo;ll
                find a space Jesus built with intention: black slatted walls,
                a backlit mirror, a proper leather chair, and the calm of a
                room designed for one client at a time.
              </p>
              <p className="mt-4 text-base leading-relaxed text-bone">
                That setup isn&rsquo;t an accident — it&rsquo;s the whole
                philosophy. The Executive Cut exists because a haircut done
                right takes focus, and focus doesn&rsquo;t happen in a crowded
                shop. Every client gets the same treatment: full attention,
                honest advice, and a cut that holds up in every mirror you
                pass this week.
              </p>
              <p className="mt-4 text-base leading-relaxed text-bone">
                {site.rating.count} Google reviews and a straight 5.0 rating
                later, the approach speaks for itself.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_28px_rgba(200,161,95,0.35)]"
                >
                  Book With Jesus
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  @cj_the_barber_artist
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              The Standard
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              What <span className="gold-text italic">executive</span> means
              here.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={i * 110}
                className="rounded-2xl border border-line bg-smoke/60 p-8"
              >
                <div className="hairline w-16" />
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 rounded-2xl border border-line bg-ink p-10 text-center">
            <p aria-hidden className="text-sm tracking-[0.3em] text-gold">
              ★★★★★
            </p>
            <blockquote className="mx-auto mt-5 max-w-2xl font-display text-2xl leading-snug text-ivory sm:text-3xl">
              &ldquo;{reviews[0].quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-bone">
              {reviews[0].source} · one of {site.rating.count}
            </p>
          </Reveal>
        </div>
      </section>

      <BookCta />
    </>
  );
}

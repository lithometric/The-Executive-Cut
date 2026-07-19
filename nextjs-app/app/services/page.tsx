import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import BookCta from "@/components/BookCta";
import ServiceIcon from "@/components/ServiceIcon";
import { site, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Haircuts, Fades, Beard Trims & Kids' Cuts",
  description:
    "Precision haircuts, skin fades, tapers, beard trims, line-ups, and kids' cuts at The Executive Cut in Union, NJ. Book online in under a minute — live pricing on our Square booking page.",
  alternates: { canonical: "/services" },
};

const steps = [
  {
    title: "Book online",
    text: "Pick your service and time on our Square booking page. It takes under a minute and locks in your spot — no waiting room roulette.",
  },
  {
    title: "Settle into the suite",
    text: "Your appointment is one-on-one in a private suite. Show up, sit down, and tell Jesus what you're going for — or let him call it.",
  },
  {
    title: "Walk out sharp",
    text: "Every cut gets finished with detail work and a mirror check. If it's not right, it doesn't leave the chair.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-20 pt-40">
        <div className="slats absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
            Services
          </p>
          <h1 className="animate-rise delay-100 mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.08] sm:text-6xl">
            One craft, done{" "}
            <span className="gold-text italic">exceptionally</span> well.
          </h1>
          <p className="animate-rise delay-200 mt-6 max-w-2xl text-base leading-relaxed text-bone sm:text-lg">
            No assembly-line haircuts here. Every appointment gets the full
            attention of a barber whose reviews say the same thing over and
            over: consistent, patient, perfect.
          </p>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={(i % 2) * 100}
                className="group flex gap-6 rounded-2xl border border-line bg-coal p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="shrink-0 text-gold transition-transform duration-500 group-hover:scale-110">
                  <ServiceIcon name={service.icon} className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    {service.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-bone">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 rounded-2xl border border-gold/25 bg-smoke/50 p-8 text-center">
            <p className="font-display text-2xl font-semibold">
              Pricing &amp; add-ons
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-bone">
              Current prices, durations, and open time slots live on the Square
              booking page — always up to date, no surprises at the register.
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_28px_rgba(200,161,95,0.35)]"
            >
              See Prices &amp; Book
            </a>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                How it works
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Three steps to a{" "}
                <span className="gold-text italic">better</span> cut.
              </h2>
            </Reveal>
            <div className="mt-10 space-y-8">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 110} className="flex gap-6">
                  <span className="font-display text-4xl font-semibold text-gold/60">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-bone">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={150} className="lg:col-span-2">
            <div className="img-frame relative aspect-[3/4] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/suite-window.jpg"
                alt="A haircut in progress at The Executive Cut, seen through the suite's glass door"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <BookCta />
    </>
  );
}

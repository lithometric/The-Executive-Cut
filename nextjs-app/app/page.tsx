import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import BookCta from "@/components/BookCta";
import ServiceIcon from "@/components/ServiceIcon";
import { site, services, reviews } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-svh items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/suite-window.jpg"
            alt="Jesus cutting a client's hair inside The Executive Cut private suite"
            fill
            priority
            sizes="100vw"
            className="animate-scale-in object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
          <div className="slats absolute inset-0" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-36 sm:px-8">
          <div className="max-w-2xl">
            <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
              Private-Suite Barbershop · Union, NJ
            </p>
            <h1 className="animate-rise delay-100 mt-5 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Every detail,
              <br />
              <span className="gold-text italic">executive</span> level.
            </h1>
            <p className="animate-rise delay-200 mt-6 max-w-xl text-base leading-relaxed text-bone sm:text-lg">
              One chair. One client. Zero rush. Precision haircuts, beard work,
              and kids&rsquo; cuts in a private suite — by appointment, so your
              time is never wasted.
            </p>
            <div className="animate-rise delay-300 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_32px_rgba(200,161,95,0.4)]"
              >
                Book Your Cut
              </a>
              <Link
                href="/services"
                className="rounded-full border border-ivory/25 px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                View Services
              </Link>
            </div>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-rise delay-400 mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-coal/70 px-5 py-3 backdrop-blur-sm transition-colors hover:border-gold/50"
            >
              <span aria-hidden className="text-sm tracking-widest text-gold">
                ★★★★★
              </span>
              <span className="text-sm text-ivory">
                {site.rating.value} rating
              </span>
              <span className="text-sm text-bone">
                · {site.rating.count} Google reviews
              </span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-fade delay-500 md:block">
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <section
        aria-hidden
        className="overflow-hidden border-y border-line bg-coal py-5"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              {[
                "Precision Cuts",
                "Skin Fades",
                "Beard Sculpting",
                "Line-Ups",
                "Kids' Cuts",
                "Private Suite",
                "By Appointment",
              ].map((item) => (
                <span key={item} className="flex items-center gap-10">
                  <span className="text-sm font-medium uppercase tracking-[0.24em] text-bone">
                    {item}
                  </span>
                  <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- ABOUT PREVIEW ---------- */}
      <section className="relative bg-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal>
            <div className="img-frame relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/suite-chair.jpg"
                alt="Jesus, master barber at The Executive Cut, seated in his barber chair"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-6">
                <p className="font-display text-2xl font-semibold">Jesus</p>
                <p className="text-sm text-bone">Master Barber &amp; Owner</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                The Experience
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                A barbershop built
                <br />
                around <span className="gold-text italic">you</span>.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-base leading-relaxed text-bone">
                The Executive Cut is a private suite inside Phenix Salon Suites
                — a classic barbershop vibe with a clean, modern design. No
                crowded waiting room, no barbers shouting over each other. Just
                you, the chair, and a barber who treats every cut like it
                matters. Because it does.
              </p>
              <p className="mt-4 text-base leading-relaxed text-bone">
                Conversations flow easy, kids feel at home, and every client
                walks out with the same thing: a sharp, consistent cut done
                with patience and detail.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-8">
                <div>
                  <p className="font-display text-3xl font-semibold gold-text">
                    {site.rating.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-bone">
                    Google rating
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold gold-text">
                    {site.rating.count}+
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-bone">
                    5-star reviews
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold gold-text">
                    #1
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-bone">
                    Barbershop in Union
                    <span className="normal-case tracking-normal"> *</span>
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-bone/60">
                * Ranked #1 barbershop in Union on Atly
              </p>
              <Link
                href="/about"
                className="mt-8 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light"
              >
                Meet your barber →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="slats border-t border-line bg-coal">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Services
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Crafted cuts, <span className="gold-text italic">zero</span>{" "}
              shortcuts.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={i * 90}
                className="group rounded-2xl border border-line bg-smoke/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
              >
                <div className="text-gold transition-transform duration-500 group-hover:scale-110">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone">
                  {service.description}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <p className="text-sm text-bone">
              Live pricing and availability on the booking page.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_28px_rgba(200,161,95,0.35)]"
              >
                Check Availability
              </a>
              <Link
                href="/services"
                className="text-sm font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light"
              >
                Full service details →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="border-t border-line bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Word on the Street
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {site.rating.count} reviews.{" "}
              <span className="gold-text italic">Five</span> stars.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {reviews.map((review, i) => (
              <Reveal
                key={review.quote}
                delay={i * 110}
                className="flex flex-col justify-between rounded-2xl border border-line bg-coal p-8"
              >
                <div>
                  <p aria-hidden className="text-sm tracking-[0.3em] text-gold">
                    ★★★★★
                  </p>
                  <blockquote className="mt-5 font-display text-xl leading-snug text-ivory">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-bone">
                  {review.source}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light"
            >
              Read all {site.rating.count} reviews on Google →
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------- LOCATION STRIP ---------- */}
      <section className="border-t border-line bg-coal">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <div>
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                Find the Suite
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Suite 203. <span className="gold-text italic">Easy</span> to
                find, hard to leave.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <address className="mt-6 space-y-1 text-base not-italic leading-relaxed text-bone">
                <p className="text-ivory">{site.address.street}</p>
                <p>{site.address.note}</p>
                <p>
                  {site.address.city}, {site.address.state} {site.address.zip}
                </p>
              </address>
              <div className="mt-8 max-w-sm divide-y divide-line border-y border-line">
                {site.hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <span className="text-bone">{row.day}</span>
                    <span
                      className={
                        row.hours === "Closed" ? "text-bone/50" : "text-ivory"
                      }
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  Get Directions
                </a>
                <a
                  href={site.phoneHref}
                  className="rounded-full border border-line px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  {site.phone}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="img-frame relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/building.jpg"
                alt="Phenix Salon Suites building at 1235 W Chestnut St, Union, NJ — home of The Executive Cut"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6">
                <p className="text-sm text-ivory">
                  Look for the Phenix Salon Suites entrance — Suite 203 is
                  upstairs.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BookCta />
    </>
  );
}

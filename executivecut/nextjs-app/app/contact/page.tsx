import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Hours — Union, NJ Barbershop",
  description:
    "Visit The Executive Cut at 1235 W Chestnut St, Suite 203 (inside Phenix Salon Suites), Union, NJ 07083. Call (908) 764-5216 or book online. Open Tuesday–Saturday.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-20 pt-40">
        <div className="slats absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
            Contact &amp; Hours
          </p>
          <h1 className="animate-rise delay-100 mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.08] sm:text-6xl">
            Come see the <span className="gold-text italic">suite</span>.
          </h1>
          <p className="animate-rise delay-200 mt-6 max-w-2xl text-base leading-relaxed text-bone sm:text-lg">
            Suite 203, inside Phenix Salon Suites — the building shared with
            Bob&rsquo;s Discount Furniture on West Chestnut. Booking online is
            the fastest way in the chair.
          </p>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div className="space-y-8">
            <Reveal className="rounded-2xl border border-line bg-coal p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Address
              </p>
              <address className="mt-4 space-y-1 text-base not-italic leading-relaxed">
                <p className="text-ivory">{site.address.street}</p>
                <p className="text-bone">{site.address.note}</p>
                <p className="text-bone">
                  {site.address.city}, {site.address.state} {site.address.zip}
                </p>
              </address>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-light"
              >
                Open in Google Maps →
              </a>
            </Reveal>

            <Reveal delay={100} className="rounded-2xl border border-line bg-coal p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Hours
              </p>
              <div className="mt-4 divide-y divide-line">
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
            </Reveal>

            <Reveal delay={200} className="rounded-2xl border border-line bg-coal p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Reach Out
              </p>
              <div className="mt-4 space-y-3 text-base">
                <p>
                  <a
                    href={site.phoneHref}
                    className="text-ivory transition-colors hover:text-gold"
                  >
                    {site.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ivory transition-colors hover:text-gold"
                  >
                    Instagram — @cj_the_barber_artist
                  </a>
                </p>
              </div>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:bg-gold-light hover:shadow-[0_0_28px_rgba(200,161,95,0.35)]"
              >
                Book Online
              </a>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-line">
              <iframe
                src={site.mapsEmbedUrl}
                title="Map to The Executive Cut, 1235 W Chestnut St Ste 203, Union, NJ"
                className="h-full w-full grayscale-[0.3] invert-[0.92] hue-rotate-180 contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

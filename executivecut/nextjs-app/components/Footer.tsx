import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-3xl font-semibold">
              The Executive <span className="gold-text">Cut</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone">
              A private-suite barbershop in Union, NJ. One chair, one client,
              zero rush — precision grooming by appointment.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-bone">
              <span aria-hidden className="text-gold">
                ★★★★★
              </span>
              <span>
                {site.rating.value} · {site.rating.count} Google reviews
              </span>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Visit
            </p>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-bone">
              <p>{site.address.street}</p>
              <p>{site.address.note}</p>
              <p>
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
              <p className="pt-2">
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-ivory"
                >
                  {site.phone}
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm text-bone">
              <li>
                <Link href="/services" className="transition-colors hover:text-ivory">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-ivory">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-ivory">
                  Contact &amp; Hours
                </Link>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold transition-colors hover:text-gold-light"
                >
                  Book an appointment →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-bone/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} The Executive Cut · Union, New Jersey
          </p>
          <p>Appointments via Square · Walk-ins by availability</p>
        </div>
      </div>
    </footer>
  );
}

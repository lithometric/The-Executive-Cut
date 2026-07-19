import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Executive Cut | Private-Suite Barbershop in Union, NJ",
    template: "%s | The Executive Cut · Union, NJ",
  },
  description: site.description,
  keywords: [
    "barbershop Union NJ",
    "barber Union New Jersey",
    "private suite barber",
    "haircut Union NJ",
    "skin fade Union NJ",
    "beard trim Union NJ",
    "kids haircut Union NJ",
    "The Executive Cut",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "The Executive Cut | Private-Suite Barbershop in Union, NJ",
    description: site.description,
    images: [
      {
        url: "/images/suite-chair.jpg",
        width: 1600,
        height: 1200,
        alt: "The Executive Cut private barber suite in Union, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Executive Cut | Private-Suite Barbershop in Union, NJ",
    description: site.description,
    images: ["/images/suite-chair.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "@id": `${site.url}/#barbershop`,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+19087645216",
  image: [`${site.url}/images/suite-chair.jpg`, `${site.url}/images/suite-window.jpg`],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1235 W Chestnut St Ste 203",
    addressLocality: "Union",
    addressRegion: "NJ",
    postalCode: "07083",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "10:30",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:30",
      closes: "17:00",
    },
  ],
  sameAs: [site.instagram, site.mapsUrl],
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: site.bookingUrl,
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "Reservation", name: "Barber appointment" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

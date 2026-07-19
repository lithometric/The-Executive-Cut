export const site = {
  name: "The Executive Cut",
  tagline: "Precision grooming in a private suite",
  description:
    "The Executive Cut is a private-suite barbershop in Union, NJ. Precision haircuts, beard work, and kids' cuts by appointment — rated 5.0 stars across 141 Google reviews.",
  url: "https://the-executive-cut.vercel.app",
  phone: "(908) 764-5216",
  phoneHref: "tel:+19087645216",
  bookingUrl:
    "https://book.squareup.com/appointments/x2nv6brtbry0gx/location/LSZGYK87SXCM6",
  instagram: "https://www.instagram.com/cj_the_barber_artist/",
  address: {
    street: "1235 W Chestnut St, Suite 203",
    note: "Inside Phenix Salon Suites",
    city: "Union",
    state: "NJ",
    zip: "07083",
    full: "1235 W Chestnut St Ste 203, Union, NJ 07083",
  },
  geo: { lat: 40.6920234, lng: -74.2892339 },
  mapsUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJ3ZaKD8-tw4kRtQudjoLSCZI",
  mapsEmbedUrl:
    "https://maps.google.com/maps?cid=10523173462508112821&output=embed&hl=en",
  rating: { value: "5.0", count: 141 },
  hours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "10:30 AM – 6:00 PM" },
    { day: "Wednesday", hours: "10:30 AM – 6:00 PM" },
    { day: "Thursday", hours: "10:30 AM – 6:00 PM" },
    { day: "Friday", hours: "9:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "9:30 AM – 5:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
} as const;

export const reviews = [
  {
    quote: "Jesus is a skilled barber who always does a perfect job.",
    source: "Google review",
  },
  {
    quote: "Jesus is so patient and kind with my son's hair.",
    source: "Google review",
  },
  {
    quote: "You can rely on Jesus for consistently perfect haircuts.",
    source: "Google review",
  },
] as const;

export const services = [
  {
    title: "Signature Haircut",
    description:
      "A precision cut tailored to your features, lifestyle, and hair type — classic looks to modern styles, finished with sharp detail work.",
    icon: "scissors",
  },
  {
    title: "Skin Fades & Tapers",
    description:
      "Seamless fades and clean tapers, blended with patience and a detailed eye. The kind of consistency you can book on repeat.",
    icon: "fade",
  },
  {
    title: "Beard Trims & Line-Ups",
    description:
      "Sculpted beard work and razor-sharp line-ups that frame your face and keep you crisp between visits.",
    icon: "razor",
  },
  {
    title: "Kids' Cuts",
    description:
      "Patient, kind, and kid-friendly. A calm private suite where younger clients actually enjoy the chair.",
    icon: "star",
  },
] as const;

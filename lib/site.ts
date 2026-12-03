/*
 * Every business detail in one place.
 * Real: name, phone (also WhatsApp), address, hours (lib/hours.ts).
 * STILL PLACEHOLDER: url, email, legalName, socials. Replace before launch.
 */
export const site = {
  name: "Cuptor cu Lemne",
  legalName: "Cuptor cu Lemne",
  trade: "Brutărie · Covrigi · Pizza · Patiserie",
  motto: "Copt pe vatră, la foc de lemne.",
  url: "https://cuptorculemne.ro",
  phoneDisplay: "0730 021 215",
  phoneE164: "+40730021215",
  whatsapp: "40730021215",
  email: "comenzi@cuptorculemne.ro",
  address: {
    street: "Strada Pașcani 2",
    city: "Voluntari",
    county: "Ilfov",
    postalCode: "077190",
  },
  mapsQuery: "Cuptor cu Lemne, Strada Pașcani 2, 077190 Voluntari",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Cuptor cu Lemne, Strada Pașcani 2, 077190 Voluntari"),
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
} as const;

export const telHref = `tel:${site.phoneE164}`;
export const whatsappHref = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/produse", label: "Vitrina", blurb: "pâine, covrigi, pizza, dulciuri" },
  { href: "/din-cuptor", label: "Din cuptor", blurb: "ce iese cald azi" },
  { href: "/torturi", label: "Torturi", blurb: "compune-ți tortul" },
  { href: "/evenimente", label: "Evenimente", blurb: "platouri & corporate" },
  { href: "/poveste", label: "Cuptorul", blurb: "vatră și foc de lemne" },
  { href: "/vizita", label: "Vizită", blurb: "Voluntari, 06–21" },
] as const;

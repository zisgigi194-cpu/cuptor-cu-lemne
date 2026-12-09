/*
 * Every business detail in one place.
 * Real: name, phone (also WhatsApp), address, hours (lib/hours.ts).
 * STILL PLACEHOLDER: url, email, legalName, socials. Replace before launch.
 */
export const site = {
  name: "Cuptor cu Lemne",
  legalName: "Cuptor cu Lemne",
  trade: "Brutărie · Covrigi · Patiserie · Baclava",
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
  { href: "/produse", label: "Produse", blurb: "toată vitrina, pe categorii" },
  { href: "/#cum-comanzi", label: "Cum comanzi", blurb: "pe WhatsApp, gata la ridicare" },
  { href: "/#atelier", label: "Atelierul", blurb: "cuptorul și vitrina" },
  { href: "/vizita", label: "Vizită", blurb: "Strada Pașcani 2, Voluntari" },
] as const;

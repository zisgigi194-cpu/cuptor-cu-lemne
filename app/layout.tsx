import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BasketFab } from "@/components/cart/basket-button";
import { BasketDrawer, CartHydrator } from "@/components/cart/basket-drawer";
import { Header } from "@/components/header";
import { HolidayGreeting } from "@/components/holiday-greeting";
import { SmoothScroll } from "@/components/smooth-scroll";
import { HOURS } from "@/lib/hours";
import { site } from "@/lib/site";

/*
 * Three voices (docs/brand.md):
 *   Fraunces  soft optical serif: headings, and at weight 800 caps the
 *             chunky signboard letters of the wordmark
 *   Caveat    chalkboard handwriting, only for short accents (has ă ș ț ı ö)
 *   Jost      geometric sans, body and caps labels
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Brutărie și patiserie în ${site.address.city}, Strada Pașcani 2`,
    template: `%s · ${site.name}`,
  },
  description:
    "Pâine cu maia, ciabatta, lipii turcești, covrigi, patiserie, baclava și prăjituri. Comandați pe WhatsApp și găsiți comanda gata pregătită în magazin. Strada Pașcani 2, Voluntari. Deschis zilnic de la 06:00.",
  keywords: ["Cuptor cu Lemne", "brutărie Voluntari", "pâine cu maia", "ciabatta", "lipie turcească", "simit", "pide", "baclava", "kadaif", "patiserie turcească", "prăjituri Voluntari", site.address.city],
  openGraph: { type: "website", locale: "ro_RO", siteName: site.name },
  /* Google Search Console ownership check. */
  verification: { google: "PB1xW3qqAqtxotBy30bpMrA-m_Q2530POVG3qJjpM0w" },
};

export const viewport: Viewport = {
  themeColor: "#1d1814",
  width: "device-width",
  initialScale: 1,
};

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  url: site.url,
  telephone: site.phoneE164,
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.county,
    postalCode: site.address.postalCode,
    addressCountry: "RO",
  },
  hasMap: site.mapsUrl,
  servesCuisine: ["Românească", "Turcească"],
  image: `${site.url}/selectate-website/brutarie-vitrina-2.webp`,
  logo: `${site.url}/logo-la-omer.webp`,
  openingHoursSpecification: HOURS.map(([open, close], day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: DAYS[day],
    opens: `${String(open).padStart(2, "0")}:00`,
    closes: `${String(close).padStart(2, "0")}:00`,
  })),
};

/* Runs before paint: hide animated elements only when motion is allowed and JS runs. */
const motionGate = `(function(){var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('m');setTimeout(function(){if(!window.__motion)d.classList.add('m-off')},3000)}})();`;

export default function RootLayout({ children, modal }: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${fraunces.variable} ${caveat.variable} ${jost.variable} antialiased`} suppressHydrationWarning>
      <head>
        <Script id="motion-gate" strategy="beforeInteractive">
          {motionGate}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SmoothScroll />
        <CartHydrator />
        <Header />
        {children}
        {modal}
        <BasketFab />
        <BasketDrawer />
        <HolidayGreeting />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import { LogoBadge } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { photoSrc } from "@/lib/catalog";
import { HOURS_ROWS } from "@/lib/hours";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vizită · program, adresă și contact",
  description: `Cuptor cu Lemne, ${site.address.street}, ${site.address.city}. Deschis zilnic de la 06:00. Telefon ${site.phoneDisplay}.`,
};

export default function VisitPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;
  return (
    <PageShell>
      <PageIntro accent="vă așteptăm" eyebrow="Vizită" title="Pe Pașcani, la *mirosul* de pâine." lead="Ne găsiți după firma galbenă de pe Strada Pașcani 2, în Voluntari. Deschis în fiecare zi de la 06:00." />

      <section className="mx-auto grid max-w-[88rem] gap-6 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="card toile flex flex-col gap-7 p-8 [--toile-opacity:0.35] md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="t-eyebrow text-bordeaux">Adresa</p>
              <p className="t-h3 mt-2 !text-[2rem]">{site.address.street}</p>
              <p className="text-cocoa-soft">
                {site.address.city}, {site.address.postalCode}
              </p>
            </div>
            <LogoBadge className="w-28 shrink-0 md:w-36" sizes="144px" />
          </div>
          <div>
            <p className="t-eyebrow text-bordeaux">Program</p>
            <ul className="mt-3 space-y-2">
              {HOURS_ROWS.map((row) => (
                <li key={row.days} className="flex justify-between gap-4 border-b border-dashed border-line pb-2">
                  <span>{row.days}</span>
                  <span className="font-serif italic tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>
            <OpenStatus className="mt-4" />
          </div>
          <ul className="space-y-3 text-cocoa-soft">
            <li className="flex items-center gap-3">
              <Phone className="size-4 text-gold" aria-hidden="true" />
              <a href={telHref} className="link-gold text-cocoa">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="size-4 text-gold" aria-hidden="true" />
              <a href={whatsappHref("Bună ziua! Aș avea o întrebare.")} target="_blank" rel="noopener noreferrer" className="link-gold text-cocoa">
                WhatsApp
              </a>
            </li>
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <Navigation className="size-4" aria-hidden="true" />
              Navighează
            </a>
            <a href={telHref} className="btn btn-ghost">
              <Phone className="size-4" aria-hidden="true" />
              Sună
            </a>
          </div>
        </div>

        <div data-curtain className="arch relative min-h-[28rem] overflow-hidden shadow-[0_40px_80px_-40px_rgb(44_27_19/0.5)]">
          <iframe title="Hartă Cuptor cu Lemne" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 [filter:sepia(0.35)_saturate(0.85)]" />
          <span className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-paper/90 px-4 py-2 text-sm shadow-lg backdrop-blur">
            <MapPin className="size-4 text-bordeaux" aria-hidden="true" /> {site.name}
          </span>
        </div>
      </section>

      <section aria-label="Vitrina" className="mx-auto mt-6 grid max-w-[88rem] grid-cols-2 gap-3 px-6 md:grid-cols-4 md:px-10">
        {["vitrina-2", "vitrina-4", "vitrina-5", "vitrina-7"].map((name) => (
          <div key={name} data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
            <Image src={photoSrc(name)} alt="Vitrina magazinului" fill sizes="(min-width: 768px) 25vw, 50vw" quality={70} className="object-cover" />
          </div>
        ))}
      </section>
    </PageShell>
  );
}

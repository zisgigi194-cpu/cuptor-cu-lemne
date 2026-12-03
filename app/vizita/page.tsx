import type { Metadata } from "next";
import { Car, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Monogram } from "@/components/brand";
import { ContactForm } from "@/components/contact-form";
import { OpenStatus } from "@/components/open-status";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { HOURS_ROWS } from "@/lib/hours";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vizită · program, adresă și contact",
  description: `Cuptor cu Lemne, ${site.address.street}, ${site.address.city}. Deschis zilnic de la 06:00. Telefon ${site.phoneDisplay}.`,
};

export default function VisitPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;
  return (
    <PageShell>
      <PageIntro accent="vă așteptăm" eyebrow="Vizită" title="Pe Pașcani, la *mirosul* de pâine." lead="Ne găsiți după firma galbenă de pe Strada Pașcani 2, în Voluntari. Deschis în fiecare zi de la 06:00, cu parcare pentru clienți în fața magazinului." />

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
            <Monogram className="size-14 shrink-0 text-gold" />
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
              <Mail className="size-4 text-gold" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="link-gold text-cocoa">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Car className="size-4 text-gold" aria-hidden="true" />
              Parcare pentru clienți în fața magazinului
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

      <section aria-labelledby="scrie-titlu" className="mx-auto mt-24 grid max-w-[88rem] items-center gap-12 px-6 md:px-10 lg:grid-cols-2">
        <div data-curtain className="overflow-hidden rounded-[2rem]">
          <Photo alt="Vitrina magazinului cu pâine, covrigi și prăjituri" file="vizita/interior.webp" icon="shop" tone="blush" className="aspect-[5/4]" />
        </div>
        <div>
          <p data-reveal className="t-script text-4xl text-gold">primim comenzi</p>
          <h2 id="scrie-titlu" data-reveal className="t-h2 mt-2">
            Scrieți-ne un <em className="gild">rând</em>.
          </h2>
          <p data-reveal className="t-lead mt-4 text-cocoa-soft">Pentru pizza, pide, tăvi de baklava sau cozonaci, scrieți-ne sau sunați la {site.phoneDisplay}.</p>
          <div data-reveal className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

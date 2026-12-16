import { MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { LogoBadge, Scallops } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
import { CATEGORIES } from "@/lib/catalog";
import { HOURS_ROWS } from "@/lib/hours";
import { nav, site, telHref, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 text-paper">
      <Scallops color="#3a2f27" flip />
      <div className="linen relative overflow-hidden bg-[image:var(--grad-cocoa)]">
        <p aria-hidden="true" className="t-script pointer-events-none absolute -top-6 right-[-2%] text-[clamp(7rem,18vw,17rem)] leading-none text-gold/10 select-none">
          Poftă bună
        </p>
        <div className="relative mx-auto grid max-w-[88rem] gap-12 px-6 pt-20 pb-28 md:grid-cols-2 md:px-10 md:pb-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <LogoBadge className="w-52 drop-shadow-[0_10px_24px_rgb(0_0_0/0.5)] md:w-60" sizes="240px" />
            <p className="t-lead mt-6 max-w-sm text-paper/75">
              Pâine, covrigi, lipii turcești, patiserie, baclava și prăjituri. Comandați pe WhatsApp, iar când intrați în magazin comanda e deja pregătită.
            </p>
          </div>

          <div>
            <h2 className="t-eyebrow text-gold-light">Magazinul</h2>
            <address className="mt-5 space-y-1 text-paper/80 not-italic">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-gold flex items-start gap-2">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </span>
              </a>
            </address>
            <ul className="mt-5 space-y-1.5 text-sm text-paper/80">
              {HOURS_ROWS.map((row) => (
                <li key={row.days} className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                  <span>{row.days}</span>
                  <span className="tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>
            <OpenStatus onDark className="mt-4" />
          </div>

          <div>
            <h2 className="t-eyebrow text-gold-light">Comenzi</h2>
            <ul className="mt-5 space-y-3 text-paper/80">
              <li>
                <a href={telHref} className="link-gold inline-flex items-center gap-2">
                  <Phone className="size-4 text-gold-light" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappHref("Bună ziua! Aș avea o întrebare.")} target="_blank" rel="noopener noreferrer" className="link-gold inline-flex items-center gap-2">
                  <MessageCircle className="size-4 text-gold-light" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            </ul>
            <ul className="mt-6 space-y-2 text-sm text-paper/70">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Categorii">
            <h2 className="t-eyebrow text-gold-light">Produse</h2>
            <ul className="mt-5 space-y-2 text-paper/80">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={`/produse?categorie=${c.id}`} className="link-gold">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="relative mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-6 text-xs text-paper/55 md:px-10">
          <p>
            © {new Date().getFullYear()} {site.name}, {site.address.street}, {site.address.city}.
          </p>
          <p className="t-script text-xl text-gold-light/70">copt cu drag, în Voluntari</p>
        </div>
      </div>
    </footer>
  );
}

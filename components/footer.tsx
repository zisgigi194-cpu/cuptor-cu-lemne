import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo, Scallops } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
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
        <div className="relative mx-auto grid max-w-[88rem] gap-12 px-6 pt-20 pb-10 md:grid-cols-2 md:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo onDark />
            <p className="t-lead mt-6 max-w-sm text-paper/75">{site.motto} Pâine, covrigi de Voluntari, pizza, pide și patiserie turcească, gogoși și prăjituri. În fiecare zi de la 06:00.</p>
            <div className="mt-6 flex gap-2">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full ring-1 ring-white/20 transition-colors hover:bg-gold hover:text-cocoa">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" /></svg>
              </a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-full ring-1 ring-white/20 transition-colors hover:bg-gold hover:text-cocoa">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" /></svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="t-eyebrow text-gold-light">Vizită</h2>
            <address className="mt-5 space-y-1 text-paper/80 not-italic">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-gold flex items-start gap-2">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.postalCode}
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
                <a href={whatsappHref("Bună ziua! Aș avea o întrebare.")} target="_blank" rel="noopener noreferrer" className="link-gold">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="link-gold inline-flex items-center gap-2">
                  <Mail className="size-4 text-gold-light" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Pagini în subsol">
            <h2 className="t-eyebrow text-gold-light">Pagini</h2>
            <ul className="mt-5 space-y-2.5 text-paper/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="relative mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-6 text-xs text-paper/55 md:px-10">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Toate drepturile rezervate.
          </p>
          <p className="t-script text-xl text-gold-light/70">copt cu drag, în Voluntari</p>
        </div>
      </div>
    </footer>
  );
}

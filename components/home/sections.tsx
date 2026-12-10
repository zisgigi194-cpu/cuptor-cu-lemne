import { ArrowRight, Clock, MapPin, MessageCircle, Navigation, Phone, ShoppingBag, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductTile } from "@/components/catalog/product-tile";
import { AtelierGallery } from "@/components/home/atelier-gallery";
import { OpenStatus } from "@/components/open-status";
import { SectionHead } from "@/components/page-intro";
import { ATELIER_PHOTOS, CATEGORIES, MIN_ORDER, VITRINA_PHOTOS, photoSrc, productsIn, ron } from "@/lib/catalog";
import { HOURS_ROWS } from "@/lib/hours";
import { site, telHref, whatsappHref } from "@/lib/site";

/** The nine shelves as photo tiles, each a door to its filtered list. */
export function Shelves() {
  return (
    <section aria-labelledby="rafturi-titlu" className="mx-auto max-w-[88rem] px-4 pt-16 md:px-10 md:pt-24">
      <SectionHead accent="ce avem" eyebrow="Rafturile noastre" title="Nouă *rafturi*, un singur cuptor." id="rafturi-titlu" />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} data-reveal className={i === 0 ? "col-span-2 lg:col-span-1" : undefined}>
            <Link href={`/produse?categorie=${c.id}`} className="group relative block overflow-hidden rounded-[1.4rem] bg-cocoa">
              <div className={i === 0 ? "relative aspect-[16/9] lg:aspect-[4/3]" : "relative aspect-[4/3]"}>
                <Image src={photoSrc(c.cover)} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 50vw" quality={70} className="photo-tune object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 text-paper sm:p-5">
                <p className="t-script text-[1.25rem] leading-none text-gold-light sm:text-[1.6rem]">{c.accent}</p>
                <h3 className="font-serif text-[1.08rem] leading-tight font-[480] sm:text-[1.45rem]">{c.label}</h3>
                <p className="mt-0.5 text-xs text-paper/75 sm:text-sm">{productsIn(c.id).length} produse</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A few products from every shelf, in rows that swipe sideways on a phone. */
export function FromEveryShelf() {
  return (
    <section aria-labelledby="vitrina-titlu" className="pt-16 md:pt-24">
      <div className="mx-auto max-w-[88rem] px-4 md:px-10">
        <SectionHead accent="din fiecare raft" eyebrow="Vitrina de azi" title="Câte ceva *bun* de peste tot." id="vitrina-titlu" lead="Apăsați pe un produs pentru poze și detalii, sau pe + ca să-l puneți direct în coș." />
      </div>
      <div className="mt-6 space-y-10">
        {CATEGORIES.map((c) => {
          const items = productsIn(c.id);
          return (
            <div key={c.id} aria-labelledby={`rand-${c.id}`} role="group">
              <div className="mx-auto flex max-w-[88rem] items-end justify-between gap-3 px-4 md:px-10">
                <h3 id={`rand-${c.id}`} className="t-h3">
                  {c.label}
                </h3>
                <Link href={`/produse?categorie=${c.id}`} className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-bordeaux">
                  Toate ({items.length})
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mx-auto max-w-[88rem]">
                <div className="mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden">
                  {items.slice(0, 6).map((p) => (
                    <ProductTile key={p.slug} product={p} sizes="(min-width: 1024px) 18vw, 44vw" className="w-[44vw] max-w-[17rem] shrink-0 snap-start sm:w-[30vw] lg:w-[19%]" />
                  ))}
                  <Link
                    href={`/produse?categorie=${c.id}`}
                    className="grid w-[30vw] max-w-[11rem] shrink-0 snap-start place-items-center rounded-[1.25rem] bg-cream p-4 text-center ring-1 ring-line-gold"
                  >
                    <span>
                      <span className="mx-auto grid size-11 place-items-center rounded-full bg-cocoa text-paper">
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                      <span className="mt-2 block text-sm font-medium">Toate cele {items.length}</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const STEPS = [
  { icon: ShoppingBag, title: "Alegeți din vitrină", text: "Puneți în coș ce vă place: bucăți sau, la fursecuri și baclava, la kilogram." },
  { icon: MessageCircle, title: "Trimiteți pe WhatsApp", text: `Coșul pleacă la noi ca mesaj, cu numele și ora la care veniți. Comanda minimă: ${ron(MIN_ORDER)}.` },
  { icon: Clock, title: "Vă confirmăm", text: "Răspundem pe WhatsApp cu confirmarea și prețul final." },
  { icon: Store, title: "Intrați și luați", text: "Când ajungeți în magazin, comanda e deja pregătită pentru voi. Plătiți la ridicare." },
];

/** How ordering works: basket, WhatsApp, confirmation, pickup. */
export function HowToOrder() {
  return (
    <section id="cum-comanzi" aria-labelledby="comanda-titlu" className="scroll-mt-24 px-3 pt-16 md:px-6 md:pt-24">
      <div className="linen relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] bg-[image:var(--grad-cocoa)] px-5 py-12 text-paper md:rounded-[2.5rem] md:px-12 md:py-16">
        <SectionHead accent="simplu" eyebrow="Cum comandați" title="Primim pe *WhatsApp*, pregătim până ajungeți." id="comanda-titlu" onDark />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
              <span className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-[image:var(--grad-gold)] text-cocoa">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="t-script text-3xl text-gold-light">{i + 1}</span>
              </span>
              <h3 className="mt-4 font-serif text-xl font-[450]">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/75">{s.text}</p>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/produse" className="btn btn-gold h-14 px-8">
            Încep comanda
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a href={whatsappHref("Bună ziua! Aș avea o întrebare.")} target="_blank" rel="noopener noreferrer" className="btn h-14 px-7 text-paper ring-1 ring-white/30 hover:bg-white/10">
            <MessageCircle className="size-4" aria-hidden="true" />
            Întrebați-ne pe WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/** Real photos of the oven and the shop window (no people). */
export function Atelier() {
  return (
    <section id="atelier" aria-labelledby="atelier-titlu" className="mx-auto max-w-[88rem] scroll-mt-24 px-4 pt-16 md:px-10 md:pt-24">
      <SectionHead accent="din atelier" eyebrow="Cuptorul și vitrina" title="Așa arată *dimineața* la noi." id="atelier-titlu" lead="Aluatul la dospit, cuptorul, pâinea scoasă cu lopata și vitrina plină. Apăsați pe o poză ca s-o vedeți mare." />
      <AtelierGallery photos={[...ATELIER_PHOTOS, ...VITRINA_PHOTOS]} />
    </section>
  );
}

/** Address, hours and the ways to reach the shop. */
export function Visit() {
  return (
    <section aria-labelledby="vizita-titlu" className="mx-auto max-w-[88rem] px-4 pt-16 md:px-10 md:pt-24">
      <div className="card toile grid gap-8 p-6 [--toile-opacity:0.3] md:grid-cols-2 md:p-10">
        <div>
          <p className="t-script text-[2rem] leading-none text-gold">vă așteptăm</p>
          <h2 id="vizita-titlu" className="t-h2 mt-2">
            Strada <em className="gild">Pașcani</em> 2
          </h2>
          <p className="mt-3 flex items-start gap-2 text-cocoa-soft">
            <MapPin className="mt-1 size-4 shrink-0 text-bordeaux" aria-hidden="true" />
            {site.address.street}, {site.address.postalCode} {site.address.city}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <Navigation className="size-4" aria-hidden="true" />
              Navighează
            </a>
            <a href={telHref} className="btn btn-ghost">
              <Phone className="size-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div>
          <p className="t-eyebrow text-bordeaux">Program</p>
          <ul className="mt-3 space-y-2">
            {HOURS_ROWS.map((row) => (
              <li key={row.days} className="flex justify-between gap-4 border-b border-dashed border-line pb-2">
                <span>{row.days}</span>
                <span className="font-serif tabular-nums italic">{row.time}</span>
              </li>
            ))}
          </ul>
          <OpenStatus className="mt-4" />
        </div>
      </div>
    </section>
  );
}

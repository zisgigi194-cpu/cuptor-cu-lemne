import { ArrowRight, Clock, Flame, HandHeart, MapPin, MessageCircle, Navigation, Phone, ShoppingBag, Store, Wheat } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ListLink } from "@/components/catalog/list-link";
import { ProductTile } from "@/components/catalog/product-tile";
import { AtelierGallery } from "@/components/home/atelier-gallery";
import { OpenStatus } from "@/components/open-status";
import { SectionHead } from "@/components/page-intro";
import { ATELIER_PHOTOS, BESTSELLERS, CATEGORIES, type CategoryId, MIN_ORDER, PRODUCTS, VITRINA_PHOTOS, isBestseller, photoSrc, productBySlug, productHref, productsIn, ron } from "@/lib/catalog";

import { HOURS_ROWS } from "@/lib/hours";
import { site, telHref, whatsappHref } from "@/lib/site";

/** Three short promises, in words: what is made here, what is baked daily, how ordering works. */
const HIGHLIGHTS = [
  {
    icon: Wheat,
    title: "Coaptă zilnic, pe vatră",
    text: "Pâinea, baghetele și lipiile ies din cuptor în fiecare dimineață.",
  },
  {
    icon: HandHeart,
    title: "Făcute în casă",
    text: "Baclavaua, cremșnitul, fursecurile și cornulețele le facem noi, în atelier. Nu le aducem de nicăieri.",
  },
  {
    icon: MessageCircle,
    title: "Comandați pe WhatsApp",
    text: `Alegeți din vitrină, trimiteți coșul (minim ${ron(MIN_ORDER)}) și găsiți comanda pregătită.`,
  },
];

export function Highlights() {
  return (
    <section aria-label="De ce noi" className="mx-auto max-w-[88rem] px-4 pt-14 md:px-10 md:pt-20">
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {HIGHLIGHTS.map((h) => (
          <li key={h.title} data-reveal className="card flex gap-4 p-5 md:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[image:var(--grad-gold)] text-cocoa">
              <h.icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <h3 className="font-serif text-xl leading-tight font-[450]">{h.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cocoa-soft">{h.text}</p>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What sells most. A product without a price yet shows as a photo card with "preț în magazin". */
export function Bestsellers() {
  const list = BESTSELLERS.filter((slug) => productBySlug(slug));
  return (
    <section aria-labelledby="cerute-titlu" className="mx-auto max-w-[88rem] px-4 pt-16 md:px-10 md:pt-24">
      <SectionHead accent="cele mai cerute" eyebrow="Preferatele clienților" title="Ce se *termină* primul." id="cerute-titlu" lead="Franzela albă, ciabatta, cremșnitul și prăjitura cu morcov: ce cer clienții cel mai des." />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {BESTSELLERS.map((slug, i) => {
          const product = productBySlug(slug);
          if (product) {
            return (
              <li key={slug} data-reveal>
                <ProductTile product={product} list={list} sizes="(min-width: 1024px) 22vw, 48vw" priority={i < 2} className="h-full" />
              </li>
            );
          }
          const draft = PRODUCTS.find((p) => p.slug === slug);
          if (!draft?.photos[0]) return null;
          return (
            <li key={slug} data-reveal>
              <a
                href={whatsappHref(`Bună ziua! Aș vrea să rezerv ${draft.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[image:var(--grad-cocoa)] text-paper ring-2 ring-gold"
              >
                <div className="photo-frame relative aspect-[4/3] overflow-hidden">
                  <Image src={photoSrc(draft.photos[0])} alt={draft.name} fill sizes="(min-width: 1024px) 22vw, 48vw" quality={85} className="photo-tune object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.05]" />
                  <span className="absolute top-2 right-2 z-[2] rounded-full bg-[image:var(--grad-gold)] px-2 py-0.5 text-[0.68rem] font-semibold text-cocoa shadow">Cel mai cerut</span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
                  <h3 className="font-serif text-[1rem] leading-snug font-[450] sm:text-[1.12rem]">{draft.name}</h3>
                  <p className="mt-auto inline-flex items-center gap-1.5 text-[0.8rem] text-paper/75">
                    <MessageCircle className="size-3.5 text-gold-light" aria-hidden="true" />
                    Preț în magazin · rezervați pe WhatsApp
                  </p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * An invitation, not a claim: the photos stop where the taste starts.
 * It hints that the bread is better than expected without saying so.
 */
export function TasteInvite() {
  return (
    <section aria-labelledby="gust-titlu" className="mx-auto max-w-[88rem] px-4 pt-16 md:px-10 md:pt-24">
      <div className="card toile relative overflow-hidden px-6 py-12 text-center [--toile-opacity:0.3] md:px-12 md:py-16">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-[image:var(--grad-bordeaux)] text-paper">
          <Flame className="size-5" aria-hidden="true" />
        </span>
        <SectionHead
          center
          className="mt-4"
          accent="nu vă spunem noi"
          eyebrow="Gustul"
          title="Pozele arată cum *arată*. Nu și cum e."
          id="gust-titlu"
          lead="Am pus aici tot ce încape pe un ecran. Restul e într-o felie de pâine cu maia, ruptă cât e încă caldă. Treceți pe la noi, gustați, și spuneți-ne după aceea dacă era ce vă așteptați."
        />
        <div data-reveal className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/vizita" className="btn btn-primary h-14 px-8">
            <MapPin className="size-4" aria-hidden="true" />
            Cum ajungeți la noi
          </Link>
          <Link href="/produse" className="btn btn-ghost h-14 px-7">
            Pregătim noi, ridicați voi
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The funeral set: its own calm block, since people look for it on purpose. */
export function FuneralSet() {
  const set = productBySlug("pachet-inmormantare");
  if (!set) return null;
  const pieces = ["colac-cap-femeie", "colac-cap-barbat", "arhanghel"].map((slug) => productBySlug(slug)).filter((p) => p !== undefined);
  const list = [set.slug, ...pieces.map((p) => p.slug)];
  return (
    <section id="colaci" aria-labelledby="colaci-titlu" className="scroll-mt-24 px-3 pt-16 md:px-6 md:pt-24">
      <div className="linen relative mx-auto grid max-w-[88rem] gap-8 overflow-hidden rounded-[2rem] bg-[image:var(--grad-cocoa)] px-5 py-10 text-paper md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:rounded-[2.5rem] md:px-12 md:py-14">
        <ListLink list={list} href={productHref(set.slug)} scroll={false} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10 md:aspect-[3/4]">
          <Image src={photoSrc(set.photos[0])} alt="Colac cap de femeie, colac cap de bărbat și arhanghel" fill sizes="(min-width: 768px) 40vw, 92vw" quality={85} className="photo-tune object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.04]" />
        </ListLink>
        <div>
          <SectionHead accent="pentru cei dragi" eyebrow="Înmormântare și pomeni" title="Colaci de *pomană*, făcuți cu grijă." id="colaci-titlu" onDark lead="Colac cap de femeie sau de bărbat, prescură și arhanghel. Se iau bucată cu bucată sau tot pachetul." />
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
            {pieces.map((p) => (
              <li key={p.slug}>
                <ListLink list={list} href={productHref(p.slug)} scroll={false} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.05]">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-xl">
                    <Image src={photoSrc(p.photos[0])} alt="" fill sizes="48px" quality={70} className="object-cover" />
                  </span>
                  <span className="flex-1 font-serif text-lg">{p.name}</span>
                  <span className="text-sm text-paper/75">{ron(p.price)}</span>
                </ListLink>
              </li>
            ))}
            <li className="flex items-center gap-3 px-4 py-3">
              <span className="size-12 shrink-0" aria-hidden="true" />
              <span className="flex-1 font-serif text-lg">Prescură</span>
              <span className="text-sm text-paper/75">{ron(1500)}</span>
            </li>
          </ul>
          <p className="mt-5 flex items-baseline gap-2">
            <span className="text-paper/75">Pachetul întreg</span>
            <span className="font-serif text-3xl text-gold-light italic">{ron(set.price)}</span>
          </p>
          <p className="mt-1 text-sm text-paper/70">Se poate comanda singur, fără comanda minimă de {ron(MIN_ORDER)}.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ListLink list={list} href={productHref(set.slug)} scroll={false} className="btn btn-gold h-14 px-8">
              Alegeți pachetul
              <ArrowRight className="size-4" aria-hidden="true" />
            </ListLink>
            <a href={whatsappHref("Bună ziua! Aș dori un pachet pentru înmormântare.")} target="_blank" rel="noopener noreferrer" className="btn h-14 px-7 text-paper ring-1 ring-white/30 hover:bg-white/10">
              <MessageCircle className="size-4" aria-hidden="true" />
              Întrebați pe WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Picks for a shelf's preview: bestsellers first, then the gold-ringed ones, then catalog order. */
function shelfPicks(id: CategoryId, count: number) {
  const items = productsIn(id);
  const rank = (p: (typeof items)[number]) => (isBestseller(p.slug) ? 0 : p.featured ? 1 : 2);
  return [...items].sort((a, b) => rank(a) - rank(b)).slice(0, count);
}

/** Every shelf, three products each and a button to the whole shelf. */
export function ShelfPreviews() {
  return (
    <section aria-labelledby="rafturi-titlu" className="pt-16 md:pt-24">
      <div className="mx-auto max-w-[88rem] px-4 md:px-10">
        <SectionHead accent="ce avem" eyebrow="Rafturile noastre" title="Toate *rafturile*, un singur cuptor." id="rafturi-titlu" lead="Câte trei de pe fiecare raft. Apăsați pe un produs pentru poze, apoi glisați ca să le vedeți pe celelalte." />
      </div>
      <div className="mt-8 space-y-12">
        {CATEGORIES.filter((c) => c.id !== "colaci").map((c) => {
          const all = productsIn(c.id);
          const picks = shelfPicks(c.id, 3);
          if (!picks.length) return null;
          return (
            <div key={c.id} aria-labelledby={`rand-${c.id}`} role="group" className="mx-auto max-w-[88rem]">
              <div className="flex flex-col gap-1 px-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 md:px-10">
                <div>
                  <h3 id={`rand-${c.id}`} className="t-h3">
                    {c.label} <span className="t-script ml-1 text-[1.4rem] text-gold">{c.accent}</span>
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-cocoa-soft">
                    {c.house ? <span className="mr-1.5 rounded-full bg-cream px-2 py-0.5 text-[0.7rem] font-medium text-cocoa ring-1 ring-line-gold">Făcut în casă</span> : null}
                    {c.blurb}
                  </p>
                </div>
                <Link href={`/produse?categorie=${c.id}`} className="btn btn-primary btn-sm hidden shrink-0 sm:inline-flex">
                  Vezi toate cele {all.length}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible md:px-10 [&::-webkit-scrollbar]:hidden">
                {picks.map((p) => (
                  <ProductTile key={p.slug} product={p} list={all.map((x) => x.slug)} sizes="(min-width: 640px) 30vw, 70vw" className="w-[68vw] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none" />
                ))}
              </div>
              <div className="px-4 sm:hidden">
                <Link href={`/produse?categorie=${c.id}`} className="btn btn-primary mt-3 w-full">
                  Vezi toate cele {all.length} · {c.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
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

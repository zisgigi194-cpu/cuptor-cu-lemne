import { ArrowRight, ArrowUpRight, Navigation, Phone, Users } from "lucide-react";
import Link from "next/link";
import { Flourish, Monogram, Scallops, Seal } from "@/components/brand";
import { CakePreview } from "@/components/cake-preview";
import { OpenStatus } from "@/components/open-status";
import { OvenBoard } from "@/components/oven-board";
import { SectionHead } from "@/components/page-intro";
import { Photo } from "@/components/photo";
import { ProductCard } from "@/components/product-card";
import { CATEGORY_LOOK } from "@/lib/look";
import { SplitText } from "@/components/split-text";
import { HOURS_ROWS } from "@/lib/hours";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { site, telHref } from "@/lib/site";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/** Six arched doors, one per counter of the shop. */
export function Doors() {
  return (
    <section aria-labelledby="usi-titlu" className="mx-auto max-w-[88rem] px-6 py-24 md:px-10 md:py-32">
      <SectionHead center id="usi-titlu" accent="tot ce iese din cuptor" eyebrow="Ce găsiți la noi" title="Șase tejghele, *un singur* cuptor." />
      <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 lg:gap-x-10">
        {CATEGORIES.map((cat, i) => (
          <Link key={cat.id} href={`/produse#${cat.id}`} data-reveal className="group block focus-ring rounded-[2rem]">
            <div data-parallax={i % 3 === 1 ? 6 : 10} className="relative">
              <Photo
                alt={cat.label}
                file={`categorii/${cat.id}.webp`}
                icon={CATEGORY_LOOK[cat.id].icon}
                tone={CATEGORY_LOOK[cat.id].tone}
                className="arch frame-gold aspect-[4/5] shadow-[0_40px_70px_-40px_rgb(44_27_19/0.5)]"
              />
              <span className="absolute -bottom-6 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-ivory font-serif text-xl text-bordeaux italic shadow-md ring-1 ring-line-gold">
                {ROMAN[i]}
              </span>
            </div>
            <div className="mt-10 text-center">
              <p className="t-script text-[1.8rem] leading-none text-gold">{cat.accent}</p>
              <h3 className="t-h2 mt-2 !text-[clamp(2rem,1.4rem+1.6vw,3rem)]">{cat.label}</h3>
              <p className="mx-auto mt-3 max-w-xs text-cocoa-soft">{cat.long}</p>
              <span className="t-eyebrow mt-5 inline-flex items-center gap-2 text-bordeaux">
                <span className="link-gold group-hover:bg-[length:100%_1px]">Descoperă</span>
                <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Live oven board beside its pitch. */
export function OvenTeaser() {
  return (
    <section aria-labelledby="cuptor-titlu" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--ivory)_0%,#f6ead9_50%,var(--ivory)_100%)] py-24 md:py-32">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-10 lg:gap-20">
        <div>
          <SectionHead id="cuptor-titlu" accent="scos acum de pe vatră" eyebrow="Din cuptor azi" title="Veniți când e *cald*." lead="Covrigii ies la fiecare oră și ceva, pâinea și börekul de câteva ori pe zi. Tabla cuptorului arată ce e cald chiar acum și ce iese în curând. Din șarja următoare vă putem păstra pe nume." />
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Link href="/din-cuptor" className="btn btn-primary">
              Programul cuptorului
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div data-reveal>
          <OvenBoard />
        </div>
      </div>
    </section>
  );
}

/** Four favourites, straight into the basket. */
export function Favorites() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  return (
    <section aria-labelledby="favorite-titlu" className="mx-auto max-w-[88rem] px-6 py-24 md:px-10 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHead id="favorite-titlu" accent="cele mai cerute" eyebrow="Din vitrină" title="Ce iau *vecinii* zilnic" />
        <Link data-reveal href="/produse" className="btn btn-ghost">
          Toată vitrina
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

/** Bordeaux band: the cake configurator, with a drawn cake. */
export function CakeTeaser() {
  const steps = [
    ["Mărimea", "de la 8 la 60 de porții"],
    ["Gustul", "blat, cremă, finisaj"],
    ["Data", "cu 3 zile înainte"],
  ];
  return (
    <section aria-labelledby="tort-titlu" className="relative">
      <Scallops color="#cc4e25" />
      <div className="linen relative overflow-hidden bg-[image:var(--grad-bordeaux)] text-paper">
        <p aria-hidden="true" className="t-script pointer-events-none absolute -bottom-10 left-[-2%] text-[clamp(7rem,16vw,15rem)] leading-none text-white/[0.06] select-none">
          Tort
        </p>
        <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <SectionHead onDark id="tort-titlu" accent="pentru zile mari" eyebrow="Torturi la comandă" title="Tortul vostru, *desenat* de voi." lead="Alegeți mărimea, blatul, crema și finisajul, vedeți tortul cum prinde formă și prețul pe loc. Noi îl coacem, voi doar suflați în lumânări." />
            <ol data-reveal className="mt-10 grid grid-cols-3 gap-3">
              {steps.map(([title, hint], i) => (
                <li key={title} className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15">
                  <span className="t-script text-3xl text-gold-light">{i + 1}.</span>
                  <p className="mt-1 font-serif text-lg">{title}</p>
                  <p className="text-xs text-paper/65">{hint}</p>
                </li>
              ))}
            </ol>
            <div data-reveal className="mt-10">
              <Link href="/torturi" className="btn btn-gold h-14 px-8">
                Compune tortul
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div data-reveal className="relative mx-auto w-full max-w-md">
            <div className="arch relative bg-[linear-gradient(180deg,#fffaf1,#f3dcd2)] p-8 pt-16 shadow-[0_50px_90px_-40px_rgb(0_0_0/0.6)]">
              <div className="float">
                <CakePreview tiers={2} sponge="#f3e2b8" filling="#c2506a" look="flowers" gold />
              </div>
            </div>
            <Seal tone="gold" rotate={10} text="La comandă · Cu drag · " className="absolute -top-6 -left-6 w-28 md:w-32" center={<span className="t-script text-2xl leading-none">de la 18 lei</span>} />
          </div>
        </div>
      </div>
      <Scallops color="#7c2410" flip className="-mt-px" />
    </section>
  );
}

/** The oven in a few lines plus counted numbers. */
export function StoryTeaser() {
  const stats = [
    { value: 6, label: "dimineața, deschidem ușa" },
    { value: 7, label: "zile din 7, inclusiv duminica" },
    { value: 6, label: "tejghele: de la covrigi la baklava" },
    { value: 1, label: "cuptor cu lemne, pentru toate", fixed: true },
  ];
  return (
    <section aria-labelledby="poveste-titlu" className="mx-auto max-w-[88rem] px-6 py-24 md:px-10 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-2 lg:gap-24">
        <div className="relative mx-auto w-full max-w-lg">
          <div data-curtain className="arch aspect-[4/5] overflow-hidden shadow-[0_40px_80px_-40px_rgb(44_27_19/0.55)]">
            <Photo alt="Gura cuptorului cu lemne, cu focul aprins" file="poveste/cuptor.webp" icon="fire" tone="cocoa" className="size-full" />
          </div>
          <div data-parallax="18" className="absolute -right-4 -bottom-10 w-[46%] md:-right-12">
            <div data-curtain="0.4" className="aspect-[3/4] overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-25px_rgb(44_27_19/0.6)] ring-[6px] ring-ivory">
              <Photo alt="Pide scoasă cu lopata de pe vatră" file="poveste/pide.webp" icon="pizza" tone="crust" className="size-full" label={false} />
            </div>
          </div>
        </div>
        <div>
          <SectionHead id="poveste-titlu" accent="de ce lemne?" eyebrow="Cuptorul" title="Focul face *gustul*." />
          <div data-reveal className="t-lead mt-6 max-w-xl space-y-4 text-cocoa-soft">
            <p>Vatra încinsă cu lemne dă pâinii o coajă pe care cuptorul electric nu o poate face, iar pizzei și pidei marginile ușor afumate.</p>
            <p>Din același cuptor ies covrigii, lahmacunul, cozonacul și baklava. Pe Strada Pașcani, în Voluntari, de la 6 dimineața.</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label} data-reveal>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-[clamp(2.4rem,1.6rem+2vw,3.6rem)] leading-none font-[300] text-bordeaux tabular-nums">
                  {s.fixed ? <span>{s.value}</span> : <span data-count={s.value}>{s.value}</span>}
                </dd>
                <dd className="mt-2 text-sm text-cocoa-soft">{s.label}</dd>
              </div>
            ))}
          </dl>
          <Link data-reveal href="/poveste" className="btn btn-ghost mt-10">
            Despre cuptor
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Events card + visit card, side by side. */
export function EventsAndVisit() {
  return (
    <section aria-label="Evenimente și vizită" className="mx-auto max-w-[88rem] px-6 pb-8 md:px-10">
      <div className="mb-14 text-center">
        <Flourish className="mx-auto" />
        <SplitText as="p" text="Pentru *zilele* mari și pentru fiecare dimineață." className="t-h2 mx-auto mt-6 max-w-3xl text-balance" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Link href="/evenimente" data-reveal className="group linen relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-[image:var(--grad-cocoa)] p-8 text-paper md:p-12">
          <div aria-hidden="true" className="absolute top-0 right-0 h-full w-1/2 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent)]">
            <Photo alt="" icon="people" tone="cocoa" label={false} className="size-full" />
          </div>
          <div className="relative">
            <p className="t-eyebrow flex items-center gap-2 text-gold-light">
              <Users className="size-4" aria-hidden="true" /> Evenimente & corporate
            </p>
            <h2 className="t-h2 mt-4 max-w-md">
              Botez, nuntă sau <em className="gild">ședință</em>?
            </h2>
            <p className="t-lead mt-4 max-w-md text-paper/75">Spuneți-ne câți invitați aveți: calculăm noi platourile de sărățele, baklava, prăjiturile și tortul. Plus cutii de covrigi și pateuri pentru birou.</p>
          </div>
          <span className="relative mt-8 inline-flex items-center gap-3 self-start rounded-full bg-paper/10 py-2 pr-2 pl-6 ring-1 ring-white/20 backdrop-blur transition-colors group-hover:bg-paper/20">
            <span className="t-eyebrow">Calculează pentru invitați</span>
            <span className="grid size-11 place-items-center rounded-full bg-[image:var(--grad-gold)] text-cocoa transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </Link>

        <div data-reveal className="card toile flex flex-col gap-6 p-8 [--toile-opacity:0.4] md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="t-eyebrow text-bordeaux">Vizită</p>
              <h2 className="t-h3 mt-2 !text-[1.9rem]">{site.address.street}</h2>
              <p className="text-cocoa-soft">
                {site.address.postalCode} {site.address.city}, {site.address.county}
              </p>
            </div>
            <Monogram className="size-14 shrink-0 text-gold" />
          </div>
          <ul className="space-y-2">
            {HOURS_ROWS.map((row) => (
              <li key={row.days} className="flex justify-between gap-4 border-b border-dashed border-line pb-2">
                <span>{row.days}</span>
                <span className="font-serif italic tabular-nums">{row.time}</span>
              </li>
            ))}
          </ul>
          <OpenStatus className="self-start" />
          <div className="mt-auto flex flex-wrap gap-3">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <Navigation className="size-4" aria-hidden="true" />
              Navighează
            </a>
            <a href={telHref} className="btn btn-ghost btn-sm">
              <Phone className="size-4" aria-hidden="true" />
              Sună
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

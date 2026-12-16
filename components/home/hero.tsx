import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LogoBadge, Monogram, Seal } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
import { SplitText } from "@/components/split-text";
import { MIN_ORDER, listedProducts, photoSrc, ron } from "@/lib/catalog";
import { site } from "@/lib/site";

/**
 * First screen. The promise, the two ways in (products, how to order) and
 * two real photos: the oven, and the shop front.
 */
export function Hero() {
  return (
    <section className="bg-dawn toile grain relative isolate overflow-hidden pt-[calc(var(--header-h)+2.25rem)] pb-16 md:flex md:min-h-[92svh] md:items-center md:pb-16">
      <p aria-hidden="true" className="t-script pointer-events-none absolute right-[-4%] bottom-[-4%] -z-10 text-[clamp(8rem,22vw,22rem)] leading-none text-gold/[0.09] select-none">
        cu lemne
      </p>

      <div className="mx-auto grid w-full max-w-[88rem] items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:gap-20">
        <div className="relative">
          <div data-reveal className="flex flex-wrap items-center gap-2">
            <span className="t-eyebrow rounded-full bg-paper/80 px-4 py-2 text-[0.6rem] text-cocoa-soft ring-1 ring-line-gold backdrop-blur">
              {site.address.street}, {site.address.city}
            </span>
            <OpenStatus />
          </div>

          <LogoBadge priority sizes="(min-width: 768px) 288px, 208px" className="mt-6 w-52 md:w-72" />

          <p data-reveal className="t-script mt-6 text-[clamp(2.2rem,1.5rem+2.6vw,4rem)] leading-none text-gold">
            Cald, de la 6 dimineața,
          </p>
          <h1 className="t-hero mt-1">
            <SplitText text="Brutărie și" className="block" delay={0.1} />
            <SplitText text="*patiserie*." className="block" delay={0.3} emClass="gild-bordeaux" />
          </h1>

          <p data-reveal className="t-lead mt-6 max-w-xl text-cocoa-soft">
            Pâine cu maia, ciabatta, lipii turcești, covrigi, patiserie, baclava și prăjituri. Alegeți online, trimiteți comanda pe WhatsApp și o găsiți gata pregătită când intrați în magazin.
          </p>

          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/produse" className="btn btn-primary h-14 px-8">
              Vezi cele {listedProducts.length} de produse
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/#cum-comanzi" className="btn btn-ghost h-14 px-7">
              <MessageCircle aria-hidden="true" className="size-4" />
              Cum comand?
            </Link>
          </div>
          <p data-reveal className="mt-4 text-sm text-cocoa-soft">
            Comandă minimă {ron(MIN_ORDER)} · plata în magazin, la ridicare.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div data-parallax="6" className="relative">
            <div data-curtain="0.2" className="frame-gold relative aspect-[4/3.6] overflow-hidden rounded-[2.5rem] rounded-tl-[9rem] shadow-[0_50px_90px_-40px_rgb(44_27_19/0.55)] md:aspect-[4/4.6]">
              <Image src={photoSrc("atelier-3")} alt="Cuptorul brutăriei, cu pâini proaspăt coapte" fill priority sizes="(min-width: 768px) 45vw, 100vw" quality={85} className="object-cover" />
            </div>
          </div>

          {/* Shop front, kept rectangular and wide so the yellow sign stays readable. */}
          <figure data-curtain="0.7" className="absolute -bottom-8 -left-3 w-[15rem] overflow-hidden rounded-[1.35rem] bg-ivory shadow-[0_30px_60px_-25px_rgb(44_27_19/0.6)] ring-[6px] ring-ivory sm:w-[18rem] md:-bottom-10 md:-left-12 md:w-[19rem]">
            <div className="relative aspect-[960/522]">
              <Image src="/magazin-fatada.webp" alt="Fațada magazinului Cuptor cu Lemne, cu firma galbenă" fill sizes="(min-width: 640px) 304px, 240px" quality={85} className="object-cover" />
            </div>
            <figcaption className="t-script px-2 py-1.5 text-center text-[1.2rem] leading-none text-bordeaux">{site.address.street}</figcaption>
          </figure>

          <Seal text="Cuptor cu Lemne · Voluntari · " className="absolute -top-5 -right-2 w-24 md:-right-6 md:w-32" rotate={-8} tone="gold" center={<Monogram className="size-9 text-cocoa md:size-11" />} />
        </div>
      </div>
    </section>
  );
}

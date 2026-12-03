import { ArrowRight, Flame } from "lucide-react";
import Link from "next/link";
import { Monogram, Seal } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
import { Photo } from "@/components/photo";
import { SplitText } from "@/components/split-text";
import { site } from "@/lib/site";

/**
 * First screen. Chalk accent, then the promise in a soft serif with two
 * gilded words. On the right, the oven: a tall arched photo of bread on the
 * hearth, a round photo of hot covrigi and the rotating oven seal.
 */
export function Hero() {
  return (
    <section className="bg-dawn toile grain relative isolate flex items-center overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-20 md:min-h-[100svh] md:pb-16">
      <p aria-hidden="true" className="t-script pointer-events-none absolute right-[-4%] bottom-[-4%] -z-10 text-[clamp(8rem,22vw,22rem)] leading-none text-gold/[0.09] select-none">
        cu lemne
      </p>

      <div className="mx-auto grid w-full max-w-[88rem] items-center gap-14 px-6 md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:gap-20">
        <div className="relative">
          <div data-reveal className="flex flex-wrap items-center gap-2">
            <span className="t-eyebrow rounded-full bg-paper/80 px-4 py-2 text-[0.62rem] text-cocoa-soft ring-1 ring-line-gold backdrop-blur">
              {site.address.street}, {site.address.city}
            </span>
            <OpenStatus />
          </div>

          <p data-reveal className="t-script mt-8 text-[clamp(2.6rem,1.6rem+3vw,4.4rem)] leading-none text-gold">
            Cald, de la 6 dimineața,
          </p>
          <h1 className="t-hero mt-1">
            <SplitText text="Pâine pe *vatră*," className="block" delay={0.1} />
            <SplitText text="la foc de *lemne*." className="block" delay={0.35} emClass="gild-bordeaux" />
          </h1>

          <p data-reveal className="t-lead mt-8 max-w-xl text-cocoa-soft">
            Pâine, covrigi de Voluntari, pizza și pide, baklava și börek, gogoși, cozonaci și prăjituri. Toate scoase din același cuptor cu lemne, de dimineața până seara.
          </p>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Link href="/produse" className="btn btn-primary h-14 px-8">
              Vezi vitrina
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/produse#turcesti" className="btn btn-ghost h-14 px-7">
              Nou: patiserie turcească
            </Link>
          </div>

          <ul data-reveal className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cocoa-soft">
            {["Covrigi de Voluntari", "Pizza & turte orientale", "Gogoși & cozonaci", "Prăjituri & patiserie"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Flame className="size-3.5 text-bordeaux" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] xl:max-w-[33rem]">
          <div data-parallax="8" className="relative">
            <div data-curtain="0.2" className="arch frame-gold relative aspect-[4/5.1] overflow-hidden shadow-[0_50px_90px_-40px_rgb(44_27_19/0.55)]">
              <Photo alt="Pâine scoasă cu lopata din cuptorul cu lemne" file="hero/paine-cuptor.webp" icon="fire" tone="cocoa" className="size-full" priority />
            </div>
          </div>

          <div data-curtain="0.7" className="absolute -bottom-8 -left-6 aspect-square w-[42%] overflow-hidden rounded-full shadow-[0_30px_60px_-25px_rgb(44_27_19/0.6)] ring-[6px] ring-ivory md:-left-14">
            <Photo alt="Covrigi de Voluntari, calzi" file="hero/covrigi.webp" icon="covrig" tone="yellow" className="size-full" label={false} />
          </div>

          <Seal
            className="absolute -top-4 -right-3 w-28 md:-right-6 md:w-36"
            rotate={-8}
            tone="gold"
            center={<Monogram className="size-10 text-cocoa md:size-12" />}
          />

          <Link
            href="/din-cuptor"
            data-reveal="0.9"
            className="group absolute right-0 bottom-10 flex items-center gap-3 rounded-full bg-paper/90 py-2 pr-2 pl-5 shadow-[0_20px_40px_-20px_rgb(44_27_19/0.5)] ring-1 ring-line-gold backdrop-blur md:-right-6"
          >
            <span>
              <span className="t-eyebrow block text-[0.56rem] text-bordeaux">Din cuptor</span>
              <span className="font-serif text-[1.02rem] italic">Ce e cald acum?</span>
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-[image:var(--grad-crust)] text-paper transition-transform duration-500 group-hover:rotate-[-45deg]">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Flourish, Monogram } from "@/components/brand";
import { PageIntro, SectionHead } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { Ribbon } from "@/components/ribbon";

export const metadata: Metadata = {
  title: "Cuptorul · vatră și foc de lemne",
  description: "De la 6 dimineața, un singur cuptor cu lemne pentru pâine, covrigi de Voluntari, pizza, pide, lahmacun, baklava și cozonac. Strada Pașcani 2, Voluntari.",
};

/*
 * A day at the oven. No invented history: these are the counters of the
 * shop and what comes out of the oven. Add the real story (year opened,
 * who runs it) when the owners share it.
 */
const CHAPTERS = [
  { time: "05:00", accent: "se aprinde focul", title: "Lemnele în vatră", text: "Cuptorul se încinge încet, cu lemne. Când vatra e albă de căldură, intră prima pâine și primii covrigi." },
  { time: "06:00", accent: "deschidem ușa", title: "Covrigi și pateuri", text: "Covrigi de Voluntari, pateuri cu brânză, merdenele și börek cald. Micul dejun al cartierului, în drum spre muncă." },
  { time: "11:00", accent: "la prânz", title: "Pizza, pide și lahmacun", text: "Turtele orientale și pizza ies direct de pe vatră, cu marginile ușor afumate. Primim comenzi și la telefon." },
  { time: "15:00", accent: "la o cafea", title: "Baklava și prăjituri", text: "Baklava cu fistic, șobiyet, kadaif, apoi amandină, ecler și savarină. Pentru acasă sau la tavă, pentru musafiri." },
  { time: "21:00", accent: "până seara", title: "Ultima șarjă", text: "Covrigii ies calzi până seara. Sâmbăta închidem la 20:00, duminica la 19:00." },
];

const VALUES = [
  ["Foc de lemne", "Vatra încinsă cu lemne dă coaja groasă și gustul ușor afumat."],
  ["Cald toată ziua", "Coacem în șarje mici, de mai multe ori pe zi, nu o dată dimineața."],
  ["Din două bucătării", "Pâine și cozonac românesc, alături de pide, börek și baklava turcească."],
  ["Deschis zilnic", "De la 06:00, șapte zile din șapte, inclusiv duminica."],
];

export default function StoryPage() {
  return (
    <PageShell>
      <PageIntro
        accent="o zi la cuptor"
        eyebrow="Cuptorul"
        title="Un cuptor cu lemne, *șase* tejghele."
        lead="Tot ce vedeți în vitrină iese din același cuptor cu vatră, pe Strada Pașcani din Voluntari. Iată cum arată o zi."
      />

      <section aria-label="Cronologie" className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent,var(--gold)_10%,var(--gold)_90%,transparent)] md:block" />
        <ol className="space-y-20 md:space-y-28">
          {CHAPTERS.map((c, i) => (
            <li key={c.time} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-20">
              <span aria-hidden="true" className="absolute top-1/2 left-1/2 z-10 hidden size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[image:var(--grad-gold)] ring-[6px] ring-ivory md:block" />
              <div className={i % 2 ? "md:order-2" : ""}>
                <div data-curtain className={i % 2 ? "arch overflow-hidden" : "overflow-hidden rounded-[2rem]"}>
                  <Photo alt={c.title} file={`poveste/ora-${c.time.slice(0, 2)}.webp`} icon={(["fire", "covrig", "pizza", "baklava", "bread"] as const)[i]} tone={i % 2 ? "cream" : i === 0 ? "cocoa" : "crust"} className="aspect-[4/3.4]" />
                </div>
              </div>
              <div className={i % 2 ? "md:order-1 md:text-right" : ""}>
                <p data-reveal className="font-serif text-[clamp(3.5rem,2rem+5vw,6.5rem)] leading-none font-[200] text-gold-deep/70">
                  {c.time}
                </p>
                <p data-reveal className="t-script mt-2 text-3xl text-gold">
                  {c.accent}
                </p>
                <h2 data-reveal className="t-h2 mt-2 !text-[clamp(2rem,1.4rem+1.5vw,3rem)]">
                  {c.title}
                </h2>
                <p data-reveal className={`t-lead mt-4 max-w-md text-cocoa-soft ${i % 2 ? "md:ml-auto" : ""}`}>
                  {c.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Ribbon tone="gold" reverse words={["Foc de lemne", "covrigi calzi", "Pide & lahmacun", "afiyet olsun", "Baklava cu fistic", "poftă bună"]} className="mt-28" />

      <section aria-labelledby="valori-titlu" className="mx-auto mt-28 max-w-[88rem] px-6 md:px-10">
        <SectionHead center id="valori-titlu" accent="de ce noi" eyebrow="Pe scurt" title="Patru motive să *treceți* pe la noi." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([title, text], i) => (
            <article key={title} data-reveal className="card toile p-7 text-center [--toile-opacity:0.35]">
              <span className="t-script text-5xl text-gold">{["I", "II", "III", "IV"][i]}</span>
              <h3 className="t-h3 mt-3">{title}</h3>
              <p className="mt-3 text-cocoa-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-3xl px-6 text-center">
        <Monogram className="mx-auto size-16 text-gold" />
        <Flourish className="mx-auto mt-6" />
        <p data-reveal className="t-h2 mt-6 font-[300] italic">„Pâinea bună se coace pe vatră.”</p>
        <p data-reveal className="t-script mt-4 text-3xl text-bordeaux">Cuptor cu Lemne, Voluntari</p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/produse" className="btn btn-primary">
            Vezi vitrina
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/vizita" className="btn btn-ghost">
            Veniți în vizită
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

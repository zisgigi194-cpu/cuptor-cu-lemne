import type { Metadata } from "next";
import { CakeBuilder } from "@/components/cake-builder";
import { SectionHead, PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";

export const metadata: Metadata = {
  title: "Torturi la comandă · compune-ți tortul",
  description: "Configurați tortul: mărime, blat, cremă, finisaj și detalii. Vedeți prețul pe loc și precomandați pe WhatsApp.",
};

const FAQ = [
  ["Cu cât timp înainte comand?", "Cu cel puțin 3 zile. Pentru nunți și torturi de peste 60 de porții, cu 2–3 săptămâni."],
  ["Pot schimba ceva după comandă?", "Da, cu cel puțin 2 zile înainte de ridicare. Sunați-ne sau scrieți-ne pe WhatsApp."],
  ["Faceți torturi fără zahăr sau fără gluten?", "Facem blat fără gluten și creme cu îndulcitori naturali, la cerere. Scrieți-ne în mesaj."],
  ["Livrați?", "Tortul se ridică din magazin, de pe Strada Pașcani 2. Pentru livrare, întrebați-ne la telefon."],
];

const GALLERY = ["nunta-alb", "aniversar-flori", "copii-figurina", "naked-fructe", "oglinda-bordo", "botez-pastel"];

export default function CakesPage() {
  return (
    <PageShell>
      <PageIntro
        accent="la comandă"
        eyebrow="Torturi la comandă"
        title="Compuneți-vă *tortul*."
        lead="Cinci alegeri simple, un tort desenat pe loc și un preț estimativ, înainte să ne scrieți. Confirmăm prețul final pe WhatsApp."
      />
      <section className="mx-auto max-w-[88rem] px-6 md:px-10">
        <CakeBuilder />
      </section>

      <section aria-labelledby="inspiratie-titlu" className="mx-auto mt-28 max-w-[88rem] px-6 md:px-10">
        <SectionHead center id="inspiratie-titlu" accent="idei" eyebrow="Din atelier" title="Câteva torturi *recente*" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {GALLERY.map((g, i) => (
            <div key={g} data-curtain={i * 0.08} className={i % 3 === 1 ? "arch overflow-hidden md:translate-y-10" : "overflow-hidden rounded-[1.6rem]"}>
              <Photo alt={`Tort ${g.replace("-", " ")}`} file={`torturi/${g}.webp`} icon="cake" tone={i % 2 ? "blush" : "cream"} className="aspect-[4/5]" />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="intrebari-titlu" className="mx-auto mt-32 max-w-3xl px-6">
        <SectionHead center id="intrebari-titlu" eyebrow="Întrebări" title="Bine de *știut*" />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} data-reveal className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-line-gold transition-transform duration-500 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-cocoa-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

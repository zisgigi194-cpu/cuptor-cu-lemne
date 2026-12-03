import type { Metadata } from "next";
import { Bell, Moon, Sunrise } from "lucide-react";
import Link from "next/link";
import { OvenBoard } from "@/components/oven-board";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Din cuptor · ce e cald acum",
  description: "Programul cuptorului în timp real: ce produse sunt calde acum, ce iese în curând și cum vă păstrăm un produs dintr-o șarjă.",
};

const TIPS = [
  {
    icon: Sunrise,
    title: "Primele ore, cea mai mare alegere",
    text: "Între 06:00 și 09:00 vitrina e plină: covrigi, pateuri, merdenele și pâine pe vatră, toate din primele șarje.",
  },
  {
    icon: Bell,
    title: "Vă păstrăm din șarjă",
    text: "Atingeți ora unei șarje viitoare pe tablă și ne scrieți pe WhatsApp. Produsul vă așteaptă cald, pe nume.",
  },
  {
    icon: Moon,
    title: "Covrigi calzi până seara",
    text: "Covrigii ies din cuptor toată ziua, ultima șarjă cu puțin înainte de închidere: 21:00 în cursul săptămânii, 20:00 sâmbăta, 19:00 duminica.",
  },
];

export default function OvenPage() {
  return (
    <PageShell>
      <PageIntro
        accent="scos acum"
        eyebrow="Tabla cuptorului"
        title="Ce e *cald* chiar acum."
        lead="Coacem în șarje mici, de mai multe ori pe zi. Orele de pe tablă sunt orientative: uitați-vă aici înainte să plecați de acasă și veniți când iese ce vă place."
      />
      <section className="mx-auto -mt-4 max-w-6xl px-4 md:px-10">
        <div data-reveal>
          <OvenBoard variant="full" />
        </div>
      </section>
      <section aria-label="Sfaturi" className="mx-auto mt-16 grid max-w-6xl gap-5 px-6 md:grid-cols-3 md:px-10">
        {TIPS.map((tip) => (
          <article key={tip.title} data-reveal className="card p-7">
            <span className="grid size-12 place-items-center rounded-full bg-[image:var(--grad-crust)] text-paper">
              <tip.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="t-h3 mt-5">{tip.title}</h2>
            <p className="mt-2 text-cocoa-soft">{tip.text}</p>
          </article>
        ))}
      </section>
      <div data-reveal className="mt-14 text-center">
        <Link href="/produse" className="btn btn-primary">
          Comandă din vitrină
        </Link>
      </div>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { Building2, Mail } from "lucide-react";
import { BoxCard, EventPlanner } from "@/components/event-planner";
import { PageIntro, SectionHead } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { BOXES } from "@/lib/events";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Evenimente & corporate · platouri, botez, coffee break",
  description: "Calculați pe loc câte prăjituri, sărățele și porții de tort vă trebuie pentru invitați. Platouri de pide, börek și baklava, cutii de covrigi pentru birou.",
};

export default function EventsPage() {
  return (
    <PageShell>
      <PageIntro
        accent="pentru zile mari"
        eyebrow="Evenimente & corporate"
        title="Spuneți-ne câți *invitați* aveți."
        lead="Calculăm noi câte mini-prăjituri, sărățele și porții de tort vă trebuie. Prețul îl vedeți pe loc, iar comenzile mari primesc o reducere de mulțumire."
      />
      <section className="mx-auto max-w-6xl px-4 md:px-10">
        <div data-reveal>
          <EventPlanner />
        </div>
      </section>

      <section aria-labelledby="cutii-titlu" className="mx-auto mt-28 max-w-[88rem] px-6 md:px-10">
        <SectionHead id="cutii-titlu" accent="gata de luat" eyebrow="Cutii gata făcute" title="Pentru birou și *cadouri*." lead="Comandați cu o zi înainte și cutia e gata dimineața, de la 06:00. Se pot adăuga în coș alături de restul comenzii." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BOXES.map((box) => (
            <BoxCard key={box.id} box={box} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[88rem] px-6 md:px-10">
        <div data-reveal className="linen relative overflow-hidden rounded-[2rem] bg-[image:var(--grad-bordeaux)] p-8 text-paper md:flex md:items-center md:justify-between md:gap-10 md:p-14">
          <div className="max-w-2xl">
            <p className="t-eyebrow flex items-center gap-2 text-gold-light">
              <Building2 className="size-4" aria-hidden="true" /> Abonament pentru firme
            </p>
            <h2 className="t-h2 mt-4">
              Micul dejun al echipei, <em className="gild">în fiecare luni</em>.
            </h2>
            <p className="t-lead mt-4 text-paper/75">Livrare săptămânală, factură lunară, meniu care se schimbă singur. De la 10 persoane în sus.</p>
          </div>
          <a href={`mailto:${site.email}?subject=Abonament%20corporate`} className="btn btn-gold mt-8 shrink-0 md:mt-0">
            <Mail className="size-4" aria-hidden="true" />
            Cere o propunere
          </a>
        </div>
      </section>
    </PageShell>
  );
}

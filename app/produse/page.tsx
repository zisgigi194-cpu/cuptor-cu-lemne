import type { Metadata } from "next";
import { Clock, MessageCircle, ShoppingBag } from "lucide-react";
import { CategoryBar } from "@/components/category-bar";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { SplitText } from "@/components/split-text";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Vitrina · pâine, covrigi, pizza, patiserie turcească",
  description: "Pâine pe vatră, covrigi de Voluntari, pizza, pide, lahmacun, baklava, börek, gogoși, cozonaci și prăjituri. Comandați online și ridicați din magazin.",
};

const STEPS = [
  { icon: ShoppingBag, title: "Alegeți din vitrină", text: "Adăugați în coș, cu opțiunile preferate." },
  { icon: Clock, title: "Spuneți-ne când veniți", text: "Azi, mâine sau altă zi, la ora dorită." },
  { icon: MessageCircle, title: "Confirmăm pe WhatsApp", text: "Vă pregătim comanda. Plătiți la ridicare." },
];

export default function ProductsPage() {
  const items = CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: PRODUCTS.filter((p) => p.category === c.id).length }));
  return (
    <PageShell>
      <PageIntro
        accent="tot ce avem"
        eyebrow="Vitrina Cuptor cu Lemne"
        title="Tot ce iese *bun* din cuptor."
        lead="Comandați acum, ridicați cald. Produsele de vitrină le avem zilnic; cele marcate cu precomandă le facem special pentru voi. Prețurile pot varia în magazin."
      >
        <ol data-reveal className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-2xl bg-paper/70 p-4 ring-1 ring-line-gold backdrop-blur">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[image:var(--grad-gold)] text-cocoa">
                <s.icon className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-medium">
                  {i + 1}. {s.title}
                </span>
                <span className="block text-xs text-cocoa-soft">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </PageIntro>

      <CategoryBar items={items} />

      {CATEGORIES.map((cat) => (
        <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-titlu`} className="mx-auto max-w-[88rem] scroll-mt-40 px-6 pt-20 md:px-10">
          <div className="grid items-end gap-6 border-b border-line pb-8 md:grid-cols-[1fr_1fr]">
            <div>
              <p data-reveal className="t-script text-[2.2rem] leading-none text-gold">
                {cat.accent}
              </p>
              <SplitText as="h2" id={`${cat.id}-titlu`} text={cat.label} className="t-h1 mt-1" />
            </div>
            <p data-reveal className="t-lead max-w-lg text-cocoa-soft md:justify-self-end">
              {cat.long}
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === cat.id).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}

      <p data-reveal className="mx-auto mt-16 max-w-2xl px-6 text-center text-sm text-cocoa-soft">
        Informații despre alergeni (gluten, lactate, ouă, nuci, semințe) găsiți la fiecare produs în magazin. Pentru alergii severe, vă rugăm să ne spuneți la comandă: lucrăm într-un atelier în care se folosesc toți acești alergeni.
      </p>
    </PageShell>
  );
}

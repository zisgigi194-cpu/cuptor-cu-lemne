import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { PageShell } from "@/components/page-shell";
import { CATEGORIES, MIN_ORDER, listedProducts, ron } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Produse · pâine, lipii, covrigi, patiserie, baclava, prăjituri",
  description: `Toate produsele ${site.name}: pâine cu maia, ciabatta, lipii turcești, covrigi, patiserie sărată și dulce, baclava, prăjituri și fursecuri. Comandați pe WhatsApp, ridicați din Voluntari.`,
  alternates: { canonical: "/produse" },
};

export default function ProductsPage() {
  return (
    <PageShell>
      <section className="bg-dawn toile relative overflow-hidden pt-[calc(var(--header-h)+2.5rem)] pb-6">
        <div className="mx-auto max-w-[88rem] px-4 md:px-10">
          <p className="t-script text-[2.2rem] leading-none text-gold">toată vitrina</p>
          <h1 className="t-h1 mt-1 !text-[clamp(2.4rem,1.6rem+3.4vw,4.6rem)]">
            Produse <em className="gild-bordeaux">proaspete</em>
          </h1>
          <p className="t-lead mt-3 max-w-2xl text-cocoa-soft">
            {listedProducts.length} produse pe {CATEGORIES.length} rafturi. Puneți în coș ce vă place și trimiteți comanda pe WhatsApp (minim {ron(MIN_ORDER)}). Când intrați în magazin, e deja pregătită.
          </p>
        </div>
      </section>
      <Suspense>
        <CatalogBrowser />
      </Suspense>
    </PageShell>
  );
}

import { Hero } from "@/components/home/hero";
import { Atelier, FromEveryShelf, HowToOrder, Shelves, Visit } from "@/components/home/sections";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";

/*
 * Home: hero · ribbon · the nine shelves · a few products from each ·
 * how ordering works · oven and shop photos · visit.
 */
export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Ribbon />
      <Shelves />
      <FromEveryShelf />
      <HowToOrder />
      <Atelier />
      <Visit />
    </PageShell>
  );
}

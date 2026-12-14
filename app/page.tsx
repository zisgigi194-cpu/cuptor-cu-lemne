import { Hero } from "@/components/home/hero";
import { Atelier, Bestsellers, FuneralSet, Highlights, HowToOrder, ShelfPreviews, TasteInvite, Visit } from "@/components/home/sections";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";

/*
 * Home: hero · ribbon · three promises (in-house, daily, WhatsApp) ·
 * bestsellers · "come and taste" · funeral set ·
 * three products per shelf with a button to each shelf ·
 * how ordering works · oven and shop photos · visit.
 */
export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Ribbon />
      <Highlights />
      <Bestsellers />
      <TasteInvite />
      <FuneralSet />
      <ShelfPreviews />
      <HowToOrder />
      <Atelier />
      <Visit />
    </PageShell>
  );
}

import { Hero } from "@/components/home/hero";
import { CakeTeaser, Doors, EventsAndVisit, Favorites, OvenTeaser, StoryTeaser } from "@/components/home/sections";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";

/*
 * Home: eight calm blocks, each ending in a door to its page.
 * hero · ribbon · three métiers · oven board · favourites · cake band · story · events + visit
 */
export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Ribbon />
      <Doors />
      <OvenTeaser />
      <Favorites />
      <CakeTeaser />
      <StoryTeaser />
      <EventsAndVisit />
    </PageShell>
  );
}

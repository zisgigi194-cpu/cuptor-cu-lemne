# Maison Aurelia · Brutărie · Cofetărie · Patiserie

Site for an artisan bakery, patisserie and confectionery. Next.js 16, React 19, Tailwind 4, GSAP + ScrollTrigger, Lenis. Motion system adapted from `alegrin-brasov`, brand rebuilt in an old-world French/Italian direction (see `docs/brand.md`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # every page prerenders as static
```

**Every business detail is a placeholder**: name, phone, address, hours, prices, story years. Change them in the files below.

## Where things live

| What | File |
|---|---|
| Name, phone, WhatsApp, address, socials, nav | `lib/site.ts` |
| Opening hours | `lib/hours.ts` |
| Products, prices (in bani: `2200` = 22 lei), oven batch times | `lib/products.ts` |
| Cake configurator options and prices | `lib/cakes.ts` |
| Event calculator, corporate boxes | `lib/events.ts` |
| Basket + WhatsApp order message | `lib/cart.ts` |
| Colours, gradients, patterns, type roles, page transitions | `app/globals.css` |
| Story timeline and values | `app/poveste/page.tsx` |

## Pages

| Page | Converts by |
|---|---|
| `/` | 8 calm blocks, each a door to a page (hero, ribbon, three métiers, live oven board, favourites, cake band, story, events + visit) |
| `/produse` | Shop window with sticky category bar, options, add to basket |
| `/din-cuptor` | Live oven board: what is warm now, next batches; tap a future batch to reserve it on WhatsApp; evening −30% rule |
| `/torturi` | Cake configurator: size, sponge, cream, finish, extras; drawn cake follows; live price; WhatsApp pre-order or basket |
| `/evenimente` | Guests → mini-cakes, savouries, cake portions, volume discount; corporate boxes into basket; B2B subscription CTA |
| `/poveste` | Timeline, four promises, quote |
| `/vizita` | Hours, map, contact form (WhatsApp / e-mail) |

Ordering has no payment backend: the basket writes a WhatsApp message to the number in `lib/site.ts`; the guest pays on pickup. Items with notice (cozonac 24 h, cakes 72 h) block "Azi"/"Mâine" automatically.

## Motion

`components/motion-scope.tsx` is the single engine. Pages mark elements with:

- `data-split` (via `SplitText`): letters rise out of a soft blur; `*word*` in the text gilds it
- `data-reveal`: rise and fade, batched
- `data-curtain`: image frame opens bottom-up while the picture settles from a zoom
- `data-pop`, `data-parallax`, `data-count`, `data-draw` (SVG ornaments draw themselves)

Page changes: old page settles back in sepia, new page rises through an arch (`globals.css`). Lenis smooth wheel scroll; ribbon marquee speeds up with scroll; add-to-basket flies a gold "macaron" to the basket. `prefers-reduced-motion` turns it all off.

## Adding photos

Every placeholder shows the exact file it wants (e.g. `Foto: produse/croissant.webp`). Put files in `public/images/…` and:

- **Products**: add `public/images/produse/<id>.webp`, then set `photo: true` on the product in `lib/products.ts`.
- **Other photos**: pass `src="/images/<path>"` to the `<Photo>` in the page/component that shows that label.

Wanted photos (portrait 4:5 unless noted):

- `hero/paine-cuptor.webp`, `hero/croissant.webp` (square)
- `categorii/brutarie.webp`, `categorii/patiserie.webp`, `categorii/cofetarie.webp` (3:4)
- `produse/<id>.webp` for all 18 products (4:4.4)
- `poveste/bunica.webp`, `poveste/maia.webp`, `poveste/1987.webp` … `poveste/azi.webp` (4:3)
- `torturi/*.webp` (6 gallery cakes), `cutii/*.webp` (3 boxes, 5:4), `vizita/interior.webp` (5:4)

/*
 * The cake configurator's menu. Prices in bani, per portion unless noted.
 * PLACEHOLDER prices: tune them to the real price list.
 */

export const CAKE_SIZES = [
  { id: "s8", portions: 8, tiers: 1, label: "Mic", hint: "8 porții · Ø 18 cm" },
  { id: "s12", portions: 12, tiers: 1, label: "Clasic", hint: "12 porții · Ø 22 cm" },
  { id: "s20", portions: 20, tiers: 2, label: "Aniversar", hint: "20 porții · 2 etaje" },
  { id: "s35", portions: 35, tiers: 2, label: "Petrecere", hint: "35 porții · 2 etaje" },
  { id: "s60", portions: 60, tiers: 3, label: "Ceremonie", hint: "60 porții · 3 etaje" },
] as const;

/** Base price per portion. */
export const PORTION_PRICE = 1800;

export type Swatch = { id: string; label: string; note?: string; delta: number; color: string };

export const SPONGES: Swatch[] = [
  { id: "vanilie", label: "Vanilie Bourbon", delta: 0, color: "#f3e2b8" },
  { id: "ciocolata", label: "Ciocolată belgiană", delta: 100, color: "#5a3424" },
  { id: "fistic", label: "Fistic", delta: 300, color: "#b9c58a" },
  { id: "red-velvet", label: "Red velvet", delta: 150, color: "#9b2a35" },
  { id: "migdale", label: "Migdale & lămâie", delta: 150, color: "#efd9a0" },
];

export const FILLINGS: Swatch[] = [
  { id: "mascarpone-fructe", label: "Mascarpone & fructe de pădure", delta: 0, color: "#c2506a" },
  { id: "ciocolata", label: "Mousse de ciocolată 70%", delta: 100, color: "#3d2418" },
  { id: "caramel", label: "Caramel sărat & alune", delta: 150, color: "#b9772f" },
  { id: "fistic-zmeura", label: "Fistic & zmeură", delta: 300, color: "#9fae6c" },
  { id: "lamaie", label: "Cremă de lămâie & bezea", delta: 100, color: "#f0d669" },
];

export const FINISHES: Array<Swatch & { look: "naked" | "cream" | "glaze" | "flowers" }> = [
  { id: "naked", label: "Naked cake", note: "straturi la vedere, rustic", delta: 0, color: "#ead2a6", look: "naked" },
  { id: "crema", label: "Cremă de unt albă", note: "elegant, neted", delta: 100, color: "#fbf4e6", look: "cream" },
  { id: "oglinda", label: "Glazură oglindă", note: "lucios, modern", delta: 250, color: "#7b1e2c", look: "glaze" },
  { id: "flori", label: "Flori naturale", note: "comestibile, de sezon", delta: 350, color: "#f6e8e0", look: "flowers" },
];

/** Flat extras, total price (not per portion). */
export const EXTRAS = [
  { id: "inscriptie", label: "Inscripție pe ciocolată", price: 2000 },
  { id: "foita-aur", label: "Foiță de aur 24k", price: 4500 },
  { id: "figurina", label: "Figurină personalizată", price: 8000 },
  { id: "lumanari", label: "Lumânări & artificii de tort", price: 1500 },
  { id: "cutie", label: "Cutie cadou cu fundă", price: 2500 },
] as const;

/** Days of notice a cake needs. */
export const CAKE_NOTICE_DAYS = 3;

export type CakeChoice = {
  size: (typeof CAKE_SIZES)[number]["id"];
  sponge: string;
  filling: string;
  finish: string;
  extras: string[];
};

export function cakePrice(c: CakeChoice) {
  const size = CAKE_SIZES.find((s) => s.id === c.size) ?? CAKE_SIZES[1];
  const per =
    PORTION_PRICE +
    (SPONGES.find((s) => s.id === c.sponge)?.delta ?? 0) +
    (FILLINGS.find((s) => s.id === c.filling)?.delta ?? 0) +
    (FINISHES.find((s) => s.id === c.finish)?.delta ?? 0);
  const extras = c.extras.reduce((sum, id) => sum + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0);
  return per * size.portions + extras;
}

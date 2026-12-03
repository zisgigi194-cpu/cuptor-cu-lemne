/*
 * Events and corporate. Prices in bani. PLACEHOLDER prices.
 */

export const EVENT_TYPES = [
  { id: "aniversare", label: "Aniversare", perGuest: { mini: 3, sarate: 2, tort: 1 } },
  { id: "botez", label: "Botez / Cununie", perGuest: { mini: 4, sarate: 3, tort: 1 } },
  { id: "candy-bar", label: "Candy bar nuntă", perGuest: { mini: 5, sarate: 0, tort: 0 } },
  { id: "corporate", label: "Coffee break", perGuest: { mini: 2, sarate: 2, tort: 0 } },
] as const;

export const EVENT_PRICES = {
  /** Mini-prăjitură (mini-ecler, baklava, șobiyet, mini-savarină). */
  mini: 450,
  /** Mini-sărat (mini-pateu, merdenea, felie de börek sau pide). */
  sarate: 400,
  /** Tort, per portion. */
  tort: 1500,
};

export type EventType = (typeof EVENT_TYPES)[number]["id"];

export function eventEstimate(type: EventType, guests: number) {
  const spec = EVENT_TYPES.find((e) => e.id === type) ?? EVENT_TYPES[0];
  const mini = spec.perGuest.mini * guests;
  const sarate = spec.perGuest.sarate * guests;
  const tort = spec.perGuest.tort * guests;
  const total = mini * EVENT_PRICES.mini + sarate * EVENT_PRICES.sarate + tort * EVENT_PRICES.tort;
  /* Bigger orders earn a thank-you discount. */
  const discount = guests >= 80 ? 0.1 : guests >= 40 ? 0.05 : 0;
  return { mini, sarate, tort, total, discount, final: Math.round((total * (1 - discount)) / 100) * 100 };
}

/** Ready-made boxes, orderable straight into the basket. */
export const BOXES = [
  {
    id: "cutia-de-dimineata",
    name: "Cutia de dimineață",
    accent: "pentru birou",
    serves: "6–8 persoane",
    contents: ["10 covrigi de Voluntari", "6 pateuri cu brânză", "6 merdenele", "4 simit cu susan"],
    price: 9900,
    preorderHours: 12,
  },
  {
    id: "platoul-oriental",
    name: "Platoul oriental",
    accent: "pide & börek",
    serves: "10–12 persoane",
    contents: ["2 pide mixte, tăiate felii", "6 lahmacun", "1 tavă de börek cu brânză", "lămâie & pătrunjel"],
    price: 22900,
    preorderHours: 24,
  },
  {
    id: "tava-de-baklava",
    name: "Tava de baklava",
    accent: "cadou dulce",
    serves: "8–10 persoane",
    contents: ["500 g baklava cu fistic", "500 g baklava cu nucă", "250 g șobiyet", "cutie cu fundă"],
    price: 13900,
    preorderHours: 12,
  },
] as const;

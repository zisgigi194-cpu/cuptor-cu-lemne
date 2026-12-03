/*
 * The shop window. Prices are in bani: 2200 = 22 lei.
 *
 * Photos: every product looks for /images/produse/<id>.webp. Until the file
 * exists, set `photo` to undefined (default) and the card shows a drawn
 * placeholder that names the exact file to add. When you add the photo, set
 * `photo: true` on the item.
 */

export type CategoryId = "brutarie" | "covrigi" | "pizza" | "turcesti" | "gogosi" | "patiserie";

/*
 * The six counters of the shop, as on the windows: pâine, covrigi de
 * Voluntari, pizza & turte orientale, patiserie turcească, gogoși &
 * cozonaci, prăjituri & patiserie.
 */
export const CATEGORIES: ReadonlyArray<{
  id: CategoryId;
  label: string;
  accent: string;
  blurb: string;
  long: string;
}> = [
  {
    id: "brutarie",
    label: "Pâine",
    accent: "de pe vatră",
    blurb: "Coaptă pe vatră, la foc de lemne",
    long: "Pâine albă, neagră, cu semințe sau secară, coaptă direct pe vatra cuptorului cu lemne. Coajă groasă, miros de lemn ars.",
  },
  {
    id: "covrigi",
    label: "Covrigi de Voluntari",
    accent: "calzi, toată ziua",
    blurb: "Simpli, cu susan, mac sau umpluți",
    long: "Covrigi fierți și copți ca la Voluntari: lucioși, crocanți pe dinafară, moi înăuntru. Ies calzi din cuptor de dimineață până seara.",
  },
  {
    id: "pizza",
    label: "Pizza & turte orientale",
    accent: "pide, lahmacun",
    blurb: "Pizza, pide și lahmacun la foc de lemne",
    long: "Pizza cu blat subțire și pide turcească umplută, lahmacun cu carne tocată și turte orientale calde, scoase direct de pe vatră. Primim comenzi.",
  },
  {
    id: "turcesti",
    label: "Patiserie turcească",
    accent: "baklava, börek",
    blurb: "Baklava, börek, simit și kadaif",
    long: "Foi subțiri ca hârtia, unt, fistic și nucă: baklava însiropată, börek cu brânză sau spanac, simit cu susan și kadaif. Rețete turcești, făcute zilnic.",
  },
  {
    id: "gogosi",
    label: "Gogoși & cozonaci",
    accent: "ca la mama acasă",
    blurb: "Gogoși pufoase și cozonac cu nucă",
    long: "Gogoși prăjite pe loc, simple sau umplute, și cozonac frământat cu nucă, cacao și rahat. De sărbători, cozonacul se comandă din timp.",
  },
  {
    id: "patiserie",
    label: "Prăjituri & patiserie",
    accent: "dulce și sărat",
    blurb: "Pateuri, merdenele și prăjituri",
    long: "Pateuri și merdenele cu brânză pentru dimineață, croissante, plus prăjituri clasice: amandină, ecler, savarină, tiramisu.",
  },
];

export type Option = { id: string; label: string; delta?: number };
export type OptionGroup = { id: string; label: string; choices: Option[] };

export type Product = {
  id: string;
  name: string;
  /** Short accent shown in script, e.g. "cuptor cu lemne". */
  accent?: string;
  category: CategoryId;
  description: string;
  price: number;
  unit: string;
  tag?: string;
  featured?: boolean;
  /** True once /images/produse/<id>.webp exists. */
  photo?: boolean;
  options?: OptionGroup[];
  /** Ordered in advance only (hours of notice). */
  preorderHours?: number;
  /** Oven batches through the day, as hours (7.5 = 07:30). */
  bakes?: number[];
  allergens?: string[];
};

export const PRODUCTS: Product[] = [
  /* PLACEHOLDER prices: replace with the shop's real ones. */

  /* ---------------- Pâine ---------------- */
  {
    id: "paine-vatra",
    name: "Pâine albă pe vatră",
    accent: "cuptor cu lemne",
    category: "brutarie",
    description: "Coaptă direct pe vatra încinsă cu lemne. Coajă groasă și crocantă, miez pufos.",
    price: 600,
    unit: "500 g",
    tag: "Semnătura casei",
    featured: true,
    bakes: [6, 9, 12, 16, 19],
    allergens: ["gluten"],
  },
  {
    id: "paine-neagra",
    name: "Pâine neagră",
    accent: "cu tărâțe",
    category: "brutarie",
    description: "Făină semialbă și tărâțe, coaptă pe vatră. Bună la ciorbă și la micul dejun.",
    price: 650,
    unit: "500 g",
    bakes: [6, 11, 16],
    allergens: ["gluten"],
  },
  {
    id: "paine-seminte",
    name: "Pâine cu semințe",
    accent: "in, susan, dovleac",
    category: "brutarie",
    description: "Floarea-soarelui, in, susan și dovleac, în miez și pe coajă.",
    price: 1100,
    unit: "600 g",
    bakes: [7, 13],
    allergens: ["gluten", "semințe"],
  },
  {
    id: "paine-secara",
    name: "Pâine cu secară",
    accent: "densă și hrănitoare",
    category: "brutarie",
    description: "Secară și grâu, gust ușor acrișor, se păstrează bine câteva zile.",
    price: 1000,
    unit: "600 g",
    bakes: [7, 14],
    allergens: ["gluten"],
  },
  {
    id: "bagheta",
    name: "Baghetă",
    accent: "crocantă",
    category: "brutarie",
    description: "Lungă, subțire și crocantă. Perfectă pentru sandvișuri.",
    price: 400,
    unit: "250 g",
    bakes: [6, 9, 12, 17],
    allergens: ["gluten"],
  },
  {
    id: "lipie",
    name: "Lipie pe vatră",
    accent: "pide ekmek",
    category: "brutarie",
    description: "Lipie turcească pufoasă, cu susan și negrilică, scoasă caldă din cuptor.",
    price: 500,
    unit: "bucata",
    bakes: [7, 11, 17],
    allergens: ["gluten", "semințe"],
  },

  /* ---------------- Covrigi ---------------- */
  {
    id: "covrig-simplu",
    name: "Covrig de Voluntari",
    accent: "cu sare",
    category: "covrigi",
    description: "Covrigul clasic: fiert, copt, lucios, cu sare grunjoasă. Cald toată ziua.",
    price: 200,
    unit: "bucata",
    tag: "Cel mai cerut",
    featured: true,
    bakes: [6, 7.5, 9, 11, 13, 15, 17, 19],
    allergens: ["gluten"],
  },
  {
    id: "covrig-susan",
    name: "Covrig cu susan",
    accent: "sau cu mac",
    category: "covrigi",
    description: "Același covrig crocant, tăvălit în susan prăjit sau mac.",
    price: 250,
    unit: "bucata",
    bakes: [6, 9, 12, 15, 18],
    options: [
      {
        id: "topping",
        label: "Topping",
        choices: [
          { id: "susan", label: "Susan" },
          { id: "mac", label: "Mac" },
          { id: "mix", label: "Mix semințe", delta: 50 },
        ],
      },
    ],
    allergens: ["gluten", "semințe"],
  },
  {
    id: "covrig-umplut",
    name: "Covrig umplut",
    accent: "dulce sau sărat",
    category: "covrigi",
    description: "Covrig moale umplut cu brânză, cu ciocolată sau cu vișine.",
    price: 450,
    unit: "bucata",
    bakes: [8, 12, 16],
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "branza", label: "Brânză" },
          { id: "ciocolata", label: "Ciocolată" },
          { id: "visine", label: "Vișine" },
        ],
      },
    ],
    allergens: ["gluten", "lactate"],
  },
  {
    id: "covrigei",
    name: "Covrigei cu sare",
    accent: "la pungă",
    category: "covrigi",
    description: "Covrigei mici și crocanți, pentru drum sau pentru musafiri.",
    price: 800,
    unit: "punga 250 g",
    allergens: ["gluten"],
  },

  /* ---------------- Pizza & turte orientale ---------------- */
  {
    id: "pizza",
    name: "Pizza la cuptor cu lemne",
    accent: "blat subțire",
    category: "pizza",
    description: "Blat subțire, margini umflate și ușor afumate de la focul de lemne.",
    price: 3200,
    unit: "32 cm",
    featured: true,
    options: [
      {
        id: "tip",
        label: "Pizza",
        choices: [
          { id: "margherita", label: "Margherita" },
          { id: "casei", label: "A casei", delta: 600 },
          { id: "quattro", label: "Quattro formaggi", delta: 800 },
          { id: "salam", label: "Salam picant", delta: 400 },
        ],
      },
    ],
    allergens: ["gluten", "lactate"],
  },
  {
    id: "pide",
    name: "Pide",
    accent: "pide çeşitleri",
    category: "pizza",
    description: "Barcă de aluat turcesc, umplută și coaptă pe vatră. Se taie felii și se mănâncă cald.",
    price: 2800,
    unit: "bucata",
    tag: "Din Turcia",
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "kasar", label: "Cașcaval" },
          { id: "kiymali", label: "Carne tocată", delta: 400 },
          { id: "sucuk", label: "Sucuk & ou", delta: 600 },
          { id: "karisik", label: "Mixtă", delta: 800 },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "lahmacun",
    name: "Lahmacun",
    accent: "pizza turcească",
    category: "pizza",
    description: "Turtă subțire cu carne tocată, ardei, roșii și condimente. Cu pătrunjel și lămâie, rulată.",
    price: 1600,
    unit: "bucata",
    allergens: ["gluten"],
  },
  {
    id: "turta-orientala",
    name: "Turtă orientală",
    accent: "gözleme",
    category: "pizza",
    description: "Turtă subțire umplută cu brânză și spanac sau cu cartofi, rumenită pe vatră.",
    price: 1500,
    unit: "bucata",
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "branza-spanac", label: "Brânză & spanac" },
          { id: "cartofi", label: "Cartofi" },
          { id: "carne", label: "Carne tocată", delta: 300 },
        ],
      },
    ],
    allergens: ["gluten", "lactate"],
  },

  /* ---------------- Patiserie turcească ---------------- */
  {
    id: "baklava-fistic",
    name: "Baklava cu fistic",
    accent: "fıstıklı baklava",
    category: "turcesti",
    description: "40 de foi subțiri cu unt, fistic verde și sirop. Crocantă deasupra, însiropată dedesubt.",
    price: 1200,
    unit: "100 g",
    tag: "Nou în vitrină",
    featured: true,
    options: [
      {
        id: "cantitate",
        label: "Cantitate",
        choices: [
          { id: "100", label: "100 g" },
          { id: "500", label: "Tăviță 500 g", delta: 4600 },
          { id: "1000", label: "Tavă 1 kg", delta: 9800 },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "nuci"],
  },
  {
    id: "baklava-nuca",
    name: "Baklava cu nucă",
    accent: "cevizli baklava",
    category: "turcesti",
    description: "Foi cu unt și nucă măcinată, însiropate cu sirop de zahăr și lămâie.",
    price: 900,
    unit: "100 g",
    allergens: ["gluten", "lactate", "nuci"],
  },
  {
    id: "borek",
    name: "Börek",
    accent: "su böreği",
    category: "turcesti",
    description: "Foi fierte și coapte în straturi, cu brânză sărată, spanac sau carne. Se vinde la felie.",
    price: 900,
    unit: "felia",
    bakes: [6.5, 10, 15],
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "peynir", label: "Brânză" },
          { id: "ispanak", label: "Spanac & brânză" },
          { id: "kiyma", label: "Carne", delta: 200 },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "simit",
    name: "Simit",
    accent: "covrigul turcesc",
    category: "turcesti",
    description: "Inel crocant înmuiat în pekmez și tăvălit în susan. Merge cu ceai și brânză albă.",
    price: 350,
    unit: "bucata",
    bakes: [6.5, 9, 13, 17],
    allergens: ["gluten", "semințe"],
  },
  {
    id: "kadaif",
    name: "Kadaif",
    accent: "kadayıf",
    category: "turcesti",
    description: "Fire subțiri de aluat cu unt și nucă, coapte auriu și însiropate.",
    price: 1000,
    unit: "100 g",
    allergens: ["gluten", "lactate", "nuci"],
  },
  {
    id: "sobiyet",
    name: "Șobiyet cu fistic",
    accent: "şöbiyet",
    category: "turcesti",
    description: "Triunghiuri de foi cu cremă de lapte și fistic, ușor însiropate.",
    price: 1300,
    unit: "100 g",
    allergens: ["gluten", "lactate", "nuci"],
  },

  /* ---------------- Gogoși & cozonaci ---------------- */
  {
    id: "gogoasa",
    name: "Gogoașă pufoasă",
    accent: "prăjită pe loc",
    category: "gogosi",
    description: "Aluat dospit, prăjită pe loc, cu zahăr pudră sau umplută.",
    price: 400,
    unit: "bucata",
    bakes: [7, 10, 14, 18],
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "simpla", label: "Cu zahăr pudră" },
          { id: "ciocolata", label: "Ciocolată", delta: 150 },
          { id: "vanilie", label: "Cremă de vanilie", delta: 150 },
          { id: "gem", label: "Gem de caise", delta: 100 },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "cozonac",
    name: "Cozonac cu nucă și cacao",
    accent: "ca la bunica",
    category: "gogosi",
    description: "Frământat de mână, cu nucă multă, cacao și rahat. Copt în cuptorul cu lemne.",
    price: 4500,
    unit: "1 kg",
    tag: "Precomandă",
    featured: true,
    preorderHours: 24,
    options: [
      {
        id: "umplutura",
        label: "Umplutură",
        choices: [
          { id: "nuca", label: "Nucă & cacao" },
          { id: "rahat", label: "Nucă & rahat" },
          { id: "mac", label: "Mac", delta: 500 },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "ouă", "nuci"],
  },
  {
    id: "pasca",
    name: "Pască cu brânză",
    accent: "de sărbători",
    category: "gogosi",
    description: "Aluat de cozonac cu brânză dulce de vaci și stafide. Se face la comandă.",
    price: 5500,
    unit: "1 kg",
    preorderHours: 48,
    allergens: ["gluten", "lactate", "ouă"],
  },

  /* ---------------- Prăjituri & patiserie ---------------- */
  {
    id: "pateu-branza",
    name: "Pateu cu brânză",
    accent: "de dimineață",
    category: "patiserie",
    description: "Foietaj crocant cu brânză sărată, cald de la prima oră.",
    price: 500,
    unit: "bucata",
    bakes: [6, 8, 11, 15],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "merdenea",
    name: "Merdenea",
    accent: "cu brânză",
    category: "patiserie",
    description: "Foi subțiri rulate cu brânză telemea. Clasicul micului dejun.",
    price: 550,
    unit: "bucata",
    bakes: [6, 9, 13],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "croissant",
    name: "Croissant",
    accent: "cu unt",
    category: "patiserie",
    description: "Simplu, cu ciocolată sau cu cremă de vanilie.",
    price: 600,
    unit: "bucata",
    bakes: [6.5, 9, 13],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "amandina",
    name: "Amandină",
    accent: "clasic românesc",
    category: "patiserie",
    description: "Blat de ciocolată însiropat, cremă fină și glazură de cacao.",
    price: 1000,
    unit: "bucata",
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "ecler",
    name: "Ecler",
    accent: "vanilie sau ciocolată",
    category: "patiserie",
    description: "Choux crocant, cremă de vanilie, glazură lucioasă.",
    price: 900,
    unit: "bucata",
    options: [
      {
        id: "aroma",
        label: "Aromă",
        choices: [
          { id: "vanilie", label: "Vanilie" },
          { id: "ciocolata", label: "Ciocolată" },
        ],
      },
    ],
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "savarina",
    name: "Savarină",
    accent: "cu frișcă",
    category: "patiserie",
    description: "Blat pufos însiropat cu rom, umplut cu frișcă multă.",
    price: 1100,
    unit: "bucata",
    allergens: ["gluten", "lactate", "ouă"],
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    accent: "la pahar",
    category: "patiserie",
    description: "Pișcoturi cu espresso, cremă de mascarpone și cacao.",
    price: 1400,
    unit: "pahar",
    allergens: ["gluten", "lactate", "ouă"],
  },
];

export const findProduct = (id: string) => PRODUCTS.find((product) => product.id === id);

export const photoPath = (id: string) => `/images/produse/${id}.webp`;

/** Price for one unit with the chosen options. */
export function unitPrice(product: Product, choices: Record<string, string> = {}) {
  let price = product.price;
  for (const group of product.options ?? []) {
    const choice = group.choices.find((c) => c.id === choices[group.id]) ?? group.choices[0];
    price += choice.delta ?? 0;
  }
  return price;
}

/*
 * The real catalog of Cuptor cu Lemne, built from the shop photos in
 * public/selectate-website (one product per item, several photos each).
 *
 * PRICES: every product is 1 RON (100 bani) until the owner sends the real
 * list. Change `price` per product, then set PRICES_FINAL to true: only then
 * do prices go into Google's structured data.
 *
 * `review: true` marks names or descriptions still to be confirmed by the
 * owner (see docs/produse-de-verificat.md). Customers do not see the flag.
 */

export const PRICES_FINAL = false;

/** Minimum order sent on WhatsApp, in bani. */
export const MIN_ORDER = 5000;

export type CategoryId =
  | "paine"
  | "baghete"
  | "lipii"
  | "covrigi"
  | "patiserie-sarata"
  | "patiserie-dulce"
  | "baclava"
  | "prajituri"
  | "fursecuri";

export type Unit = "buc" | "kg";

export type TagId = "turcesc" | "susan" | "fistic" | "ciocolata" | "nuca" | "mac" | "branza" | "fructe" | "crema";

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  /** Photo names in public/selectate-website, without "brutarie-" and ".webp". The first is the cover. */
  photos: string[];
  /** One or two sentences, shown on the card and in search results. */
  description: string;
  /** Price in bani per unit (100 = 1 RON). */
  price: number;
  unit: Unit;
  /** Kinds of the same product; the guest picks one before adding to the basket. */
  variants?: string[];
  tags?: TagId[];
  /** Name or description not yet confirmed by the owner. */
  review?: boolean;
};

export type Category = {
  id: CategoryId;
  label: string;
  /** Short handwritten accent next to the title. */
  accent: string;
  blurb: string;
  taste: "sarat" | "dulce";
  /** Cover photo for the category tile. */
  cover: string;
};

export const CATEGORIES: readonly Category[] = [
  { id: "paine", label: "Pâine", accent: "de pe vatră", blurb: "Pâine cu maia, țărănească, răsucită, albă și brună, coaptă zilnic.", taste: "sarat", cover: "paini-asortate-3" },
  { id: "baghete", label: "Baghete & ciabatta", accent: "crocante", blurb: "Baghete, ciabatta și franzele cu coajă subțire și crocantă.", taste: "sarat", cover: "ciabatta-cu-masline-1" },
  { id: "lipii", label: "Lipii & pide", accent: "turcești", blurb: "Lipii turcești cu susan, lipii de vatră și pide cu brânză.", taste: "sarat", cover: "lipii-asortate-2" },
  { id: "covrigi", label: "Covrigi & chifle", accent: "calzi", blurb: "Covrigi împletiți, simit, covrigei și chifle glazurate.", taste: "sarat", cover: "covrig-impletit-3" },
  { id: "patiserie-sarata", label: "Patiserie sărată", accent: "pentru drum", blurb: "Covrigi moi cu cașcaval, plăcinte, pateuri, sărățele și grisine.", taste: "sarat", cover: "patiserie-covrig-cu-cascaval-1" },
  { id: "patiserie-dulce", label: "Patiserie dulce", accent: "la cafea", blurb: "Cornuri, rulouri, ștrudel, gogoși și covrigi moi umpluți.", taste: "dulce", cover: "patiserie-rulou-foietaj-cu-fistic-1" },
  { id: "baclava", label: "Baclava & kadaif", accent: "cu sirop", blurb: "Baclava cu fistic, nucă sau ciocolată, și kadaif, după rețete turcești.", taste: "dulce", cover: "prajituri-baclava-cu-fistic-1" },
  { id: "prajituri", label: "Prăjituri", accent: "de cofetărie", blurb: "Eclere, choux, tarte, felii de tort și mini torturi.", taste: "dulce", cover: "prajituri-mini-tort-cu-fructe-2" },
  { id: "fursecuri", label: "Fursecuri & cornulețe", accent: "la kilogram", blurb: "Fursecuri cu ciocolată, nucă sau stafide și cornulețe fragede.", taste: "dulce", cover: "prajituri-fursecuri-cu-ciocolata-1" },
];

export const TAGS: ReadonlyArray<{ id: TagId; label: string }> = [
  { id: "turcesc", label: "Turcești" },
  { id: "susan", label: "Cu susan" },
  { id: "fistic", label: "Cu fistic" },
  { id: "ciocolata", label: "Cu ciocolată" },
  { id: "nuca", label: "Cu nucă" },
  { id: "mac", label: "Cu mac" },
  { id: "branza", label: "Cu brânză" },
  { id: "fructe", label: "Cu fructe" },
  { id: "crema", label: "Cu cremă" },
];

const P = 100; // 1 RON, placeholder price

export const PRODUCTS: readonly Product[] = [
  /* ---------- Pâine ---------- */
  { slug: "paine-cu-maia", name: "Pâine cu maia", category: "paine", photos: ["paine-cu-maia-1", "paine-cu-maia-2"], description: "Pâine rotundă, rustică, cu coaja crăpată în cuptor și miez aerat.", price: P, unit: "buc" },
  { slug: "paine-taraneasca", name: "Pâine lungă țărănească", category: "paine", photos: ["paine-lunga-1", "paine-lunga-3", "paine-lunga-2"], description: "Pâine lungă, crestată pe diagonală, cu coajă rumenă și groasă.", price: P, unit: "buc" },
  { slug: "paine-rasucita", name: "Pâine răsucită", category: "paine", photos: ["paine-rasucita-1", "paine-rasucita-2", "paine-rasucita-3"], description: "Aluat împletit și răsucit înainte de copt, cu coaja lucioasă.", price: P, unit: "buc" },
  { slug: "paine-floare-cu-susan", name: "Pâine floare cu susan", category: "paine", photos: ["paine-floare-cu-susan-1", "paine-floare-cu-susan-2"], description: "Chifle lipite într-o floare și presărate cu susan. Se rupe ușor, bucată cu bucată.", price: P, unit: "buc", tags: ["susan"] },
  { slug: "paine-alba-in-forma", name: "Pâine albă în formă", category: "paine", photos: ["paine-alba-in-forma-1", "paine-alba-in-forma-2"], description: "Pâine pufoasă, coaptă în formă, bună de feliat pentru sandvișuri.", price: P, unit: "buc", variants: ["Simplă", "Cu susan"], tags: ["susan"] },
  { slug: "paine-bruna", name: "Pâine brună", category: "paine", photos: ["paine-bruna-1", "paine-bruna-2"], description: "Pâine închisă la culoare, cu gust mai intens și coajă fermă.", price: P, unit: "buc", review: true },
  { slug: "paine-cu-malai", name: "Pâine cu mălai", category: "paine", photos: ["paine-cu-malai-1"], description: "Pâine rotundă cu coajă galbenă de mălai, crăpată frumos în cuptor.", price: P, unit: "buc" },
  { slug: "paine-rotunda-tavalita", name: "Pâine rotundă tăvălită", category: "paine", photos: ["paine-rotunda-tavalita-1"], description: "Pâine rotundă tăvălită prin mălai înainte de copt, cu coajă rustică.", price: P, unit: "buc", review: true },
  { slug: "paine-ovala-crestata", name: "Pâine ovală crestată", category: "paine", photos: ["paine-ovala-crestata-2", "paine-ovala-crestata-1"], description: "Pâine ovală, pudrată cu făină și crestată adânc, cu coajă crocantă.", price: P, unit: "buc", review: true },
  { slug: "paine-rotunda-alba", name: "Pâine rotundă albă", category: "paine", photos: ["paine-rotunda-alba-1", "paine-rotunda-alba-2"], description: "Pâine rotundă cu coajă deschisă la culoare și crestătură în cruce.", price: P, unit: "buc" },
  { slug: "paine-de-casa", name: "Pâine de casă", category: "paine", photos: ["paine-rotunda-crestata-1", "paine-rotunda-crestata-2"], description: "Pâine rotundă, crestată, cu coaja lucioasă și rumenă.", price: P, unit: "buc", review: true },
  { slug: "paine-rotunda-mica", name: "Pâine rotundă mică", category: "paine", photos: ["paine-rotunda-mica-1", "paine-rotunda-mica-2"], description: "Pâine mică, rustică, pudrată cu făină. Cât pentru o masă.", price: P, unit: "buc" },
  { slug: "paine-turceasca", name: "Pâine turcească", category: "paine", photos: ["paine-turceasca-2", "paine-turceasca-3", "paine-turceasca-1"], description: "Pâine albă alungită (ekmek), cu coajă subțire și miez pufos.", price: P, unit: "buc", tags: ["turcesc"] },

  /* ---------- Baghete & ciabatta ---------- */
  { slug: "bagheta-cu-susan", name: "Baghetă cu susan", category: "baghete", photos: ["bagheta-cu-susan-2", "bagheta-cu-susan-1"], description: "Baghetă lungă, crocantă, acoperită cu susan prăjit în cuptor.", price: P, unit: "buc", tags: ["susan"] },
  { slug: "bagheta-rustica", name: "Baghetă rustică", category: "baghete", photos: ["bagheta-rustica-2", "bagheta-rustica-1"], description: "Baghetă cu coajă rumenă și crocantă și miez aerat.", price: P, unit: "buc" },
  { slug: "ciabatta", name: "Ciabatta", category: "baghete", photos: ["ciabatta-1", "ciabatta-2", "ciabatta-3", "ciabatta-4"], description: "Pâine italienească plată, cu miez aerat și coajă subțire, pudrată cu făină.", price: P, unit: "buc" },
  { slug: "ciabatta-cu-masline", name: "Ciabatta cu măsline", category: "baghete", photos: ["ciabatta-cu-masline-1", "ciabatta-cu-masline-2"], description: "Ciabatta cu bucăți de măsline în aluat. Bună simplă sau la un platou.", price: P, unit: "buc" },
  { slug: "franzela-alba", name: "Franzelă albă", category: "baghete", photos: ["franzela-alba-1"], description: "Franzelă scurtă, albă, cu o crestătură pe diagonală.", price: P, unit: "buc" },
  { slug: "franzela-rustica", name: "Franzelă rustică", category: "baghete", photos: ["franzela-rustica-1", "franzela-rustica-2"], description: "Franzelă scurtă, cu coajă rumenă și o singură crestătură.", price: P, unit: "buc" },
  { slug: "sandvis-in-bagheta", name: "Sandviș în baghetă", category: "baghete", photos: ["sandvis-bagheta-1"], description: "Baghetă proaspătă, umplută și cu salată verde. Gata de luat la pachet.", price: P, unit: "buc", review: true },

  /* ---------- Lipii & pide ---------- */
  { slug: "lipie-turceasca-cu-susan", name: "Lipie turcească cu susan", category: "lipii", photos: ["lipie-turceasca-1", "lipie-turceasca-2", "lipie-turceasca-3"], description: "Lipie rotundă, crestată în romburi și presărată cu susan (ramazan pidesi).", price: P, unit: "buc", tags: ["turcesc", "susan"] },
  { slug: "lipie-lunga-de-vatra", name: "Lipie lungă de vatră", category: "lipii", photos: ["lipie-lunga-2", "lipie-lunga-1"], description: "Lipie lungă, cu șanțuri adânci și coajă rumenă, de rupt cu mâna.", price: P, unit: "buc", tags: ["turcesc"] },
  { slug: "lipie-subtire", name: "Lipie subțire", category: "lipii", photos: ["lipie-subtire-1"], description: "Lipie subțire și moale, bună de rulat cu orice umplutură.", price: P, unit: "buc", review: true },
  { slug: "pide-cu-branza", name: "Pide cu brânză și măsline", category: "lipii", photos: ["pide-cu-branza-1", "pide-cu-branza-2"], description: "Pide turcească deschisă, cu brânză topită și măsline, coaptă până se rumenește.", price: P, unit: "buc", tags: ["turcesc", "branza"] },

  /* ---------- Covrigi & chifle ---------- */
  { slug: "covrig-impletit", name: "Covrig mare împletit", category: "covrigi", photos: ["covrig-impletit-3", "covrig-impletit-1", "covrig-impletit-2"], description: "Covrig mare, împletit, cu coajă aurie. Simplu, cu chimen sau cu susan.", price: P, unit: "buc", variants: ["Simplu", "Cu chimen", "Cu susan"], tags: ["susan"] },
  { slug: "simit", name: "Simit, covrig turcesc", category: "covrigi", photos: ["covrig-turcesc-1"], description: "Covrigul turcesc rotund, răsucit și acoperit generos cu susan.", price: P, unit: "buc", tags: ["turcesc", "susan"] },
  { slug: "covrig-cu-mac", name: "Covrig cu mac", category: "covrigi", photos: ["covrig-cu-mac-1"], description: "Covrig presărat cu mac, copt până devine lucios și rumen.", price: P, unit: "buc", tags: ["mac"] },
  { slug: "covrigei-cu-mac", name: "Covrigei cu mac", category: "covrigi", photos: ["covrigei-cu-mac-1"], description: "Covrigei mici și crocanți, cu mac. Se vând la kilogram.", price: P, unit: "kg", tags: ["mac"] },
  { slug: "covrigei-cu-susan", name: "Covrigei cu susan", category: "covrigi", photos: ["covrigei-cu-susan-1"], description: "Covrigei mici și crocanți, cu susan. Se vând la kilogram.", price: P, unit: "kg", tags: ["susan"] },
  { slug: "chifla-lunga-cu-susan", name: "Chiflă lungă cu susan", category: "covrigi", photos: ["chifla-glazurata-cu-susan-1"], description: "Chiflă alungită, glazurată și presărată cu susan. Pentru hot-dog sau sandviș.", price: P, unit: "buc", tags: ["susan"] },
  { slug: "chifla-rotunda", name: "Chiflă rotundă", category: "covrigi", photos: ["chifla-rotunda-1"], description: "Chiflă rotundă, glazurată și pufoasă, potrivită pentru burger.", price: P, unit: "buc" },

  /* ---------- Patiserie sărată ---------- */
  { slug: "covrig-moale-cu-cascaval", name: "Covrig moale cu cașcaval", category: "patiserie-sarata", photos: ["patiserie-covrig-cu-cascaval-1", "patiserie-covrig-cu-cascaval-2"], description: "Covrig moale, pufos, cu cașcaval topit și rumenit deasupra.", price: P, unit: "buc", tags: ["branza"] },
  { slug: "foietaj-cu-sunca", name: "Foietaj cu șuncă", category: "patiserie-sarata", photos: ["patiserie-gozleme-1", "patiserie-gozleme-2"], description: "Copt la tavă și tăiat în felii, cu umplutură de șuncă.", price: P, unit: "buc", review: true },
  { slug: "crenvursti-in-aluat", name: "Crenvurști în aluat", category: "patiserie-sarata", photos: ["patiserie-crenvusti-in-aluat-1"], description: "Crenvurști înveliți în aluat pufos și presărați cu susan.", price: P, unit: "buc", tags: ["susan"] },
  { slug: "placinta-din-foi", name: "Plăcintă din foi", category: "patiserie-sarata", photos: ["patiserie-placinta-din-foi-1"], description: "Plăcintă din foi subțiri, în straturi, rumenită la cuptor (tip burek).", price: P, unit: "buc", tags: ["turcesc"], review: true },
  { slug: "placinta-foietaj", name: "Plăcintă foietaj", category: "patiserie-sarata", photos: ["patiserie-placinta-foietaj-1"], description: "Plăcintă pătrată din foietaj, crescută și rumenă.", price: P, unit: "buc", review: true },
  { slug: "rulou-foietaj-cu-branza", name: "Rulou foietaj cu brânză", category: "patiserie-sarata", photos: ["patiserie-rulou-cu-branza-1"], description: "Rulou din foietaj cu brânză, presărat cu semințe.", price: P, unit: "buc", tags: ["branza"], review: true },
  { slug: "pateu-lung-cu-susan", name: "Pateu lung cu susan", category: "patiserie-sarata", photos: ["patiserie-pateu-cu-susan-1"], description: "Pateu alungit, rumen, presărat cu susan.", price: P, unit: "buc", tags: ["susan"], review: true },
  { slug: "pateuri-mici-cu-susan", name: "Pateuri mici cu susan", category: "patiserie-sarata", photos: ["patiserie-pateuri-cu-susan-1"], description: "Pateuri mici și sărate, cu susan. Bune la un platou.", price: P, unit: "kg", tags: ["susan"], review: true },
  { slug: "saratele-cu-mac", name: "Sărățele cu mac", category: "patiserie-sarata", photos: ["patiserie-saratele-cu-mac-2", "patiserie-saratele-cu-mac-1"], description: "Sărățele răsucite din foietaj, cu mac. Crocante, se vând la kilogram.", price: P, unit: "kg", tags: ["mac"] },
  { slug: "pogacele-cu-susan", name: "Pogăcele cu susan", category: "patiserie-sarata", photos: ["patiserie-pogacele-cu-susan-1"], description: "Biscuiți sărați, fragezi, cu susan și chimen negru.", price: P, unit: "kg", tags: ["turcesc", "susan"] },
  { slug: "bilute-cu-susan", name: "Biluțe cu susan", category: "patiserie-sarata", photos: ["patiserie-bilute-cu-susan-1"], description: "Biluțe de aluat tăvălite prin susan, numai bune de ronțăit.", price: P, unit: "kg", tags: ["susan"], review: true },
  { slug: "grisine-cu-susan", name: "Grisine cu susan", category: "patiserie-sarata", photos: ["patiserie-grisine-1", "patiserie-grisine-2"], description: "Grisine subțiri și crocante, cu susan. Se vând la kilogram.", price: P, unit: "kg", tags: ["susan"] },

  /* ---------- Patiserie dulce ---------- */
  { slug: "covrig-moale-cu-ciocolata", name: "Covrig moale cu ciocolată", category: "patiserie-dulce", photos: ["patiserie-covrig-umplut-2", "patiserie-covrig-umplut-1"], description: "Covrig moale, rulat cu umplutură de ciocolată.", price: P, unit: "buc", tags: ["ciocolata"] },
  { slug: "pogace-cu-ciocolata", name: "Pogace cu ciocolată", category: "patiserie-dulce", photos: ["patiserie-pogaca-glazurata-1"], description: "Pogace mare și pufoasă, glazurată și cu susan deasupra, cu ciocolată înăuntru.", price: P, unit: "buc", tags: ["turcesc", "ciocolata", "susan"] },
  { slug: "covrig-moale-glazurat", name: "Covrig moale glazurat", category: "patiserie-dulce", photos: ["patiserie-covrig-glazurat-1"], description: "Covrig moale și pufos, cu glazură lucioasă (tip açma).", price: P, unit: "buc", tags: ["turcesc"], review: true },
  { slug: "corn-cu-fistic", name: "Corn foietaj cu fistic", category: "patiserie-dulce", photos: ["patiserie-corn-cu-fistic-1"], description: "Corn din foietaj, glazurat și presărat cu fistic.", price: P, unit: "buc", tags: ["fistic"] },
  { slug: "corn-glazurat-cu-ciocolata", name: "Corn glazurat cu ciocolată", category: "patiserie-dulce", photos: ["patiserie-corn-glazurat-1"], description: "Corn glazurat cu ciocolată și presărat cu nucă sau fistic.", price: P, unit: "buc", tags: ["ciocolata"], review: true },
  { slug: "croissant-cu-crema-si-fructe", name: "Croissant cu cremă și fructe", category: "patiserie-dulce", photos: ["patiserie-croissant-cu-fructe-1"], description: "Croissant umplut cu cremă și decorat cu fructe proaspete.", price: P, unit: "buc", tags: ["crema", "fructe"] },
  { slug: "gogoasa-cu-crema", name: "Gogoașă cu cremă", category: "patiserie-dulce", photos: ["patiserie-gogoasa-cu-crema-2", "patiserie-gogoasa-cu-crema-1"], description: "Gogoașă pufoasă, umplută cu cremă și pudrată cu zahăr.", price: P, unit: "buc", tags: ["crema"] },
  { slug: "mini-croissante", name: "Mini croissante", category: "patiserie-dulce", photos: ["patiserie-mini-croissant-1"], description: "Cornulețe mici, fragede, din aluat foietat. Se vând la kilogram.", price: P, unit: "kg" },
  { slug: "rulou-cu-nuca", name: "Rulou cu nucă", category: "patiserie-dulce", photos: ["patiserie-rulou-cu-nuca-1"], description: "Rulou dulce cu crustă sfărâmicioasă și umplutură de nucă.", price: P, unit: "buc", tags: ["nuca"], review: true },
  { slug: "rulou-cu-zahar", name: "Rulou dulce cu zahăr", category: "patiserie-dulce", photos: ["patiserie-rulou-cu-zahar-1"], description: "Rulou pufos, cu umplutură dulce și zahăr deasupra.", price: P, unit: "buc", review: true },
  { slug: "rulou-foietaj-cu-fistic", name: "Rulou foietaj cu fistic", category: "patiserie-dulce", photos: ["patiserie-rulou-foietaj-cu-fistic-1", "patiserie-rulou-foietaj-cu-fistic-2"], description: "Rulou din foietaj, glazurat și acoperit cu fistic.", price: P, unit: "buc", tags: ["fistic"] },
  { slug: "rulou-foietaj-glazurat", name: "Rulou foietaj glazurat", category: "patiserie-dulce", photos: ["patiserie-rulou-foietaj-ornat-1", "patiserie-rulou-foietaj-ornat-2"], description: "Rulou din foietaj, glazurat și decorat cu ornamente colorate.", price: P, unit: "buc", review: true },
  { slug: "strudel-cu-mere", name: "Ștrudel cu mere", category: "patiserie-dulce", photos: ["patiserie-strudel-1", "patiserie-strudel-2"], description: "Ștrudel cu umplutură de mere, pudrat cu zahăr.", price: P, unit: "buc", tags: ["fructe"] },

  /* ---------- Baclava & kadaif ---------- */
  { slug: "baclava-cu-fistic", name: "Baclava cu fistic", category: "baclava", photos: ["prajituri-baclava-cu-fistic-1"], description: "Baclava pătrată, din foi subțiri cu fistic, însiropată.", price: P, unit: "kg", tags: ["turcesc", "fistic"] },
  { slug: "baclava-triunghi-cu-fistic", name: "Baclava triunghi cu fistic", category: "baclava", photos: ["prajituri-baclava-triunghi-cu-fistic-1"], description: "Triunghiuri de baclava cu fistic, crocante și însiropate.", price: P, unit: "kg", tags: ["turcesc", "fistic"] },
  { slug: "baclava-rulata-cu-fistic", name: "Baclava rulată cu fistic", category: "baclava", photos: ["prajituri-baclava-rulata-cu-fistic-1"], description: "Rulouri subțiri de baclava, umplute cu fistic.", price: P, unit: "kg", tags: ["turcesc", "fistic"], review: true },
  { slug: "baclava-cu-nuca", name: "Baclava cu nucă", category: "baclava", photos: ["prajituri-baclava-cu-nuca-1"], description: "Baclava triunghiulară cu nucă, însiropată.", price: P, unit: "kg", tags: ["turcesc", "nuca"] },
  { slug: "baclava-clasica", name: "Baclava clasică", category: "baclava", photos: ["prajituri-baclava-clasica-1"], description: "Baclava la tavă, din foi subțiri cu nucă, însiropată.", price: P, unit: "kg", tags: ["turcesc", "nuca"], review: true },
  { slug: "baclava-cu-ciocolata", name: "Baclava cu ciocolată", category: "baclava", photos: ["prajituri-baclava-cu-ciocolata-1"], description: "Baclava cu ciocolată, pentru cei care vor ceva mai dulce.", price: P, unit: "kg", tags: ["turcesc", "ciocolata"] },
  { slug: "baclava-cu-crema", name: "Baclava cu cremă", category: "baclava", photos: ["prajituri-baclava-cu-crema-1"], description: "Baclava umplută cu cremă (tip șobiyet), însiropată.", price: P, unit: "kg", tags: ["turcesc", "crema"], review: true },
  { slug: "baclava-cu-sirop-rosu", name: "Baclava cu sirop roșu", category: "baclava", photos: ["prajituri-baclava-rosie-1"], description: "Baclava însiropată, cu sirop roșu aromat.", price: P, unit: "kg", tags: ["turcesc"], review: true },
  { slug: "kadaif", name: "Kadaif", category: "baclava", photos: ["prajituri-kadaif-1"], description: "Desert turcesc din fire subțiri de aluat, rumenite și însiropate.", price: P, unit: "kg", tags: ["turcesc"] },

  /* ---------- Prăjituri ---------- */
  { slug: "ecler-cu-ciocolata", name: "Ecler cu ciocolată", category: "prajituri", photos: ["prajituri-ecler-2", "prajituri-ecler-1"], description: "Ecler umplut cu cremă și glazurat cu ciocolată.", price: P, unit: "buc", tags: ["ciocolata", "crema"] },
  { slug: "choux-cu-frisca", name: "Choux cu frișcă", category: "prajituri", photos: ["prajituri-choux-cu-frisca-1", "prajituri-choux-cu-frisca-2"], description: "Choux pufos umplut cu frișcă și gem.", price: P, unit: "buc", tags: ["crema"] },
  { slug: "tarta-cu-fructe", name: "Tartă cu fructe", category: "prajituri", photos: ["prajituri-tarte-cu-fructe-1"], description: "Tartă fragedă cu cremă și fructe proaspete.", price: P, unit: "buc", tags: ["fructe", "crema"] },
  { slug: "cremsnit", name: "Cremșnit", category: "prajituri", photos: ["prajituri-cremsnit-1"], description: "Foietaj crocant cu strat gros de cremă.", price: P, unit: "buc", tags: ["crema"], review: true },
  { slug: "felie-de-tort", name: "Felie de tort", category: "prajituri", photos: ["prajituri-felie-tort-2", "prajituri-felie-tort-1"], description: "Felie de tort cu cremă și decor de ciocolată.", price: P, unit: "buc", tags: ["ciocolata", "crema"] },
  { slug: "mini-tort-cu-fructe", name: "Mini tort cu fructe", category: "prajituri", photos: ["prajituri-mini-tort-cu-fructe-2", "prajituri-mini-tort-cu-fructe-1"], description: "Mini tort cu frișcă, fructe proaspete și ciocolată.", price: P, unit: "buc", tags: ["fructe", "ciocolata"] },
  { slug: "mini-tort-glazurat", name: "Mini tort glazurat", category: "prajituri", photos: ["prajituri-mini-tort-glazurat-2", "prajituri-mini-tort-glazurat-1"], description: "Mini tort de mousse cu glazură lucioasă și decor de ciocolată.", price: P, unit: "buc", review: true },
  { slug: "mini-tort-rosu", name: "Mini tort roșu", category: "prajituri", photos: ["prajituri-mini-tort-rosu-1"], description: "Mini tort de mousse cu glazură roșie, lucioasă.", price: P, unit: "buc", review: true },
  { slug: "prajitura-cu-caramel", name: "Prăjitură cu caramel", category: "prajituri", photos: ["prajituri-prajitura-cu-caramel-1"], description: "Prăjitură cu blat și glazură de caramel.", price: P, unit: "buc", review: true },
  { slug: "prajitura-cu-crema", name: "Prăjitură cu cremă", category: "prajituri", photos: ["prajituri-prajitura-cu-crema-1"], description: "Prăjitură cu blat, cremă și crustă sfărâmicioasă.", price: P, unit: "buc", tags: ["crema"], review: true },
  { slug: "prajitura-cu-fructe", name: "Prăjitură cu fructe", category: "prajituri", photos: ["prajituri-prajitura-cu-fructe-1"], description: "Felie de prăjitură cu frișcă și fructe.", price: P, unit: "buc", tags: ["fructe"] },

  /* ---------- Fursecuri & cornulețe ---------- */
  { slug: "fursecuri-cu-ciocolata", name: "Fursecuri cu ciocolată", category: "fursecuri", photos: ["prajituri-fursecuri-cu-ciocolata-1", "prajituri-fursecuri-cu-ciocolata-2", "prajituri-fursecuri-cu-ciocolata-3"], description: "Fursecuri cu bucăți de ciocolată, în mai multe feluri.", price: P, unit: "kg", tags: ["ciocolata"] },
  { slug: "fursecuri-cu-nuca", name: "Fursecuri cu nucă", category: "fursecuri", photos: ["prajituri-fursecuri-cu-nuca-1"], description: "Fursecuri fragede cu nucă.", price: P, unit: "kg", tags: ["nuca"] },
  { slug: "fursecuri-cu-stafide", name: "Fursecuri cu stafide", category: "fursecuri", photos: ["prajituri-fursecuri-cu-stafide-1"], description: "Fursecuri cu stafide, ca la bunica.", price: P, unit: "kg", tags: ["fructe"] },
  { slug: "fursecuri-cu-zahar", name: "Fursecuri crăpate cu zahăr", category: "fursecuri", photos: ["prajituri-fursecuri-cu-zahar-1"], description: "Fursecuri moi, crăpate la copt și tăvălite prin zahăr.", price: P, unit: "kg", review: true },
  { slug: "fursecuri-fragede", name: "Fursecuri fragede", category: "fursecuri", photos: ["prajituri-fursecuri-fragede-1"], description: "Fursecuri care se topesc în gură, pudrate cu zahăr (tip kurabiye).", price: P, unit: "kg", tags: ["turcesc"] },
  { slug: "cornulete", name: "Cornulețe cu zahăr pudră", category: "fursecuri", photos: ["prajituri-cornulete-1"], description: "Cornulețe fragede, pudrate cu zahăr.", price: P, unit: "kg" },
  { slug: "cornulete-cu-gem", name: "Cornulețe cu gem", category: "fursecuri", photos: ["prajituri-cornulete-cu-gem-1"], description: "Cornulețe fragede umplute cu gem.", price: P, unit: "kg", tags: ["fructe"] },
];

/* Atmosphere photos (no people, as agreed): oven, dough, shop window. */
export const ATELIER_PHOTOS = ["atelier-3", "atelier-2", "atelier-5", "atelier-6", "atelier-7", "atelier-9", "atelier-4", "atelier-8"] as const;
export const VITRINA_PHOTOS = ["paini-asortate-1", "paini-asortate-4", "vitrina-2","vitrina-3", "vitrina-4", "vitrina-5", "vitrina-6", "vitrina-7", "vitrina-8", "vitrina-9"] as const;

/* ---------- Helpers ---------- */

export const photoSrc = (name: string) => `/selectate-website/brutarie-${name}.webp`;

/** Every photo is 2000 × 1333, except this one (portrait). */
export const photoSize = (name: string) => (name === "patiserie-saratele-cu-mac-1" ? { width: 1333, height: 2000 } : { width: 2000, height: 1333 });

export const productHref = (slug: string) => `/produse/${slug}`;

export const categoryById = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const productsIn = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id);

/** Step for the quantity: 1 piece, or half a kilogram. */
export const unitStep = (unit: Unit) => (unit === "kg" ? 0.5 : 1);

export const unitLabel = (unit: Unit) => (unit === "kg" ? "kg" : "buc");

/** "1 RON", "2,50 RON". Prices are kept in bani so sums never drift. */
export function ron(bani: number) {
  const value = Math.round(bani) / 100;
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2).replace(".", ",");
  return `${text} RON`;
}

/** "3 buc", "1,5 kg". */
export function qtyLabel(qty: number, unit: Unit) {
  const n = Number.isInteger(qty) ? String(qty) : String(qty).replace(".", ",");
  return `${n} ${unitLabel(unit)}`;
}

/** Lowercase, without diacritics: "Pâine cu maia" -> "paine cu maia". */
export const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

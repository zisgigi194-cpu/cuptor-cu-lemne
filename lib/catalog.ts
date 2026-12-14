/*
 * The real catalog of Cuptor cu Lemne, built from the shop photos in
 * public/selectate-website (one product per item, several photos each).
 *
 * Prices are in bani (500 = 5 RON). Listed products have the owner's prices,
 * so PRICES_FINAL is on and those prices go into Google's structured data.
 *
 * `hidden: true` keeps a card out of the shop: no price yet, or no photo that
 * is actually this product. The list lives in docs/produse-de-verificat.md.
 * `featured: true` draws a gold ring (the turtas, and covrig la șir).
 */

export const PRICES_FINAL = true;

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
  | "fursecuri"
  | "colaci";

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
  /** Not for sale yet: missing price, or the photo would show a different product. */
  hidden?: boolean;
  /** Gold ring on the card. The owner asked for these to sit forward. */
  featured?: boolean;
  /** A basket holding this can be sent below MIN_ORDER (the funeral set, 45 lei). */
  noMinimum?: boolean;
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
  /** Every product on this shelf is made in-house, not bought in. */
  house?: boolean;
};

export const CATEGORIES: readonly Category[] = [
  { id: "paine", label: "Pâine", accent: "de pe vatră", blurb: "Pâine cu maia, cu semințe, neagră și cu cartofi, coaptă zilnic.", taste: "sarat", cover: "paini-asortate-3" },
  { id: "baghete", label: "Baghete & chifle", accent: "crocante", blurb: "Baghete, ciabatta, franzele și chifle, cu coajă subțire.", taste: "sarat", cover: "ciabatta-cu-masline-2" },
  { id: "lipii", label: "Lipii", accent: "turcești", blurb: "Lipii turcești cu susan, lavaş și lipie cu mozzarella.", taste: "sarat", cover: "lipii-asortate-2" },
  { id: "covrigi", label: "Covrigi", accent: "calzi", blurb: "Covrig la șir, covrig brașovean și simit.", taste: "sarat", cover: "covrig-impletit-3" },
  { id: "patiserie-sarata", label: "Patiserie sărată", accent: "pentru drum", blurb: "Turte, achma, covridog, suberek, saleuri și fursecuri sărate.", taste: "sarat", cover: "patiserie-covrig-cu-cascaval-2" },
  { id: "patiserie-dulce", label: "Patiserie dulce", accent: "la cafea", blurb: "Cornuri, palmieri, ștrudel, gogoși și covrig cu Nutella.", taste: "dulce", cover: "patiserie-rulou-foietaj-cu-fistic-1" },
  { id: "baclava", label: "Baclava & sarailie", accent: "cu sirop", blurb: "Baclava clasică, șobiyet și sarailie, făcute în casă. Fistic, nucă, lapte sau vișine.", taste: "dulce", cover: "prajituri-baclava-cu-fistic-1", house: true },
  { id: "prajituri", label: "Prăjituri", accent: "de cofetărie", blurb: "Eclere, savarine, cremșnit, amandină și diplomat, făcute în casă.", taste: "dulce", cover: "prajituri-mini-tort-cu-fructe-2", house: true },
  { id: "fursecuri", label: "Fursecuri & cornulețe", accent: "la kilogram", blurb: "Semilune cu nucă, fursecuri cu susan și mini biscuiți, făcute în casă, la kilogram.", taste: "dulce", cover: "prajituri-fursecuri-cu-zahar-1", house: true },
  { id: "colaci", label: "Colaci de pomană", accent: "pentru cei dragi", blurb: "Colac cap de femeie sau de bărbat, prescură și arhanghel, pentru înmormântare și pomeni. Bucata sau pachetul întreg.", taste: "dulce", cover: "colaci-pachet-1" },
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

export const PRODUCTS: readonly Product[] = [
  /* ---------- Pâine ---------- */
  { slug: "paine-cu-maia", name: "Pâine cu maia mică", category: "paine", photos: ["paine-cu-maia-1", "paine-cu-maia-2"], description: "Pâine mică cu maia, rotundă, cu coaja crăpată în cuptor și miez aerat.", price: 500, unit: "buc" },
  { slug: "paine-taraneasca", name: "Pâine cu semințe", category: "paine", photos: ["paine-lunga-1", "paine-lunga-3", "paine-lunga-2"], description: "Pâine lungă cu semințe, crestată, cu coajă rumenă.", price: 500, unit: "buc" },
  { slug: "paine-rasucita", name: "Pâine cu maia răsucită", category: "paine", photos: ["paine-rasucita-1", "paine-rasucita-2", "paine-rasucita-3"], description: "Pâine cu maia, împletită și răsucită înainte de copt, cu coaja lucioasă.", price: 500, unit: "buc" },
  { slug: "paine-floare-cu-susan", name: "Floare mică", category: "paine", photos: ["paine-floare-cu-susan-1", "paine-floare-cu-susan-2"], description: "Chifle lipite într-o floare mică. Se rupe bucată cu bucată.", price: 400, unit: "buc" },
  /* Same flower photos would sell the large one at another price. Held until there is its own picture. */
  { slug: "floare-mare", name: "Floare mare cu susan", category: "paine", photos: ["paine-floare-cu-susan-1"], description: "Floare mare, cu susan inclus. 8 lei bucata.", price: 800, unit: "buc", tags: ["susan"], hidden: true },
  { slug: "paine-alba-in-forma", name: "Tavă mare", category: "paine", photos: ["paine-alba-in-forma-2"], description: "Pâine albă de tavă, simplă sau cu susan, bună de feliat.", price: 600, unit: "buc", variants: ["Simplă", "Cu susan"], tags: ["susan"] },
  { slug: "tava-mica", name: "Tavă mică", category: "paine", photos: ["paine-alba-in-forma-1"], description: "Pâine albă de tavă, mai mică, cât pentru o masă.", price: 400, unit: "buc" },
  { slug: "paine-bruna", name: "Pâine neagră", category: "paine", photos: ["paine-bruna-1", "paine-bruna-2"], description: "Pâine neagră, cu gust mai intens și coajă fermă.", price: 500, unit: "buc" },
  { slug: "paine-cu-malai", name: "Pâine cu mălai", category: "paine", photos: ["paine-cu-malai-1"], description: "Pâine rotundă cu coajă galbenă de mălai, crăpată frumos în cuptor.", price: 600, unit: "buc" },
  { slug: "paine-rotunda-tavalita", name: "Pâine cu cartofi mică", category: "paine", photos: ["paine-rotunda-tavalita-1"], description: "Pâine mică cu cartofi, tăvălită prin mălai înainte de copt.", price: 500, unit: "buc" },
  /* No photo of the large potato loaf. The round white one is the 5 lei potato bread. */
  { slug: "paine-cartofi-mare", name: "Pâine cu cartofi mare", category: "paine", photos: [], description: "Pâine mare cu cartofi. 10 lei bucata.", price: 1000, unit: "buc", hidden: true },
  { slug: "paine-ovala-crestata", name: "Pâine durum", category: "paine", photos: ["paine-ovala-crestata-2", "paine-ovala-crestata-1"], description: "Pâine durum, ovală, pudrată cu făină și crestată adânc.", price: 500, unit: "buc" },
  { slug: "paine-rotunda-alba", name: "Pâine cu cartofi", category: "paine", photos: ["paine-rotunda-alba-1", "paine-rotunda-alba-2"], description: "Pâine rotundă cu cartofi, coajă deschisă și crestătură în cruce.", price: 500, unit: "buc" },
  { slug: "paine-de-casa", name: "Pâine cu secară", category: "paine", photos: ["paine-rotunda-crestata-1", "paine-rotunda-crestata-2"], description: "Pâine cu secară, rotundă, cu coaja lucioasă și rumenă.", price: 500, unit: "buc" },

  /* ---------- Baghete & chifle ---------- */
  /* First in the shelf once a price arrives. It sells, so it stays at the front of the list. */
  { slug: "franzela-alba", name: "Franzelă albă", category: "baghete", photos: ["franzela-alba-1"], description: "Franzelă scurtă, albă, cu o crestătură pe diagonală.", price: 0, unit: "buc", hidden: true },
  { slug: "franzela-rustica", name: "Franzelă rustică", category: "baghete", photos: ["franzela-rustica-1", "franzela-rustica-2"], description: "Franzelă scurtă, cu coajă rumenă și o singură crestătură.", price: 300, unit: "buc" },
  { slug: "bagheta-cu-susan", name: "Baghetă simplă", category: "baghete", photos: ["bagheta-cu-susan-1", "bagheta-cu-susan-2"], description: "Baghetă lungă, crocantă, coaptă pe vatră.", price: 400, unit: "buc" },
  { slug: "bagheta-rustica", name: "Baghetă cu ceapă", category: "baghete", photos: ["bagheta-rustica-2", "bagheta-rustica-1"], description: "Baghetă cu ceapă, coajă rumenă și miez aerat.", price: 500, unit: "buc" },
  { slug: "ciabatta", name: "Mini ciabatta", category: "baghete", photos: ["ciabatta-1", "ciabatta-2"], description: "Ciabatta mică, cu miez aerat și coajă subțire, pudrată cu făină.", price: 200, unit: "buc" },
  { slug: "ciabatta-mare", name: "Ciabatta mare", category: "baghete", photos: ["ciabatta-3", "ciabatta-4"], description: "Ciabatta lungă, cu miez aerat și coajă pudrată cu făină.", price: 500, unit: "buc" },
  { slug: "ciabatta-cu-masline", name: "Ciabatta cu măsline", category: "baghete", photos: ["ciabatta-cu-masline-2", "ciabatta-cu-masline-1"], description: "Ciabatta cu bucăți de măsline în aluat. Bună simplă sau la un platou.", price: 500, unit: "buc" },
  { slug: "paine-rotunda-mica", name: "Chiflă", category: "baghete", photos: ["paine-rotunda-mica-1", "paine-rotunda-mica-2"], description: "Chiflă rotundă, pudrată cu făină.", price: 150, unit: "buc" },
  { slug: "paine-turceasca", name: "Mini baghetă", category: "baghete", photos: ["paine-turceasca-2", "paine-turceasca-3", "paine-turceasca-1"], description: "Mini baghetă albă, cu coajă subțire și miez pufos.", price: 150, unit: "buc" },
  { slug: "sandvis-in-bagheta", name: "Sandviș în baghetă", category: "baghete", photos: ["sandvis-bagheta-1"], description: "Baghetă proaspătă, umplută și cu salată verde.", price: 0, unit: "buc", hidden: true },

  /* ---------- Lipii ---------- */
  { slug: "lipie-turceasca-cu-susan", name: "Lipie turcească cu susan", category: "lipii", photos: ["lipie-turceasca-1", "lipie-turceasca-2", "lipie-turceasca-3"], description: "Lipie rotundă, crestată în romburi și presărată cu susan.", price: 400, unit: "buc", tags: ["turcesc", "susan"] },
  /* The three photos are the same size of pide. A second card at 6 lei waits for its own picture. */
  { slug: "lipie-turceasca-mare", name: "Lipie turcească mare", category: "lipii", photos: [], description: "Lipie turcească mare, cu susan. 6 lei bucata.", price: 600, unit: "buc", tags: ["turcesc", "susan"], hidden: true },
  { slug: "lipie-lunga-de-vatra", name: "Lipie lavaş", category: "lipii", photos: ["lipie-lunga-2", "lipie-lunga-1", "lipie-subtire-1"], description: "Lipie lavaş, lungă, cu șanțuri adânci, de rupt cu mâna.", price: 600, unit: "buc", tags: ["turcesc"] },
  { slug: "pide-cu-branza", name: "Lipie cu mozzarella și măsline", category: "lipii", photos: ["pide-cu-branza-1", "pide-cu-branza-2"], description: "Lipie cu mozzarella și măsline, coaptă până se rumenește.", price: 600, unit: "buc", tags: ["turcesc", "branza"] },

  /* ---------- Covrigi ---------- */
  { slug: "covrig-cu-mac", name: "Covrig la șir", category: "covrigi", photos: ["covrig-la-sir-1", "covrig-la-sir-2", "covrig-cu-mac-1"], description: "Covrigi mari, copți la șir, cu mac. Se vând la bucată.", price: 1500, unit: "buc", tags: ["mac"], featured: true },
  { slug: "covrig-impletit", name: "Covrig brașovean", category: "covrigi", photos: ["covrig-impletit-3", "covrig-impletit-1", "covrig-impletit-2", "covrigei-cu-mac-1"], description: "Covrig brașovean. Mac și sare, cașcaval vegetal, susan sau miez de floarea-soarelui.", price: 250, unit: "buc", variants: ["Mac și sare", "Cașcaval vegetal", "Semințe de susan", "Miez de floarea-soarelui"], tags: ["susan", "mac"] },
  { slug: "simit", name: "Simit, covrig turcesc", category: "covrigi", photos: ["covrig-turcesc-1", "covrigei-cu-susan-1"], description: "Covrigul turcesc rotund, răsucit și acoperit cu susan.", price: 500, unit: "buc", tags: ["turcesc", "susan"] },

  /* ---------- Patiserie sărată ---------- */
  { slug: "foietaj-cu-sunca", name: "Turtă cu șuncă și cașcaval", category: "patiserie-sarata", photos: ["patiserie-gozleme-1", "patiserie-gozleme-2"], description: "Turtă moale, cu șuncă și cașcaval.", price: 800, unit: "buc", tags: ["branza"], featured: true },
  { slug: "turta-branza-marar", name: "Turtă cu brânză și mărar", category: "patiserie-sarata", photos: ["patiserie-gozleme-1", "patiserie-gozleme-2"], description: "Turtă moale, cu brânză și mărar.", price: 600, unit: "buc", tags: ["branza"], featured: true },
  { slug: "turta-branza-cascaval", name: "Turtă cu brânză și cașcaval", category: "patiserie-sarata", photos: ["patiserie-gozleme-2", "patiserie-gozleme-1"], description: "Turtă moale, cu brânză și cașcaval.", price: 700, unit: "buc", tags: ["branza"], featured: true },
  { slug: "covrig-moale-cu-cascaval", name: "Achma cu cașcaval", category: "patiserie-sarata", photos: ["patiserie-covrig-cu-cascaval-2", "patiserie-covrig-cu-cascaval-1"], description: "Achma pufoasă, cu cașcaval rumenit deasupra.", price: 500, unit: "buc", tags: ["branza"] },
  { slug: "crenvursti-in-aluat", name: "Covridog", category: "patiserie-sarata", photos: ["patiserie-crenvusti-in-aluat-1"], description: "Covridog: crenvurșt în aluat pufos, presărat cu susan.", price: 600, unit: "buc", tags: ["susan"] },
  { slug: "pogace-cu-ciocolata", name: "Pogace cu brânză și mărar", category: "patiserie-sarata", photos: ["patiserie-pogaca-glazurata-1"], description: "Pogace pufoasă, cu brânză și mărar.", price: 600, unit: "buc", tags: ["branza"] },
  { slug: "placinta-din-foi", name: "Suberek", category: "patiserie-sarata", photos: ["patiserie-placinta-din-foi-1"], description: "Suberek, plăcintă din foi subțiri, în straturi. Se vinde la kilogram.", price: 6000, unit: "kg", tags: ["turcesc"] },
  { slug: "placinta-foietaj", name: "Merdenea", category: "patiserie-sarata", photos: ["patiserie-placinta-foietaj-1"], description: "Merdenea din foietaj, pătrată, crescută și rumenă.", price: 600, unit: "buc" },
  { slug: "rulou-foietaj-cu-branza", name: "Ștrudel cu brânză sărată", category: "patiserie-sarata", photos: ["patiserie-rulou-cu-branza-1"], description: "Ștrudel cu brânză sărată, din foietaj.", price: 600, unit: "buc", tags: ["branza"] },
  { slug: "pateuri-mici-cu-susan", name: "Mini pateuri cu ciuperci și brânză", category: "patiserie-sarata", photos: ["patiserie-pateuri-cu-susan-1", "patiserie-mini-croissant-1"], description: "Mini pateuri cu ciuperci și brânză sărată. Se vând la kilogram.", price: 7000, unit: "kg", tags: ["branza"] },
  { slug: "saratele-cu-mac", name: "Saleuri cu mac și susan", category: "patiserie-sarata", photos: ["patiserie-saratele-cu-mac-2", "patiserie-saratele-cu-mac-1"], description: "Saleuri cu mac și susan, crocante. Se vând la kilogram.", price: 7000, unit: "kg", tags: ["mac", "susan"] },
  { slug: "pateu-lung-cu-susan", name: "Fursecuri sărate", category: "patiserie-sarata", photos: ["patiserie-pateu-cu-susan-1", "patiserie-pogacele-cu-susan-1", "patiserie-grisine-1", "patiserie-grisine-2", "patiserie-bilute-cu-susan-1"], description: "Fursecuri sărate cu susan: batoane, pogăcele, grisine și biluțe. Se vând la kilogram.", price: 7000, unit: "kg", tags: ["susan"] },

  /* ---------- Patiserie dulce ---------- */
  { slug: "covrig-moale-cu-ciocolata", name: "Covrig cu Nutella", category: "patiserie-dulce", photos: ["patiserie-covrig-umplut-2", "patiserie-covrig-umplut-1", "patiserie-covrig-glazurat-1"], description: "Covrig moale, umplut cu Nutella.", price: 600, unit: "buc", tags: ["ciocolata"] },
  { slug: "corn-cu-fistic", name: "Corn cu ciocolată", category: "patiserie-dulce", photos: ["patiserie-corn-cu-fistic-1"], description: "Corn din foietaj, cu ciocolată.", price: 700, unit: "buc", tags: ["ciocolata"] },
  { slug: "corn-glazurat-cu-ciocolata", name: "Corn glazurat", category: "patiserie-dulce", photos: ["patiserie-corn-glazurat-1"], description: "Corn din foietaj, glazurat. Cu ciocolată în interior, sau cu fistic și vanilie.", price: 1200, unit: "buc", variants: ["Ciocolată, cu ciocolată în interior", "Fistic, cu vanilie în interior"], tags: ["ciocolata", "fistic"] },
  { slug: "croissant-cu-crema-si-fructe", name: "Corn cu cremă de vanilie, fructe și ciocolată", category: "patiserie-dulce", photos: ["patiserie-croissant-cu-fructe-1"], description: "Corn cu cremă de vanilie, fructe și ciocolată.", price: 1200, unit: "buc", tags: ["crema", "fructe", "ciocolata"] },
  { slug: "gogoasa-cu-crema", name: "Gogoașă", category: "patiserie-dulce", photos: ["patiserie-gogoasa-cu-crema-2", "patiserie-gogoasa-cu-crema-1"], description: "Gogoașă pudrată cu zahăr. Cu vanilie sau cu ciocolată.", price: 500, unit: "buc", variants: ["Cu vanilie", "Cu ciocolată"], tags: ["crema", "ciocolata"] },
  { slug: "rulou-cu-zahar", name: "Potcoavă cu nucă", category: "patiserie-dulce", photos: ["patiserie-rulou-cu-zahar-1"], description: "Potcoavă pufoasă, cu umplutură de nucă.", price: 800, unit: "buc", tags: ["nuca"] },
  /* The donut photos are square and sugared, not the braided plain one. */
  { slug: "gogoasa-simpla", name: "Gogoașă simplă împletită", category: "patiserie-dulce", photos: [], description: "Gogoașă simplă, împletită. 3 lei bucata.", price: 300, unit: "buc", hidden: true },
  { slug: "rulou-foietaj-cu-fistic", name: "Palmier cu vanilie și ciocolată", category: "patiserie-dulce", photos: ["patiserie-rulou-foietaj-cu-fistic-1", "patiserie-rulou-foietaj-cu-fistic-2", "patiserie-rulou-foietaj-ornat-1", "patiserie-rulou-foietaj-ornat-2"], description: "Palmier din foietaj, cu vanilie și ciocolată. Mărime mare sau mică.", price: 800, unit: "buc", variants: ["Mare", "Mică"], tags: ["ciocolata"] },
  { slug: "strudel-cu-mere", name: "Ștrudel", category: "patiserie-dulce", photos: ["patiserie-strudel-1", "patiserie-strudel-2", "patiserie-rulou-cu-nuca-1"], description: "Ștrudel. Cu mere, cu dovleac sau cu brânză dulce.", price: 600, unit: "buc", variants: ["Cu mere", "Cu dovleac", "Cu brânză dulce"], tags: ["fructe"] },

  /* Muffins from the shop window. Not in the price list yet. */
  { slug: "briose", name: "Brioșe", category: "patiserie-dulce", photos: ["patiserie-briose-1"], description: "Brioșe pufoase, cu ciocolată sau cu alune, în coșulețe de hârtie.", price: 0, unit: "buc", tags: ["ciocolata"], hidden: true },

  /* ---------- Baclava & sarailie ---------- */
  { slug: "baclava-cu-fistic", name: "Baclava clasică pătrată cu fistic", category: "baclava", photos: ["prajituri-baclava-cu-fistic-1"], description: "Baclava clasică, pătrată, din foi subțiri cu fistic, însiropată.", price: 9000, unit: "kg", tags: ["turcesc", "fistic"] },
  { slug: "baclava-clasica", name: "Baclava clasică pătrată cu nucă", category: "baclava", photos: ["prajituri-baclava-clasica-1"], description: "Baclava clasică, pătrată, din foi subțiri cu nucă, însiropată.", price: 7000, unit: "kg", tags: ["turcesc", "nuca"] },
  { slug: "baclava-triunghi-cu-fistic", name: "Șobiyet cu fistic", category: "baclava", photos: ["prajituri-baclava-triunghi-cu-fistic-1"], description: "Șobiyet triunghiular cu fistic, crocant și însiropat.", price: 9000, unit: "kg", tags: ["turcesc", "fistic"] },
  { slug: "baclava-cu-nuca", name: "Șobiyet cu nucă", category: "baclava", photos: ["prajituri-baclava-cu-nuca-1"], description: "Șobiyet triunghiular cu nucă, însiropat.", price: 7000, unit: "kg", tags: ["turcesc", "nuca"] },
  { slug: "kadaif", name: "Sarailie cu fistic", category: "baclava", photos: ["prajituri-kadaif-1", "prajituri-baclava-rulata-cu-fistic-1"], description: "Sarailie rulată, cu fistic, însiropată.", price: 9000, unit: "kg", tags: ["turcesc", "fistic"] },
  /* The sarailie photo is pistachio. Walnut stays off the shelf until it has its own picture. */
  { slug: "sarailie-cu-nuca", name: "Sarailie cu nucă", category: "baclava", photos: [], description: "Sarailie rulată, cu nucă. 70 lei kilogramul.", price: 7000, unit: "kg", tags: ["turcesc", "nuca"], hidden: true },
  { slug: "baclava-cu-ciocolata", name: "Baclava cu ciocolată", category: "baclava", photos: ["prajituri-baclava-cu-ciocolata-1"], description: "Baclava cu ciocolată.", price: 0, unit: "kg", tags: ["turcesc", "ciocolata"], hidden: true },
  { slug: "baclava-cu-crema", name: "Baclava cu lapte", category: "baclava", photos: ["prajituri-baclava-cu-crema-1"], description: "Baclava cu lapte, însiropată.", price: 12000, unit: "kg", tags: ["turcesc", "crema"] },
  { slug: "baclava-cu-sirop-rosu", name: "Baclava cu vișine", category: "baclava", photos: ["prajituri-baclava-rosie-1"], description: "Baclava cu vișine, însiropată.", price: 7000, unit: "kg", tags: ["turcesc", "fructe"] },

  /* ---------- Prăjituri (toate făcute la noi) ---------- */
  { slug: "ecler-cu-ciocolata", name: "Ecler", category: "prajituri", photos: ["prajituri-ecler-2", "prajituri-ecler-1"], description: "Ecler umplut. Cu ciocolată, vanilie sau frișcă.", price: 1500, unit: "buc", variants: ["Cu ciocolată", "Cu vanilie", "Cu frișcă"], tags: ["ciocolata", "crema"] },
  { slug: "choux-cu-frisca", name: "Savarine", category: "prajituri", photos: ["prajituri-choux-cu-frisca-1", "prajituri-choux-cu-frisca-2"], description: "Savarine mini. Se vând la kilogram.", price: 10000, unit: "kg", tags: ["crema"] },
  { slug: "cremsnit", name: "Cremșnit", category: "prajituri", photos: ["prajituri-cremsnit-1"], description: "Cremșnit făcut în casă: foietaj crocant și un strat gros de cremă.", price: 900, unit: "buc", tags: ["crema"] },
  { slug: "felie-de-tort", name: "Felie de tort asortată", category: "prajituri", photos: ["prajituri-felie-tort-2", "prajituri-felie-tort-1"], description: "Felii de tort și prăjituri asortate: fructe, Oreo, diplomat, felie de lapte.", price: 0, unit: "buc", tags: ["fructe", "crema"], hidden: true },
  { slug: "mini-tort-cu-fructe", name: "Mini tort", category: "prajituri", photos: ["prajituri-mini-tort-cu-fructe-2", "prajituri-mini-tort-cu-fructe-1", "prajituri-mini-tort-glazurat-2", "prajituri-mini-tort-glazurat-1", "prajituri-mini-tort-rosu-1"], description: "Mini tort. Cu fructe, glazură de ciocolată albă sau glazură roșie.", price: 1700, unit: "buc", variants: ["Cu fructe", "Glazură de ciocolată albă", "Glazură roșie"], tags: ["fructe", "ciocolata"] },
  { slug: "prajitura-cu-caramel", name: "Amandină", category: "prajituri", photos: ["prajituri-prajitura-cu-caramel-1"], description: "Amandină, cu blat și glazură.", price: 1500, unit: "buc", tags: ["ciocolata"] },
  { slug: "prajitura-cu-fructe", name: "Diplomat", category: "prajituri", photos: ["prajituri-prajitura-cu-fructe-1"], description: "Diplomat, cu frișcă și fructe.", price: 1500, unit: "buc", tags: ["fructe", "crema"] },
  { slug: "prajitura-cu-crema", name: "Prăjitură cu morcov, vanilie și nucă", category: "prajituri", photos: ["prajituri-prajitura-cu-crema-1"], description: "Prăjitură cu morcov, vanilie și nucă, făcută în casă.", price: 1500, unit: "buc", tags: ["nuca", "crema"] },
  { slug: "tarta-cu-fructe", name: "Tartă cu fructe", category: "prajituri", photos: ["prajituri-tarte-cu-fructe-1"], description: "Tartă fragedă cu cremă și fructe proaspete.", price: 0, unit: "buc", tags: ["fructe", "crema"], hidden: true },

  /* ---------- Fursecuri ---------- */
  { slug: "cornulete", name: "Semilună cu multă nucă", category: "fursecuri", photos: ["prajituri-cornulete-1"], description: "Cornulețe semilună, fragede, cu multă nucă, pudrate cu zahăr și făcute în casă. Se vând la kilogram.", price: 7000, unit: "kg", tags: ["nuca"] },
  { slug: "fursecuri-cu-zahar", name: "Fursecuri cu susan dulci", category: "fursecuri", photos: ["prajituri-fursecuri-cu-zahar-1"], description: "Fursecuri dulci, acoperite cu susan. Se vând la kilogram.", price: 7000, unit: "kg", tags: ["susan"] },
  { slug: "fursecuri-fragede", name: "Mini biscuiți", category: "fursecuri", photos: ["prajituri-fursecuri-fragede-1"], description: "Mini biscuiți fragezi. Se vând la kilogram.", price: 7000, unit: "kg" },
  /* Not named in the price list. Off the shelf until the owner prices them. */
  { slug: "fursecuri-cu-ciocolata", name: "Fursecuri cu ciocolată", category: "fursecuri", photos: ["prajituri-fursecuri-cu-ciocolata-1", "prajituri-fursecuri-cu-ciocolata-2", "prajituri-fursecuri-cu-ciocolata-3"], description: "Fursecuri cu bucăți de ciocolată.", price: 0, unit: "kg", tags: ["ciocolata"], hidden: true },
  { slug: "fursecuri-cu-nuca", name: "Fursecuri cu nucă", category: "fursecuri", photos: ["prajituri-fursecuri-cu-nuca-1"], description: "Fursecuri fragede cu nucă.", price: 0, unit: "kg", tags: ["nuca"], hidden: true },
  { slug: "fursecuri-cu-stafide", name: "Fursecuri cu stafide", category: "fursecuri", photos: ["prajituri-fursecuri-cu-stafide-1"], description: "Fursecuri cu stafide.", price: 0, unit: "kg", tags: ["fructe"], hidden: true },
  { slug: "cornulete-cu-gem", name: "Cornulețe cu gem", category: "fursecuri", photos: ["prajituri-cornulete-cu-gem-1"], description: "Cornulețe fragede umplute cu gem.", price: 0, unit: "kg", tags: ["fructe"], hidden: true },

  /* ---------- Colaci de pomană ---------- */
  /* Each piece 15 lei; the set (one colac cap, prescură, arhanghel) 45 lei. */
  { slug: "pachet-inmormantare", name: "Pachet pentru înmormântare", category: "colaci", photos: ["colaci-pachet-1", "colac-cap-femeie-1", "colac-cap-barbat-1", "colac-arhanghel-1"], description: "Setul întreg: colac cap (de femeie sau de bărbat), prescură și arhanghel. 45 lei pachetul, față de 15 lei bucata.", price: 4500, unit: "buc", variants: ["Cu colac cap de femeie", "Cu colac cap de bărbat"], featured: true, noMinimum: true },
  { slug: "colac-cap-femeie", name: "Colac cap de femeie", category: "colaci", photos: ["colac-cap-femeie-1", "colaci-pachet-1"], description: "Colac rotund, cu marginea răsucită și volute în mijloc. Se dă la înmormântare și la pomeni.", price: 1500, unit: "buc" },
  { slug: "colac-cap-barbat", name: "Colac cap de bărbat", category: "colaci", photos: ["colac-cap-barbat-1", "colaci-pachet-1"], description: "Colac rotund, cu marginea răsucită și bobițe rotunde în mijloc. Se dă la înmormântare și la pomeni.", price: 1500, unit: "buc" },
  { slug: "arhanghel", name: "Arhanghel", category: "colaci", photos: ["colac-arhanghel-1", "colaci-pachet-1"], description: "Colac răsucit, cu brațele încrucișate în mijloc. Face parte din pachetul pentru înmormântare.", price: 1500, unit: "buc" },
  /* No photo of the prescură yet. Sold in the set; its own card waits for a picture. */
  { slug: "prescura", name: "Prescură", category: "colaci", photos: [], description: "Prescură pentru pomană. 15 lei bucata.", price: 1500, unit: "buc", hidden: true },
];

/*
 * What sells most, in this order. On the home page, and a badge on the card.
 * Franzela albă has no price yet: the home page shows it as "preț în magazin"
 * until it does, then it becomes a normal card.
 */
export const BESTSELLERS = ["franzela-alba", "ciabatta", "cremsnit", "prajitura-cu-crema"] as const;

export const isBestseller = (slug: string) => (BESTSELLERS as readonly string[]).includes(slug);

/* Atmosphere photos (no people, as agreed): oven, dough, shop window. */
export const ATELIER_PHOTOS = ["atelier-3", "atelier-2", "atelier-5", "atelier-6", "atelier-7", "atelier-9", "atelier-4", "atelier-8"] as const;
/* The long sesame roll is no longer sold. The photo stays as a shop picture. */
export const VITRINA_PHOTOS = ["paini-asortate-1", "paini-asortate-4", "vitrina-2", "vitrina-3", "vitrina-4", "vitrina-5", "vitrina-6", "vitrina-7", "vitrina-8", "vitrina-9", "chifla-glazurata-cu-susan-1"] as const;

/* ---------- Helpers ---------- */

export const photoSrc = (name: string) => `/selectate-website/brutarie-${name}.webp`;

/** Every photo is 2000 × 1333, except these (mostly phone shots, portrait). */
const PHOTO_SIZES: Record<string, { width: number; height: number }> = {
  "patiserie-saratele-cu-mac-1": { width: 1333, height: 2000 },
  "patiserie-briose-1": { width: 881, height: 1566 },
  "covrig-la-sir-1": { width: 1600, height: 900 },
  "covrig-la-sir-2": { width: 900, height: 1600 },
  "colaci-pachet-1": { width: 900, height: 1600 },
  "colac-cap-femeie-1": { width: 900, height: 1600 },
  "colac-cap-barbat-1": { width: 900, height: 1600 },
  "colac-arhanghel-1": { width: 900, height: 1600 },
};

export const photoSize = (name: string) => PHOTO_SIZES[name] ?? { width: 2000, height: 1333 };

export const productHref = (slug: string) => `/produse/${slug}`;

export const categoryById = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;

/** On the shelf: has a real price and a photo of this product. */
export const isListed = (product: Product) => product.hidden !== true && product.photos.length > 0 && product.price > 0;

/** What guests can browse and order. Hidden cards stay in PRODUCTS for the record. */
export const listedProducts: readonly Product[] = PRODUCTS.filter(isListed);

export const productBySlug = (slug: string) => listedProducts.find((p) => p.slug === slug);

export const productsIn = (id: CategoryId) => listedProducts.filter((p) => p.category === id);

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

# Produse de verificat cu proprietarul

Toate prețurile sunt **1 RON** până primim lista reală. Prețurile se schimbă în `lib/catalog.ts` (câmpul `price`, în bani: 1250 = 12,50 RON). După ce toate sunt reale, puneți `PRICES_FINAL = true`.

Comanda minimă: `MIN_ORDER = 5000` (50 RON).

## 1. Denumiri / descrieri nesigure

Marcate `review: true` în catalog. Verificați numele și ce conțin.

| Raft | Produs | Pagina |
|---|---|---|
| Pâine | Pâine brună | `/produse/paine-bruna` |
| Pâine | Pâine rotundă tăvălită | `/produse/paine-rotunda-tavalita` |
| Pâine | Pâine ovală crestată | `/produse/paine-ovala-crestata` |
| Pâine | Pâine de casă | `/produse/paine-de-casa` |
| Baghete & ciabatta | Sandviș în baghetă | `/produse/sandvis-in-bagheta` |
| Lipii & pide | Lipie subțire | `/produse/lipie-subtire` |
| Patiserie sărată | Foietaj cu șuncă | `/produse/foietaj-cu-sunca` |
| Patiserie sărată | Plăcintă din foi | `/produse/placinta-din-foi` |
| Patiserie sărată | Plăcintă foietaj | `/produse/placinta-foietaj` |
| Patiserie sărată | Rulou foietaj cu brânză | `/produse/rulou-foietaj-cu-branza` |
| Patiserie sărată | Pateu lung cu susan | `/produse/pateu-lung-cu-susan` |
| Patiserie sărată | Pateuri mici cu susan | `/produse/pateuri-mici-cu-susan` |
| Patiserie sărată | Biluțe cu susan | `/produse/bilute-cu-susan` |
| Patiserie dulce | Covrig moale glazurat | `/produse/covrig-moale-glazurat` |
| Patiserie dulce | Corn glazurat cu ciocolată | `/produse/corn-glazurat-cu-ciocolata` |
| Patiserie dulce | Rulou cu nucă | `/produse/rulou-cu-nuca` |
| Patiserie dulce | Rulou dulce cu zahăr | `/produse/rulou-cu-zahar` |
| Patiserie dulce | Rulou foietaj glazurat | `/produse/rulou-foietaj-glazurat` |
| Baclava & kadaif | Baclava rulată cu fistic | `/produse/baclava-rulata-cu-fistic` |
| Baclava & kadaif | Baclava clasică | `/produse/baclava-clasica` |
| Baclava & kadaif | Baclava cu cremă | `/produse/baclava-cu-crema` |
| Baclava & kadaif | Baclava cu sirop roșu | `/produse/baclava-cu-sirop-rosu` |
| Prăjituri | Cremșnit | `/produse/cremsnit` |
| Prăjituri | Mini tort glazurat | `/produse/mini-tort-glazurat` |
| Prăjituri | Mini tort roșu | `/produse/mini-tort-rosu` |
| Prăjituri | Prăjitură cu caramel | `/produse/prajitura-cu-caramel` |
| Prăjituri | Prăjitură cu cremă | `/produse/prajitura-cu-crema` |
| Fursecuri & cornulețe | Fursecuri crăpate cu zahăr | `/produse/fursecuri-cu-zahar` |

## 2. Se vând la bucată sau la kilogram?

Acum sunt la **kilogram** (pași de 0,5 kg). Confirmați sau mutați la bucată (`unit: "buc"`).

- Covrigei cu mac (Covrigi & chifle)
- Covrigei cu susan (Covrigi & chifle)
- Pateuri mici cu susan (Patiserie sărată)
- Sărățele cu mac (Patiserie sărată)
- Pogăcele cu susan (Patiserie sărată)
- Biluțe cu susan (Patiserie sărată)
- Grisine cu susan (Patiserie sărată)
- Mini croissante (Patiserie dulce)
- Baclava cu fistic (Baclava & kadaif)
- Baclava triunghi cu fistic (Baclava & kadaif)
- Baclava rulată cu fistic (Baclava & kadaif)
- Baclava cu nucă (Baclava & kadaif)
- Baclava clasică (Baclava & kadaif)
- Baclava cu ciocolată (Baclava & kadaif)
- Baclava cu cremă (Baclava & kadaif)
- Baclava cu sirop roșu (Baclava & kadaif)
- Kadaif (Baclava & kadaif)
- Fursecuri cu ciocolată (Fursecuri & cornulețe)
- Fursecuri cu nucă (Fursecuri & cornulețe)
- Fursecuri cu stafide (Fursecuri & cornulețe)
- Fursecuri crăpate cu zahăr (Fursecuri & cornulețe)
- Fursecuri fragede (Fursecuri & cornulețe)
- Cornulețe cu zahăr pudră (Fursecuri & cornulețe)
- Cornulețe cu gem (Fursecuri & cornulețe)

## 3. Produse cu mai multe feluri (clientul alege)

- Pâine albă în formă
- Covrig mare împletit

## 4. Poze lăsate deoparte

- `atelier-1`, `vitrina-1`: apar persoane (fără acord).
- `lipii-asortate-1`: s-a păstrat doar varianta 2 (copertă la „Lipii & pide”).
- `paini-asortate-1..4`: folosite doar ca poze de atmosferă / copertă, nu ca produs.

## 5. Încă lipsesc

- Prețurile reale.
- Domeniul site-ului (acum `cuptorculemne.ro` în `lib/site.ts`), pentru Google și link-uri de share.
- Instagram / Facebook, dacă există.

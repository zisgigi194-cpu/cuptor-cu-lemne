import { MessageCircle, Store } from "lucide-react";
import Link from "next/link";
import { AddToCart } from "@/components/catalog/add-to-cart";
import { Gallery } from "@/components/catalog/gallery";
import { ProductTile } from "@/components/catalog/product-tile";
import { MIN_ORDER, type Product, TAGS, categoryById, productsIn, ron, unitLabel } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * Everything about one product: photos, name, price, description, kinds,
 * quantity and the add button, then a few others from the same shelf.
 * The same block serves the product page and the card that opens over the
 * list; `inSheet` adapts headings and spacing for the card.
 */
export function ProductDetail({ product, inSheet }: { product: Product; inSheet?: boolean }) {
  const category = categoryById(product.category);
  const Title = inSheet ? "h2" : "h1";
  const tags = TAGS.filter((t) => product.tags?.includes(t.id));
  const related = productsIn(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 8);

  return (
    <div>
      <div className={cn("grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10", inSheet ? "" : "items-start")}>
        <Gallery photos={product.photos} alt={product.name} priority />

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/produse?categorie=${category.id}`} className="t-eyebrow text-[0.64rem] text-bordeaux hover:underline">
              {category.label}
            </Link>
            {category.house ? <span className="rounded-full bg-cream px-2.5 py-1 text-[0.68rem] font-medium text-cocoa ring-1 ring-line-gold">Făcut în casă</span> : null}
          </div>
          <Title id="produs-titlu" className="t-h2 mt-2 !text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] text-balance">
            {product.name}
          </Title>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="t-price text-bordeaux">{ron(product.price)}</span>
            <span className="text-sm text-cocoa-soft">/ {unitLabel(product.unit)}</span>
          </p>
          <p className="t-lead mt-4 text-cocoa-soft">{product.description}</p>

          {tags.length ? (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Caracteristici">
              {tags.map((t) => (
                <li key={t.id} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-cocoa-2">
                  {t.label}
                </li>
              ))}
            </ul>
          ) : null}

          <AddToCart product={product} className={cn("mt-6 border-t border-line pt-5", inSheet && "sticky bottom-0 z-10 -mx-5 bg-ivory/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:pb-0 sm:backdrop-blur-none")} />

          <ol className="mt-6 grid gap-2 rounded-2xl bg-cream/70 p-4 text-sm ring-1 ring-line-gold">
            <li className="flex gap-2.5">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-bordeaux" aria-hidden="true" />
              <span>{product.noMinimum ? "Trimiteți coșul pe WhatsApp. Pentru acest pachet nu există comandă minimă." : `Trimiteți coșul pe WhatsApp (comandă minimă ${ron(MIN_ORDER)}).`}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-bordeaux text-[0.6rem] font-bold text-paper">✓</span>
              <span>Vă confirmăm comanda și ora.</span>
            </li>
            <li className="flex gap-2.5">
              <Store className="mt-0.5 size-4 shrink-0 text-bordeaux" aria-hidden="true" />
              <span>Când intrați în magazin, comanda e deja pregătită pentru voi.</span>
            </li>
          </ol>
        </div>
      </div>

      {related.length ? (
        <section aria-labelledby="similare-titlu" className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 id="similare-titlu" className="t-h3">
              Tot din {category.label.toLowerCase()}
            </h2>
            <Link href={`/produse?categorie=${category.id}`} className="link-gold shrink-0 text-sm">
              Vezi toate
            </Link>
          </div>
          <div className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {related.map((p) => (
              <ProductTile key={p.slug} product={p} list={productsIn(product.category).map((x) => x.slug)} sizes="220px" className="w-[44vw] max-w-[15rem] shrink-0 snap-start" />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

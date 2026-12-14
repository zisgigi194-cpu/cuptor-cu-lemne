"use client";

import { Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { flyToCart } from "@/components/cart/fly";
import { rememberList } from "@/lib/browse";
import { useCart } from "@/lib/cart";
import { type Product, categoryById, isBestseller, photoSrc, productHref, ron, unitLabel, unitStep } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * One product in a grid or a row: photo, name, price per unit. Tapping it
 * opens the product card. The round "+" adds one piece (or 0,5 kg) right
 * away; for products with kinds it opens the card, to choose the kind.
 * `list` is what the card swipes through once open (defaults to the shelf).
 */
export function ProductTile({
  product,
  list,
  className,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 48vw",
  priority,
}: {
  product: Product;
  list?: readonly string[];
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const add = useCart((s) => s.add);
  const button = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(false);
  const href = productHref(product.slug);
  const more = product.photos.length;
  const house = categoryById(product.category).house;
  const bestseller = isBestseller(product.slug);
  const remember = () => {
    if (list) rememberList(list);
  };

  return (
    <article className={cn("group relative flex flex-col overflow-hidden rounded-[1.25rem] bg-[image:var(--grad-cocoa)] text-paper shadow-[0_18px_40px_-28px_rgb(29_24_20/0.7)] transition-shadow duration-500 hover:shadow-[0_28px_56px_-28px_rgb(29_24_20/0.8)]", product.featured ? "ring-2 ring-gold" : "ring-1 ring-white/8", className)}>
      <div className="photo-frame aspect-[4/3] overflow-hidden">
        <Image
          src={photoSrc(product.photos[0])}
          alt={product.name}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          className="photo-tune object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.05]"
        />
        {more > 1 ? (
          <span className="pointer-events-none absolute top-2 left-2 z-[2] rounded-full bg-cocoa/65 px-2 py-0.5 text-[0.68rem] font-medium text-paper backdrop-blur">{more} poze</span>
        ) : null}
        {bestseller ? (
          <span className="pointer-events-none absolute top-2 right-2 z-[2] rounded-full bg-[image:var(--grad-gold)] px-2 py-0.5 text-[0.68rem] font-semibold text-cocoa shadow">Cel mai cerut</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        {house ? <p className="text-[0.68rem] font-medium tracking-wide text-gold-light">Făcut în casă</p> : null}
        <h3 className="font-serif text-[1rem] leading-snug font-[450] sm:text-[1.12rem]">
          <Link href={href} scroll={false} onClick={remember} className="outline-none after:absolute after:inset-0 after:z-[1] after:rounded-[1.25rem] focus-visible:after:ring-2 focus-visible:after:ring-gold">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2">
          <p className="text-[0.8rem] leading-tight text-paper/65">
            <span className="font-serif text-[1.05rem] text-gold-light italic">{ron(product.price)}</span> / {unitLabel(product.unit)}
            {product.variants ? <span className="block text-[0.72rem]">{product.variants.length} feluri</span> : null}
          </p>
          {product.variants ? (
            <Link
              href={href}
              scroll={false}
              onClick={remember}
              aria-label={`Alege felul: ${product.name}`}
              className="relative z-[2] grid size-10 shrink-0 place-items-center rounded-full bg-paper text-cocoa shadow-md transition-transform active:scale-90 sm:size-11"
            >
              <Plus className="size-5" aria-hidden="true" />
            </Link>
          ) : (
            <button
              ref={button}
              type="button"
              onClick={() => {
                setAdded(true);
                window.setTimeout(() => setAdded(false), 1400);
                void flyToCart(button.current);
                add(product.slug, undefined, unitStep(product.unit));
              }}
              aria-label={`Adaugă în coș: ${product.name}, ${product.unit === "kg" ? "0,5 kg" : "1 bucată"}`}
              className={cn(
                "relative z-[2] grid size-10 shrink-0 place-items-center rounded-full text-paper shadow-md transition-[transform,background] active:scale-90 sm:size-11",
                added ? "bg-[image:var(--grad-gold)] text-cocoa" : "bg-[image:var(--grad-bordeaux)]",
              )}
            >
              {added ? <Check className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

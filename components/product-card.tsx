"use client";

import { Check, Clock, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { flyToCart } from "@/components/cart/fly";
import { Photo } from "@/components/photo";
import { CATEGORY_LOOK } from "@/lib/look";
import { useCart } from "@/lib/cart";
import { type Product, photoPath, unitPrice } from "@/lib/products";
import { cn, lei } from "@/lib/utils";

/**
 * One product in the shop window: arched photo, name with its foreign
 * accent, option chips with sensible defaults, price and one "add" tap.
 */
export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const add = useCart((s) => s.add);
  const photo = useRef<HTMLDivElement>(null);
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.options?.map((group) => [group.id, group.choices[0].id]) ?? []),
  );
  const [added, setAdded] = useState(false);
  const price = unitPrice(product, choices);
  const look = CATEGORY_LOOK[product.category];

  const detail = product.options
    ?.map((group) => group.choices.find((c) => c.id === choices[group.id])?.label)
    .filter(Boolean)
    .join(" · ");

  const onAdd = async () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    await flyToCart(photo.current);
    add({
      key: [product.id, ...Object.entries(choices).map(([g, c]) => `${g}:${c}`)].join("|"),
      productId: product.id,
      name: product.name,
      detail: detail || product.unit,
      price,
      preorderHours: product.preorderHours,
    });
  };

  return (
    <article data-reveal className={cn("group card flex flex-col p-3", className)}>
      <div ref={photo} className="relative">
        <Photo
          src={product.photo ? photoPath(product.id) : undefined}
          file={`produse/${product.id}.webp`}
          alt={product.name}
          icon={look.icon}
          tone={look.tone}
          className="arch aspect-[4/4.4]"
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
        />
        {product.tag ? (
          <span className="t-eyebrow absolute top-[18%] left-0 -translate-x-1 rounded-r-full bg-[image:var(--grad-bordeaux)] py-1.5 pr-3.5 pl-4 text-[0.6rem] tracking-[0.22em] text-paper shadow-md">
            {product.tag}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-2 pt-4 pb-1">
        <div>
          {product.accent ? <p className="t-script text-[1.45rem] leading-none text-gold">{product.accent}</p> : null}
          <h3 className="t-h3 mt-1">{product.name}</h3>
          <p className="mt-2 text-[0.94rem] leading-relaxed text-cocoa-soft">{product.description}</p>
        </div>

        {product.options?.map((group) => (
          <div key={group.id} role="radiogroup" aria-label={group.label} className="flex flex-wrap gap-1.5">
            {group.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                role="radio"
                aria-checked={choices[group.id] === choice.id}
                onClick={() => setChoices((prev) => ({ ...prev, [group.id]: choice.id }))}
                className="chip !min-h-8 !px-3 text-[0.78rem]"
              >
                {choice.label}
              </button>
            ))}
          </div>
        ))}

        {product.preorderHours ? (
          <p className="flex items-center gap-1.5 text-xs text-cocoa-soft">
            <Clock className="size-3.5 text-gold" aria-hidden="true" /> Precomandă cu {product.preorderHours} h înainte
          </p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
          <p>
            <span className="t-price text-bordeaux">{lei(price)}</span>
            <span className="ml-1.5 text-xs text-cocoa-soft">/ {product.unit}</span>
          </p>
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Adaugă ${product.name} în coș, ${lei(price)}`}
            className={cn("btn btn-sm !px-4", added ? "btn-gold" : "btn-primary")}
          >
            {added ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
            {added ? "Adăugat" : "Adaugă"}
          </button>
        </div>
      </div>
    </article>
  );
}

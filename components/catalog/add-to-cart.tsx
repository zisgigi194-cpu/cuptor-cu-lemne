"use client";

import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { flyToCart } from "@/components/cart/fly";
import { useCart } from "@/lib/cart";
import { type Product, qtyLabel, ron, unitLabel, unitStep } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * Variant chips, a quantity stepper (pieces, or half-kilograms for weighed
 * products) and the add button with the running price. Used in the product
 * card, as a bar pinned to the bottom of the screen on phones.
 */
export function AddToCart({ product, className }: { product: Product; className?: string }) {
  const add = useCart((s) => s.add);
  const step = unitStep(product.unit);
  const [qty, setQty] = useState(step);
  const [variant, setVariant] = useState(product.variants?.[0]);
  const [added, setAdded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const onAdd = async () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
    void flyToCart(button.current);
    add(product.slug, variant, qty);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {product.variants ? (
        <div>
          <p className="t-eyebrow mb-2 text-[0.62rem] text-cocoa-soft">Alege felul</p>
          <div role="radiogroup" aria-label="Felul" className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button key={v} type="button" role="radio" aria-checked={variant === v} onClick={() => setVariant(v)} className="chip">
                {v}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <div className="flex h-14 shrink-0 items-center rounded-full bg-paper ring-1 ring-line">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(step, Math.round((q - step) * 100) / 100))}
            disabled={qty <= step}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-cream disabled:opacity-30"
            aria-label="Mai puțin"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-[3.6rem] text-center text-[0.95rem] font-medium tabular-nums" aria-live="polite">
            {qtyLabel(qty, product.unit)}
          </span>
          <button type="button" onClick={() => setQty((q) => Math.round((q + step) * 100) / 100)} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-cream" aria-label="Mai mult">
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
        <button
          ref={button}
          type="button"
          onClick={onAdd}
          className={cn("btn h-14 min-w-0 flex-1 !gap-1.5 !px-3 !text-[0.76rem] !tracking-[0.08em]", added ? "btn-gold" : "btn-primary")}
          aria-label={`Adaugă în coș: ${qtyLabel(qty, product.unit)} ${product.name}${variant ? `, ${variant}` : ""}, ${ron(product.price * qty)}`}
        >
          {added ? <Check className="size-4 shrink-0" aria-hidden="true" /> : <ShoppingBag className="size-4 shrink-0" aria-hidden="true" />}
          <span className="truncate">{added ? "Adăugat" : "Adaugă"}</span>
          <span className="shrink-0 font-serif text-base tracking-normal normal-case italic">· {ron(product.price * qty)}</span>
        </button>
      </div>
      {product.unit === "kg" ? <p className="text-xs text-cocoa-soft">Se vinde la {unitLabel(product.unit)}; alegeți în pași de 0,5 kg. Cântărim exact în magazin.</p> : null}
    </div>
  );
}

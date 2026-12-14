"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { cartCount, cartTotal, resolveLines, useCart } from "@/lib/cart";
import { ron } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** Bounce the element whenever the basket's pulse changes. */
function useBump<T extends HTMLElement>(pulse: number) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el) return;
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }, [pulse]);
  return ref;
}

/** Header basket: bag icon with a gold counter. */
export function BasketButton() {
  const raw = useCart((s) => s.lines);
  const lines = useMemo(() => resolveLines(raw), [raw]);
  const pulse = useCart((s) => s.pulse);
  const setOpen = useCart((s) => s.setOpen);
  const count = cartCount(lines);
  const ref = useBump<HTMLButtonElement>(pulse);

  return (
    <button
      ref={ref}
      type="button"
      data-cart-target
      onClick={() => setOpen(true)}
      aria-label={count ? `Coșul tău: ${count} ${count === 1 ? "produs" : "produse"}, ${ron(cartTotal(lines))}` : "Coșul tău este gol"}
      className="btn btn-ghost btn-sm relative !overflow-visible max-sm:!px-3.5"
    >
      <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.6} />
      <span className="hidden sm:inline">Coș</span>
      <span
        className={cn(
          "absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-[image:var(--grad-bordeaux)] px-1.5 text-[0.68rem] leading-5 font-semibold tracking-normal text-paper ring-2 ring-ivory",
          !count && "hidden",
        )}
      >
        {count}
      </span>
    </button>
  );
}

/** Phones: a floating bar with count and total once the basket has something. */
export function BasketFab() {
  const raw = useCart((s) => s.lines);
  const lines = useMemo(() => resolveLines(raw), [raw]);
  const pulse = useCart((s) => s.pulse);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const count = cartCount(lines);
  const ref = useBump<HTMLButtonElement>(pulse);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-[transform,opacity] duration-700 ease-[var(--ease-silk)] md:hidden",
        count && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0",
      )}
      style={{ viewTransitionName: "basket-fab" }}
    >
      <button ref={ref} type="button" data-cart-target onClick={() => setOpen(true)} className="btn btn-primary h-14 w-full justify-between px-5">
        <span className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-full bg-paper text-xs font-semibold tracking-normal text-bordeaux">{count}</span>
          Vezi coșul
        </span>
        <span className="font-serif text-lg tracking-normal normal-case italic">{ron(cartTotal(lines))}</span>
      </button>
    </div>
  );
}

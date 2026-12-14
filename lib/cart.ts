"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { MIN_ORDER, listedProducts, qtyLabel, ron, type Unit, unitStep } from "@/lib/catalog";
import { site } from "@/lib/site";

/*
 * The basket, kept in localStorage. No payment on the site: checkout writes
 * a WhatsApp message, the shop confirms it, and the order is ready when the
 * guest walks in. Minimum order: MIN_ORDER, waived when the basket holds a
 * product marked `noMinimum` (the funeral set).
 *
 * Lines keep only slug, variant and quantity; name, price and photo are read
 * from the catalog, so a price change reaches baskets that are already saved.
 */

export type CartLine = {
  key: string;
  slug: string;
  variant?: string;
  qty: number;
};

export type Pickup = { name: string; day: string; time: string; notes: string };

type CartState = {
  lines: CartLine[];
  open: boolean;
  /** Bumped on every add, so the basket button can play its bounce. */
  pulse: number;
  pickup: Pickup;
  add: (slug: string, variant: string | undefined, qty: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  setPickup: (patch: Partial<Pickup>) => void;
};

export const lineKey = (slug: string, variant?: string) => (variant ? `${slug}|${variant}` : slug);

const round = (n: number) => Math.round(n * 100) / 100;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      pulse: 0,
      pickup: { name: "", day: "Azi", time: "", notes: "" },
      add: (slug, variant, qty) =>
        set((state) => {
          const key = lineKey(slug, variant);
          const existing = state.lines.find((l) => l.key === key);
          const lines = existing
            ? state.lines.map((l) => (l.key === key ? { ...l, qty: round(l.qty + qty) } : l))
            : [...state.lines, { key, slug, variant, qty: round(qty) }];
          return { lines, pulse: state.pulse + 1 };
        }),
      setQty: (key, qty) =>
        set((state) => ({
          lines: qty <= 0 ? state.lines.filter((l) => l.key !== key) : state.lines.map((l) => (l.key === key ? { ...l, qty: round(qty) } : l)),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
      setPickup: (patch) => set((state) => ({ pickup: { ...state.pickup, ...patch } })),
    }),
    {
      name: "cuptor-cos-v2",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines, pickup: state.pickup }),
      /* Drop lines whose product left the catalog. */
      merge: (saved, current) => {
        const s = saved as Partial<CartState> | undefined;
        return {
          ...current,
          ...s,
          lines: (s?.lines ?? []).filter((l) => listedProducts.some((p) => p.slug === l.slug)),
        };
      },
      /* Hydrated after mount (CartHydrator) so server and first client render match. */
      skipHydration: true,
    },
  ),
);

export type ResolvedLine = CartLine & { name: string; unit: Unit; step: number; price: number; photo: string };

/** Lines with their catalog data (name, unit, price, photo). */
export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const p = listedProducts.find((x) => x.slug === line.slug);
    return p ? [{ ...line, name: p.name, unit: p.unit, step: unitStep(p.unit), price: p.price, photo: p.photos[0] }] : [];
  });
}

export const cartTotal = (lines: ResolvedLine[]) => lines.reduce((sum, l) => sum + l.price * l.qty, 0);

/** Pieces count one by one; a weighed product counts once. */
export const cartCount = (lines: ResolvedLine[]) => lines.reduce((sum, l) => sum + (l.unit === "buc" ? l.qty : 1), 0);

/** True when a line in the basket waives the minimum order. */
export const waivesMinimum = (lines: ResolvedLine[]) => lines.some((l) => listedProducts.find((p) => p.slug === l.slug)?.noMinimum);

export const missingForMinimum = (total: number, lines: ResolvedLine[]) => (waivesMinimum(lines) ? 0 : Math.max(0, MIN_ORDER - total));

/** The WhatsApp message the guest sends. Plain text, one line per item. */
export function orderMessage(lines: ResolvedLine[], pickup: Pickup) {
  const rows = lines.map((l) => `• ${qtyLabel(l.qty, l.unit)} × ${l.name}${l.variant ? ` (${l.variant.toLowerCase()})` : ""} — ${ron(l.price * l.qty)}`);
  return [
    `Bună ziua, ${site.name}! Aș dori să comand pentru ridicare din magazin:`,
    "",
    ...rows,
    "",
    `Total estimat: ${ron(cartTotal(lines))}`,
    "",
    `Nume: ${pickup.name.trim()}`,
    `Ridicare: ${pickup.day}${pickup.time ? `, ora ${pickup.time}` : ""}`,
    pickup.notes.trim() ? `Mențiuni: ${pickup.notes.trim()}` : "",
    "",
    "Aștept confirmarea. Mulțumesc!",
  ]
    .filter((row, i, all) => row !== "" || all[i - 1] !== "")
    .join("\n")
    .trim();
}

"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { site } from "@/lib/site";
import { lei } from "@/lib/utils";

/*
 * The basket. Kept in localStorage, so a guest who closes the tab finds it
 * where they left it. No payment: checkout writes a WhatsApp message that the
 * shop confirms, and the guest pays on pickup.
 *
 * A line stores its own name, detail and price, so products, event boxes and
 * anything else can share one basket.
 */

export type CartLine = {
  key: string;
  /** Product id, for the thumbnail. Absent for boxes and custom lines. */
  productId?: string;
  name: string;
  detail?: string;
  price: number;
  qty: number;
  /** Hours of notice this line needs, if any. */
  preorderHours?: number;
};

export type Pickup = { name: string; phone: string; day: string; time: string; notes: string };

type NewLine = Omit<CartLine, "qty">;

type CartState = {
  lines: CartLine[];
  open: boolean;
  /** Bumped on every add, so the basket button can play its bounce. */
  pulse: number;
  pickup: Pickup;
  add: (line: NewLine, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  setPickup: (patch: Partial<Pickup>) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      pulse: 0,
      pickup: { name: "", phone: "", day: "Azi", time: "", notes: "" },
      add: (line, qty = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.key === line.key);
          const lines = existing
            ? state.lines.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l))
            : [...state.lines, { ...line, qty }];
          return { lines, pulse: state.pulse + 1 };
        }),
      setQty: (key, qty) =>
        set((state) => ({
          lines: qty <= 0 ? state.lines.filter((l) => l.key !== key) : state.lines.map((l) => (l.key === key ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
      setPickup: (patch) => set((state) => ({ pickup: { ...state.pickup, ...patch } })),
    }),
    {
      name: "aurelia-cos",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines, pickup: state.pickup }),
      /* Hydrated after mount (CartHydrator) so server and first client render match. */
      skipHydration: true,
    },
  ),
);

export const cartTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.price * l.qty, 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0);
export const maxNotice = (lines: CartLine[]) => lines.reduce((max, l) => Math.max(max, l.preorderHours ?? 0), 0);

/** The WhatsApp message the guest sends. Plain text, one line per item. */
export function orderMessage(lines: CartLine[], pickup: Pickup) {
  const rows = lines.map((l) => `• ${l.qty} × ${l.name}${l.detail ? ` (${l.detail})` : ""} — ${lei(l.price * l.qty)}`);
  return [
    `Bună ziua, ${site.name}! Aș dori să comand pentru ridicare:`,
    "",
    ...rows,
    "",
    `Total: ${lei(cartTotal(lines))}`,
    "",
    `Nume: ${pickup.name}`,
    `Telefon: ${pickup.phone}`,
    `Ridicare: ${pickup.day}${pickup.time ? `, la ${pickup.time}` : ""}`,
    pickup.notes ? `Mențiuni: ${pickup.notes}` : "",
    "",
    "Mulțumesc!",
  ]
    .filter((row, i, all) => row !== "" || all[i - 1] !== "")
    .join("\n")
    .trim();
}

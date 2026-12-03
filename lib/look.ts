import type { PhotoIcon, PhotoTone } from "@/components/photo";
import type { CategoryId } from "@/lib/products";

/** Placeholder icon and gradient per category (shared by server and client). */
export const CATEGORY_LOOK: Record<CategoryId, { icon: PhotoIcon; tone: PhotoTone }> = {
  brutarie: { icon: "bread", tone: "crust" },
  covrigi: { icon: "covrig", tone: "yellow" },
  pizza: { icon: "pizza", tone: "cocoa" },
  turcesti: { icon: "baklava", tone: "pistachio" },
  gogosi: { icon: "donut", tone: "blush" },
  patiserie: { icon: "croissant", tone: "cream" },
};

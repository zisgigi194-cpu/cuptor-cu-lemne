"use client";

import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { lockScroll } from "@/components/smooth-scroll";
import { parseList, readListRaw } from "@/lib/browse";
import { productBySlug, productHref, productsIn } from "@/lib/catalog";

/**
 * The product card over the list. The URL is the product's own page, so it
 * can be shared and reloaded; closing goes back to where the guest was
 * (same scroll, same filters). Bottom sheet on phones, centred card on
 * larger screens.
 *
 * Swipe left or right (arrows and keys on desktop) to go to the next or
 * previous product of the list it was opened from. Each step replaces the
 * URL, so "Închide" and the back button still return to the list.
 * It lives in the modal's layout, so it stays open while the product changes.
 */
export function ProductSheet({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const closing = useRef(false);
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const href = productHref(slug);
  const category = productBySlug(slug)?.category;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    document.documentElement.classList.add("sheet-open");
    lockScroll(true);
    return () => {
      document.documentElement.classList.remove("sheet-open");
      lockScroll(false);
    };
  }, []);

  /* A new product opened from "Tot din ...": start it at the top. */
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [pathname]);

  /* The list to walk: the one the guest opened from, else this shelf. */
  const storedRaw = useSyncExternalStore(noSubscribe, readListRaw, () => "");
  const list = useMemo(() => {
    const own = parseList(storedRaw).filter((s) => productBySlug(s));
    if (own.includes(slug)) return own;
    return category ? productsIn(category).map((p) => p.slug) : [];
  }, [storedRaw, slug, category]);
  const at = list.indexOf(slug);
  const canWalk = list.length > 1 && at >= 0;

  const step = (dir: 1 | -1) => {
    if (!canWalk || closing.current) return;
    const next = list[(at + dir + list.length) % list.length];
    setSlide(dir);
    router.replace(productHref(next), { scroll: false });
  };

  /* Slide-in direction for the new product: 1 from the right, -1 from the left. */
  const [slide, setSlide] = useState<0 | 1 | -1>(0);
  useEffect(() => {
    if (!slide) return;
    const t = window.setTimeout(() => setSlide(0), 400);
    return () => window.clearTimeout(t);
  }, [slide, pathname]);

  /* Finger drag: follows the finger sideways, commits past 70px. */
  const drag = useRef<{ x: number; y: number; dx: number; axis: "x" | "y" | null } | null>(null);
  const moved = useRef<HTMLDivElement>(null);
  const setOffset = (dx: number, animate: boolean) => {
    const el = moved.current;
    if (!el) return;
    el.style.transition = animate ? "transform 250ms ease-out, opacity 250ms ease-out" : "none";
    el.style.transform = dx ? `translateX(${dx}px)` : "";
    el.style.opacity = dx ? String(1 - Math.min(Math.abs(dx) / 600, 0.4)) : "";
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (!canWalk || e.touches.length !== 1 || scrollsSideways(e.target as Element, e.currentTarget)) {
      drag.current = null;
      return;
    }
    drag.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, axis: null };
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.touches[0].clientX - d.x;
    const dy = e.touches[0].clientY - d.y;
    if (!d.axis && Math.hypot(dx, dy) > 10) d.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
    if (d.axis !== "x") return;
    d.dx = dx;
    setOffset(dx * 0.6, false);
  };
  const onTouchEnd = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.axis !== "x") return;
    setOffset(0, true);
    if (Math.abs(d.dx) > 70) step(d.dx < 0 ? 1 : -1);
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    router.back();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="produs-titlu"
      onKeyDown={(e) => {
        const t = e.target as HTMLElement;
        if (t.closest("input, textarea, select, [contenteditable]")) return;
        if (e.key === "ArrowRight") step(1);
        else if (e.key === "ArrowLeft") step(-1);
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      className="sheet fixed inset-0 h-dvh w-full"
    >
      <div className="sheet-panel product-sheet absolute inset-x-0 bottom-0 flex max-h-[94dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-ivory shadow-[0_-20px_60px_-20px_rgb(0_0_0/0.5)] sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[90dvh] sm:w-[min(68rem,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[1.75rem]">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 pt-2.5 pb-2 sm:px-6 sm:pt-4">
          <span aria-hidden="true" className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-cocoa/15 sm:hidden" />
          <a href={href} className="mt-2 inline-flex items-center gap-1.5 text-xs text-cocoa-soft hover:text-cocoa">
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Deschide ca pagină
          </a>
          <div className="mt-2 flex items-center gap-2">
            {canWalk ? (
              <div className="flex items-center gap-1 rounded-full bg-cream/80 p-0.5 ring-1 ring-line">
                <button type="button" onClick={() => step(-1)} className="grid size-9 place-items-center rounded-full hover:bg-paper" aria-label="Produsul anterior">
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <span className="min-w-[3.25rem] text-center text-xs tabular-nums text-cocoa-soft" aria-live="polite">
                  {at + 1} / {list.length}
                </span>
                <button type="button" onClick={() => step(1)} className="grid size-9 place-items-center rounded-full hover:bg-paper" aria-label="Produsul următor">
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
            <button type="button" onClick={close} className="btn btn-ghost btn-sm !px-3.5" aria-label="Închide produsul">
              <X className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Închide</span>
            </button>
          </div>
        </div>
        <div
          ref={body}
          data-lenis-prevent
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          className="min-h-0 flex-1 touch-pan-y overflow-y-auto overflow-x-hidden overscroll-contain px-5 pb-8 sm:px-8"
        >
          <div ref={moved} key={pathname} className={slide === 1 ? "sheet-slide-next" : slide === -1 ? "sheet-slide-prev" : undefined}>
            {children}
          </div>
          {canWalk ? <p className="mt-6 text-center text-xs text-cocoa-soft sm:hidden">Glisați stânga sau dreapta pentru alt produs</p> : null}
        </div>
      </div>
    </dialog>
  );
}

const noSubscribe = () => () => {};

/** True when the touch starts in something that scrolls sideways itself (photo gallery, product rows). */
function scrollsSideways(target: Element, stop: Element) {
  for (let el: Element | null = target; el && el !== stop; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 1) {
      const o = getComputedStyle(el).overflowX;
      if (o === "auto" || o === "scroll") return true;
    }
  }
  return false;
}

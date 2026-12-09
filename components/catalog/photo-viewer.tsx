"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { photoSize, photoSrc } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const ZOOM = 2.6;

/**
 * Full-screen photo on black, at the file's full resolution (2000 px), so
 * the crust and crumb show sharp. Swipe or arrows between photos. Double tap
 * (or the zoom button) magnifies where you tapped; then drag to look around.
 * Closes with ✕ or Escape.
 */
export function PhotoViewer({ photos, alt, start, onClose }: { photos: string[]; alt: string; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const lastTap = useRef<{ t: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    const t = track.current;
    if (t) t.scrollLeft = start * t.clientWidth;
    /* No close() on cleanup: its "close" event would unmount the viewer on React's dev double-run. */
  }, [start]);

  const go = (i: number) => {
    const el = track.current;
    if (!el || i < 0 || i >= photos.length) return;
    setZoom(null);
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  /* Zoom in at a point (fractions of the slide), or back out. */
  const toggleZoom = (x = 0.5, y = 0.5) => setZoom((z) => (z ? null : { x, y }));

  /* After zooming in, scroll so the tapped point sits in the middle. */
  const slide = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const el = slide.current;
    const img = el?.querySelector("img");
    if (!el || !img || !zoom) return;
    el.scrollLeft = img.offsetLeft + zoom.x * img.offsetWidth - el.clientWidth / 2;
    el.scrollTop = img.offsetTop + zoom.y * img.offsetHeight - el.clientHeight / 2;
  }, [zoom]);

  /* The tapped point, as fractions of the photo itself (not of the black frame). */
  const pointOn = (target: HTMLElement, clientX: number, clientY: number) => {
    const box = (target.querySelector("img") ?? target).getBoundingClientRect();
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    return { x: clamp((clientX - box.left) / box.width), y: clamp((clientY - box.top) / box.height) };
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    const now = performance.now();
    const prev = lastTap.current;
    if (prev && now - prev.t < 320 && Math.hypot(event.clientX - prev.x, event.clientY - prev.y) < 30) {
      lastTap.current = null;
      const p = pointOn(event.currentTarget, event.clientX, event.clientY);
      toggleZoom(p.x, p.y);
    } else lastTap.current = { t: now, x: event.clientX, y: event.clientY };
  };

  return (
    <dialog
      ref={dialog}
      aria-label={`Fotografii ${alt}, mărite`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      data-lenis-prevent
      className="viewer fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-black p-0 text-white backdrop:bg-black"
    >
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
          if (i !== index) {
            setIndex(i);
            setZoom(null);
          }
        }}
        className={cn("flex h-full snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", zoom ? "overflow-x-hidden" : "overflow-x-auto")}
      >
        {photos.map((name, i) => {
          const zoomed = zoom && i === index;
          const { width, height } = photoSize(name);
          /* Zoomed width: the "fit to screen" width times ZOOM. */
          const zoomWidth = `calc(min(100vw, 100dvh * ${(width / height).toFixed(3)}) * ${ZOOM})`;
          return (
            <div
              key={name}
              ref={i === index ? slide : undefined}
              onPointerUp={onPointerUp}
              onDoubleClick={(e) => {
                const p = pointOn(e.currentTarget, e.clientX, e.clientY);
                toggleZoom(p.x, p.y);
              }}
              className={cn("relative h-full w-full shrink-0 snap-center snap-always", zoomed ? "cursor-zoom-out overflow-auto overscroll-contain" : "grid cursor-zoom-in place-items-center overflow-hidden")}
            >
              <div className={zoomed ? "flex min-h-full w-max min-w-full" : "contents"}>
                {/* eslint-disable-next-line @next/next/no-img-element -- the original file, unresized, is the point of this view */}
                <img
                  src={photoSrc(name)}
                  alt={`${alt}, fotografia ${i + 1} din ${photos.length}`}
                  width={width}
                  height={height}
                  loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className={cn("select-none", zoomed ? "m-auto h-auto max-w-none" : "h-auto max-h-dvh w-auto max-w-[100vw]")}
                  style={zoomed ? { width: zoomWidth } : undefined}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-8">
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm tabular-nums">
          {index + 1} / {photos.length}
        </span>
        <button type="button" onClick={() => dialog.current?.close()} className="pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-black" autoFocus>
          Închide
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {photos.length > 1 ? (
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Fotografia anterioară" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white/15 backdrop-blur disabled:opacity-30">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
        ) : null}
        <button type="button" onClick={() => toggleZoom()} className="pointer-events-auto inline-flex h-12 items-center gap-2 rounded-full bg-white/15 px-5 text-sm font-medium backdrop-blur">
          {zoom ? <ZoomOut className="size-4" aria-hidden="true" /> : <ZoomIn className="size-4" aria-hidden="true" />}
          {zoom ? "Micșorează" : "Mărește"}
        </button>
        {photos.length > 1 ? (
          <button type="button" onClick={() => go(index + 1)} disabled={index === photos.length - 1} aria-label="Fotografia următoare" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white/15 backdrop-blur disabled:opacity-30">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <p className="sr-only" aria-live="polite">
        {zoom ? "Fotografie mărită. Trageți pentru a vedea detaliile." : ""}
      </p>
    </dialog>
  );
}

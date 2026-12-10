"use client";

import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { PhotoViewer } from "@/components/catalog/photo-viewer";
import { photoSize, photoSrc } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * The product's photos: swipe between them (scroll-snap, native momentum),
 * thumbnails underneath, arrows on desktop. Touching a photo only swipes;
 * the full-size view opens from its own button, so it never opens by
 * accident while scrolling on a phone.
 */
export function Gallery({ photos, alt, priority }: { photos: string[]; alt: string; priority?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const many = photos.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="photo-frame overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-34px_rgb(44_27_19/0.6)]">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-roledescription="galerie"
          aria-label={`Fotografii ${alt}`}
        >
          {photos.map((name, i) => {
            const size = photoSize(name);
            const portrait = size.height > size.width;
            return (
              <div key={name} className="relative aspect-[3/2] w-full shrink-0 snap-center snap-always" aria-roledescription="fotografie" aria-label={`${i + 1} din ${photos.length}`}>
                {portrait ? <Image src={photoSrc(name)} alt="" aria-hidden="true" fill sizes="10vw" quality={70} className="scale-110 object-cover opacity-50 blur-xl" /> : null}
                <Image
                  src={photoSrc(name)}
                  alt={i === 0 ? alt : `${alt}, fotografia ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  quality={85}
                  priority={priority && i === 0}
                  draggable={false}
                  className={portrait ? "photo-tune object-contain" : "photo-tune object-cover"}
                />
              </div>
            );
          })}
        </div>

        {many ? (
          <span className="pointer-events-none absolute top-3 left-3 z-[2] rounded-full bg-cocoa/70 px-2.5 py-1 text-xs font-medium tabular-nums text-paper backdrop-blur">
            {index + 1} / {photos.length}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => setViewer(index)}
          className="absolute right-3 bottom-3 z-[2] inline-flex h-11 items-center gap-2 rounded-full bg-paper/92 pr-4 pl-3.5 text-[0.8rem] font-medium text-cocoa shadow-lg ring-1 ring-black/5 backdrop-blur transition-transform active:scale-95"
        >
          <Expand className="size-4" aria-hidden="true" />
          Vezi poza mare
        </button>

        {many ? (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label="Fotografia anterioară" className="absolute top-1/2 left-3 z-[2] hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-cocoa shadow-md backdrop-blur hover:bg-paper md:grid">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Fotografia următoare" className="absolute top-1/2 right-3 z-[2] hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-cocoa shadow-md backdrop-blur hover:bg-paper md:grid">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {many ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {photos.map((name, i) => (
            <button
              key={name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Arată fotografia ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "relative aspect-[3/2] w-20 shrink-0 overflow-hidden rounded-xl ring-2 transition-[box-shadow,opacity] sm:w-24",
                i === index ? "ring-bordeaux" : "opacity-70 ring-transparent hover:opacity-100",
              )}
            >
              <Image src={photoSrc(name)} alt="" fill sizes="96px" quality={70} className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {viewer !== null ? <PhotoViewer photos={photos} alt={alt} start={viewer} onClose={() => setViewer(null)} /> : null}
    </div>
  );
}

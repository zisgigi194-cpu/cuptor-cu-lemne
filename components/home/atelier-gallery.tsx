"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { PhotoViewer } from "@/components/catalog/photo-viewer";
import { photoSrc } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const FIRST = 7;

/**
 * Atmosphere photos in a mosaic. Each tile is a button that opens the
 * full-size viewer; on phones the first few show, the rest on request.
 */
export function AtelierGallery({ photos }: { photos: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? photos : photos.slice(0, FIRST);

  return (
    <>
      <ul className="mt-8 grid auto-rows-[38vw] grid-cols-2 gap-2.5 sm:auto-rows-[15rem] sm:gap-3 md:grid-cols-4">
        {shown.map((name, i) => (
          <li key={name} className={cn(i % 7 === 0 && "col-span-2 row-span-2", i % 7 === 4 && "md:col-span-2")}>
            <button type="button" onClick={() => setOpen(i)} className="photo-frame group block size-full overflow-hidden rounded-[1.1rem]" aria-label={`Vezi mare fotografia ${i + 1}`}>
              <Image src={photoSrc(name)} alt="" fill sizes={i % 7 === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} quality={70} className="photo-tune object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.05]" />
              <span className="absolute right-2 bottom-2 z-[2] grid size-8 place-items-center rounded-full bg-paper/85 text-cocoa shadow backdrop-blur">
                <Expand className="size-3.5" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!all && photos.length > FIRST ? (
        <div className="mt-5 text-center">
          <button type="button" onClick={() => setAll(true)} className="btn btn-ghost btn-sm">
            Arată toate pozele ({photos.length})
          </button>
        </div>
      ) : null}
      {open !== null ? <PhotoViewer photos={photos} alt="Atelierul și vitrina Cuptor cu Lemne" start={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}

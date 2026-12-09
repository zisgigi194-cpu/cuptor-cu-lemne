"use client";

import { ExternalLink, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { lockScroll } from "@/components/smooth-scroll";

/**
 * The product card over the list. The URL is the product's own page, so it
 * can be shared and reloaded; closing goes back to where the guest was
 * (same scroll, same filters). Bottom sheet on phones, centred card on
 * larger screens.
 */
export function ProductSheet({ children, href }: { children: React.ReactNode; href: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const closing = useRef(false);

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

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    router.back();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="produs-titlu"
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
          <button type="button" onClick={close} className="btn btn-ghost btn-sm mt-2 !px-3.5" aria-label="Închide produsul">
            <X className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Închide</span>
          </button>
        </div>
        <div ref={body} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 sm:px-8">
          {children}
        </div>
      </div>
    </dialog>
  );
}

"use client";

import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand";
import { OpenStatus } from "@/components/open-status";
import { lockScroll } from "@/components/smooth-scroll";
import { nav, site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Phones and tablets: a full-screen bordeaux menu with linen texture, the
 * pages as large serif lines rising one after another. Native modal dialog.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    dialog.current?.showModal();
    document.documentElement.classList.add("menu-open");
    lockScroll(true);
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const items = [{ href: "/", label: "Acasă", blurb: "bine ați venit" }, ...nav];

  return (
    <>
      <button type="button" onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-label="Meniu" className="btn btn-ghost btn-sm !px-3.5 lg:hidden">
        <span aria-hidden="true" className="flex w-4 flex-col gap-[4px]">
          <span className="h-px w-4 bg-current" />
          <span className="h-px w-2.5 bg-current" />
          <span className="h-px w-4 bg-current" />
        </span>
        <span className="hidden sm:inline">Meniu</span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Navigare"
        onClose={() => {
          document.documentElement.classList.remove("menu-open");
          lockScroll(false);
          setOpen(false);
        }}
        className="menu-dialog sheet h-dvh w-full lg:hidden"
      >
        <div className="linen flex h-full flex-col bg-[image:var(--grad-bordeaux)] text-paper">
          <div className="awning h-2 shrink-0 opacity-70" aria-hidden="true" />
          <div className="flex h-[calc(var(--header-h)+0.75rem)] shrink-0 items-center justify-between px-5">
            <Link href="/" onClick={hide} aria-label="Cuptor cu Lemne, acasă">
              <Logo onDark compact />
            </Link>
            <button type="button" onClick={hide} className="btn btn-ivory btn-sm">
              Închide
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <nav aria-label="Pagini" className="min-h-0 flex-1 overflow-y-auto px-6 py-2">
            <ul>
              {items.map((item, index) => {
                const current = pathname === item.href;
                return (
                  <li key={item.href} className="menu-item border-b border-white/10" style={{ ["--i" as string]: index }}>
                    <Link href={item.href} onClick={hide} aria-current={current ? "page" : undefined} className="group flex items-baseline justify-between gap-4 py-3.5 outline-none focus-visible:bg-white/5">
                      <span>
                        <span className={cn("t-h2 block text-[clamp(2.3rem,9vw,3.6rem)] transition-transform duration-500 group-hover:translate-x-2", current && "gild")}>{item.label}</span>
                        <span className="text-sm text-paper/60">{item.blurb}</span>
                      </span>
                      <span aria-hidden="true" className={cn("t-script text-3xl", current ? "text-gold-light" : "text-paper/30")}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 px-6 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <OpenStatus onDark />
            <a href={telHref} className="btn btn-gold w-full">
              <Phone aria-hidden="true" className="size-4" />
              Sună: {site.phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

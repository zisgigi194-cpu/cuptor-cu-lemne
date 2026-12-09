"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand";
import { BasketButton } from "@/components/cart/basket-button";
import { MobileMenu } from "@/components/mobile-menu";
import { OpenStatus } from "@/components/open-status";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Fixed top bar. Transparent over the first screen, then a frosted ivory
 * pill with a gold hairline. Slides away while scrolling down, returns on
 * any scroll up.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > window.innerHeight * 0.9 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Sticky bars under the header (product filters) follow it in and out. */
  useEffect(() => {
    document.documentElement.style.setProperty("--header-offset", hidden ? "0px" : "calc(var(--header-h) + 0.75rem)");
  }, [hidden]);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setHidden(false);
  }

  return (
    <header
      className={cn("fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-transform duration-700 ease-[var(--ease-silk)] md:px-6", hidden && "-translate-y-[130%]")}
      style={{ viewTransitionName: "site-header" }}
    >
      <a href="#continut" className="btn btn-gold sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Sari la conținut
      </a>
      <div
        className={cn(
          "mx-auto flex h-[var(--header-h)] max-w-[88rem] items-center justify-between gap-2 rounded-full pr-2 pl-2.5 sm:gap-3 sm:pr-2.5 sm:pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled ? "bg-paper/92 shadow-[0_20px_50px_-30px_rgb(44_27_19/0.45)] ring-1 ring-line-gold backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <Link href="/" aria-label="Cuptor cu Lemne, acasă" className="focus-ring shrink-0 rounded-full">
          <Logo />
        </Link>

        <nav aria-label="Pagini" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "focus-ring group relative flex h-11 items-center rounded-full px-3.5 text-[0.9rem] tracking-[0.02em] transition-colors xl:px-4",
                      current ? "text-bordeaux" : "text-cocoa hover:text-bordeaux",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-4 bottom-2 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-silk)]",
                        current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden 2xl:block">
            <OpenStatus short />
          </span>
          <BasketButton />
          <Link href="/produse" className="btn btn-primary btn-sm hidden md:inline-flex">
            Comandă
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

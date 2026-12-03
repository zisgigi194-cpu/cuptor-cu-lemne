"use client";

import { useEffect, useState } from "react";
import { scrollToTarget } from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";

/**
 * Sticky pill bar under the header. Highlights the section in view and
 * glides to a section on tap.
 */
export function CategoryBar({ items }: { items: ReadonlyArray<{ id: string; label: string; count: number }> }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Categorii" className="sticky top-[calc(var(--header-h)+1.25rem)] z-30 flex justify-center px-4">
      <ul className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-paper/85 p-1.5 shadow-[0_20px_40px_-28px_rgb(44_27_19/0.5)] ring-1 ring-line-gold backdrop-blur-xl [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(`#${item.id}`, -150);
                history.replaceState(null, "", `#${item.id}`);
              }}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "flex h-10 items-center gap-2 rounded-full px-4 text-sm whitespace-nowrap transition-colors duration-300 sm:px-5",
                active === item.id ? "bg-[image:var(--grad-bordeaux)] text-paper" : "text-cocoa hover:bg-cream",
              )}
            >
              {item.label}
              <span className={cn("text-xs tabular-nums", active === item.id ? "text-gold-light" : "text-cocoa-soft")}>{item.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

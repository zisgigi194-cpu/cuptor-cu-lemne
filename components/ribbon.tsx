"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const WORDS = ["Pâine cu maia", "Ciabatta cu măsline", "Simit cu susan", "Pide cu brânză", "Baclava cu fistic", "Kadaif", "Ecler", "Covrig împletit"];

/**
 * A silk ribbon of names drifting across, alternating serif and script,
 * separated by small fleurons. It speeds up while the page scrolls and
 * calms down after.
 */
export function Ribbon({ words = WORDS, tone = "bordeaux", reverse, className }: { words?: string[]; tone?: "bordeaux" | "gold" | "ivory"; reverse?: boolean; className?: string }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let lastT = 0;
    let boost = 0;
    let offset = 0;
    let frame = 0;
    const direction = reverse ? 1 : -1;
    const base = 38;
    const tick = (time: number) => {
      const dt = lastT ? Math.min((time - lastT) / 1000, 0.05) : 0;
      lastT = time;
      const y = window.scrollY;
      boost = boost * 0.94 + Math.min(Math.abs(y - lastY), 80) * 0.06;
      lastY = y;
      const half = el.scrollWidth / 2;
      offset = (offset + direction * base * (1 + boost / 6) * dt) % half;
      if (offset > 0) offset -= half;
      el.style.transform = `translate3d(${offset}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      lastT = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reverse]);

  const tones = {
    bordeaux: "bg-[image:var(--grad-bordeaux)] text-paper",
    gold: "bg-[image:var(--grad-gold)] text-cocoa",
    ivory: "bg-paper text-cocoa ring-1 ring-line-gold",
  };

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="flex items-center">
          <span className={cn("px-7 whitespace-nowrap", i % 2 ? "t-script text-[2rem] md:text-[2.5rem]" : "font-serif text-[1.5rem] font-[350] italic md:text-[1.9rem]")}>{word}</span>
          <Fleuron />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className={cn("linen relative overflow-hidden py-3.5 md:py-4", tones[tone], className)}>
      <div className="pointer-events-none absolute inset-x-0 top-1.5 h-px bg-current opacity-25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-1.5 h-px bg-current opacity-25" />
      <div ref={track} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  );
}

function Fleuron() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 opacity-70" aria-hidden="true">
      <path d="M12 2 q3 7 10 10 q-7 3 -10 10 q-3 -7 -10 -10 q7 -3 10 -10z" fill="currentColor" />
    </svg>
  );
}

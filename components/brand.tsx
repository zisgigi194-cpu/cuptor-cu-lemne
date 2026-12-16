import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The mark: a brick oven mouth (the arch), three flames inside and two
 * crossed logs under it, in a ring of dots. Drawn in currentColor so it
 * works on ivory, on soot black and on signboard yellow.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-11 w-11", className)} aria-hidden="true">
      <circle cx="32" cy="32" r="30.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="0.6 2.2" strokeLinecap="round" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Oven dome and its brick courses. */}
        <path strokeWidth="2.2" d="M14 42 V33 a18 15 0 0 1 36 0 V42" />
        <path strokeWidth="0.8" d="M18.5 25 l2.6 2.4 M25 20.4 l1.4 3 M32 18.8 v3.2 M39 20.4 l-1.4 3 M45.5 25 l-2.6 2.4" />
        {/* Mouth. */}
        <path strokeWidth="1.4" d="M22 42 V36 a10 8.5 0 0 1 20 0 V42" />
        {/* Hearth line and crossed logs. */}
        <path strokeWidth="2" d="M11 42.5 H53" />
        <path strokeWidth="2" d="M21 49 L37 45.5 M27 45.5 L43 49" />
      </g>
      {/* Flames. */}
      <path fill="currentColor" d="M32 41.5 c-3.4 0 -4.6 -2.4 -3.6 -4.8 c0.6 1.2 1.4 1.6 2 1.4 c-0.6 -2.6 0.8 -4.8 2.6 -6 c-0.2 2 1 3 2 4 c1.2 1.2 1.6 2.6 0.8 3.8 c-0.6 1 -2 1.6 -3.8 1.6z" />
      <path fill="currentColor" d="M25.6 41.5 c-1.6 -0.4 -2 -2 -1 -3.4 c0.2 0.8 0.8 1 1.2 0.8 c0 -1 0.6 -1.8 1.4 -2.2 c-0.2 1 0.4 1.8 0.6 2.6 c0.4 1.4 -0.6 2.6 -2.2 2.2z" />
      <path fill="currentColor" d="M38.4 41.5 c1.6 -0.4 2 -2 1 -3.4 c-0.2 0.8 -0.8 1 -1.2 0.8 c0 -1 -0.6 -1.8 -1.4 -2.2 c0.2 1 -0.4 1.8 -0.6 2.6 c-0.4 1.4 0.6 2.6 2.2 2.2z" />
    </svg>
  );
}

/** The owner's logo file: transparent badge, 1475×829. */
export const LOGO = { src: "/logo-la-omer.webp", width: 1475, height: 829 } as const;
const LOGO_ALT = "Brutărie La Ömer, Patiserie";

/**
 * The shop's logo badge (yellow and black, wheat wreath and ribbon).
 * Size it with a width class; height follows the 16:9 ratio.
 * Pass decorative when a text name sits right next to it.
 */
export function LogoBadge({
  className,
  sizes = "160px",
  priority,
  decorative,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src={LOGO.src}
      width={LOGO.width}
      height={LOGO.height}
      alt={decorative ? "" : LOGO_ALT}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto w-32 drop-shadow-[0_6px_10px_rgb(29_24_20/0.35)] select-none", className)}
      draggable={false}
    />
  );
}

/**
 * Header and menu mark: the logo badge alone, sized to sit inside the
 * 76px bar. The badge carries the name, so no wordmark beside it.
 */
export function Logo({ onDark, compact }: { onDark?: boolean; compact?: boolean }) {
  return (
    <LogoBadge
      priority={!onDark}
      sizes="120px"
      className={cn(
        "w-[5.75rem] sm:w-[6.75rem]",
        compact && "w-[5.5rem] sm:w-[6rem]",
        onDark && "drop-shadow-[0_6px_14px_rgb(0_0_0/0.45)]",
      )}
    />
  );
}

/**
 * A centred flourish between eyebrow and heading: two hairlines, a fleuron.
 * Draws itself in on scroll (data-draw).
 */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" className={cn("h-5 w-44 text-gold", className)} aria-hidden="true" data-draw>
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path pathLength={1} d="M4 12 H82" />
        <path pathLength={1} d="M138 12 H216" />
        <path pathLength={1} d="M110 3 q-8 9 0 18 q8 -9 0 -18z" />
        <path pathLength={1} d="M110 12 q-14 -8 -24 0 q10 6 24 0z" />
        <path pathLength={1} d="M110 12 q14 -8 24 0 q-10 6 -24 0z" />
      </g>
    </svg>
  );
}

/** Eyebrow line: small caps, with optional script accent before it. */
export function Eyebrow({
  children,
  accent,
  className,
  tone = "bordeaux",
}: {
  children: React.ReactNode;
  accent?: string;
  className?: string;
  tone?: "bordeaux" | "gold" | "paper";
}) {
  const tones = { bordeaux: "text-bordeaux", gold: "text-gold-light", paper: "text-paper/80" };
  return (
    <p data-reveal className={cn("flex items-center gap-3", className)}>
      {accent ? <span className="t-script text-[1.9rem] leading-none text-gold">{accent}</span> : null}
      <span className={cn("t-eyebrow", tones[tone])}>{children}</span>
    </p>
  );
}

/**
 * Rotating circular seal with text around it, like a stamp on a bread
 * bag. The centre stays still.
 */
export function Seal({
  text = "Copt pe vatră · Foc de lemne · ",
  center,
  className,
  tone = "bordeaux",
  rotate = 0,
}: {
  text?: string;
  center?: React.ReactNode;
  className?: string;
  tone?: "bordeaux" | "gold" | "ivory";
  rotate?: number;
}) {
  const tones = {
    bordeaux: "bg-[image:var(--grad-bordeaux)] text-paper",
    gold: "bg-[image:var(--grad-gold)] text-cocoa",
    ivory: "bg-paper text-bordeaux ring-1 ring-line-gold",
  };
  return (
    <div data-pop={rotate} className={cn(className?.includes("absolute") ? "" : "relative", "grid aspect-square place-items-center rounded-full shadow-[0_20px_40px_-18px_rgb(44_27_19/0.55)]", tones[tone], className)}>
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text fontSize="7.6" fill="currentColor" textLength="236" lengthAdjust="spacing" fontFamily="var(--font-jost), sans-serif" fontWeight="500">
          <textPath href="#seal-circle" textLength="236" lengthAdjust="spacing">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <div className="relative grid size-[54%] place-items-center rounded-full border border-current/30 text-center">{center}</div>
    </div>
  );
}

/** Scalloped awning edge between sections. */
export function Scallops({ color = "var(--bordeaux)", flip, className }: { color?: string; flip?: boolean; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-5 w-full", flip && "rotate-180", className)}
      style={{
        background: `radial-gradient(circle at 18px 0, ${color} 17.5px, transparent 18.5px) 0 0 / 36px 20px repeat-x`,
      }}
    />
  );
}

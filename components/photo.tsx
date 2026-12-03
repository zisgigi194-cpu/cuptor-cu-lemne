import { Cake, Coffee, Croissant, CakeSlice, Dessert, Donut, Flame, Pizza, Torus, Wheat, Cookie, Store, Users, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const ICONS = { bread: Wheat, croissant: Croissant, cake: Cake, slice: CakeSlice, cookie: Cookie, coffee: Coffee, shop: Store, people: Users, pizza: Pizza, donut: Donut, covrig: Torus, baklava: Dessert, fire: Flame };
export type PhotoIcon = keyof typeof ICONS;

const TONES = {
  crust: "bg-[image:var(--grad-crust)] text-paper",
  blush: "bg-[linear-gradient(150deg,#fdf1e4_0%,#f7dcc2_45%,#ecbf98_100%)] text-bordeaux",
  cream: "bg-[linear-gradient(150deg,#fffaf1_0%,#f5ead8_50%,#ead6b5_100%)] text-gold-deep",
  cocoa: "bg-[image:var(--grad-cocoa)] text-gold-light",
  pistachio: "bg-[linear-gradient(150deg,#eef1e1_0%,#d3dcb8_55%,#a9b98a_100%)] text-cocoa-2",
  yellow: "bg-[image:var(--grad-gold)] text-cocoa",
  bordeaux: "bg-[image:var(--grad-bordeaux)] text-gold-light",
} as const;
export type PhotoTone = keyof typeof TONES;

/**
 * A photo, or an elegant placeholder until the real one is shot.
 *
 * The placeholder is a gradient tile with a fine pattern, a line icon in a
 * gold ring and a small label naming the exact file to add, e.g.
 * "public/images/produse/croissant.webp". Pass `src` once the file exists.
 */
export function Photo({
  src,
  file,
  alt,
  icon = "bread",
  tone = "cream",
  className,
  sizes = "(min-width: 1024px) 33vw, 90vw",
  priority,
  label = true,
}: {
  /** Real image path; leave out to show the placeholder. */
  src?: string;
  /** Where the photo should go, shown on the placeholder. */
  file?: string;
  alt: string;
  icon?: PhotoIcon;
  tone?: PhotoTone;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: boolean;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-parchment", className)}>
        <Image src={src} alt={alt} fill sizes={sizes} quality={85} priority={priority} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-[1.05]" />
      </div>
    );
  }
  const Icon: LucideIcon = ICONS[icon];
  return (
    <div role="img" aria-label={`${alt} (fotografie în curând)`} className={cn("relative overflow-hidden", TONES[tone], className)}>
      <div className="size-full transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-[1.05]">
        {/* Fine diamond lattice, like a pastry-box paper. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, currentColor 0.5px, transparent 0.5px), linear-gradient(-45deg, currentColor 0.5px, transparent 0.5px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_42%,rgb(255_255_255/0.35),transparent_70%)]" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid size-[min(38%,9rem)] place-items-center rounded-full border border-current/40 bg-white/10 backdrop-blur-[2px]">
            <span className="grid size-[82%] place-items-center rounded-full border border-current/25">
              <Icon className="size-[42%]" strokeWidth={1.1} aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>
      {label ? (
        <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-paper/85 px-3 py-1 text-[0.64rem] font-medium tracking-wide text-cocoa-soft shadow-sm backdrop-blur">
          {file ? `Foto: ${file}` : "Fotografie în curând"}
        </span>
      ) : null}
    </div>
  );
}

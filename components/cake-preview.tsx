import { cn } from "@/lib/utils";

type Look = "naked" | "cream" | "glaze" | "flowers";

const TIERS = [
  { w: 210, h: 72 },
  { w: 156, h: 62 },
  { w: 108, h: 54 },
];

/**
 * A drawn cake on a gold stand that follows the configurator: 1–3 tiers,
 * sponge and filling colours, and the finish (naked, cream, mirror glaze,
 * flowers). Colours and tier heights glide between choices.
 */
export function CakePreview({
  tiers,
  sponge,
  filling,
  look,
  gold,
  className,
}: {
  tiers: number;
  sponge: string;
  filling: string;
  look: Look;
  gold?: boolean;
  className?: string;
}) {
  const base = 262;
  const shapes = TIERS.slice(0, tiers).map((t, i, all) => {
    const y = base - all.slice(0, i + 1).reduce((sum, tier) => sum + tier.h, 0);
    return { ...t, x: 150 - t.w / 2, y };
  });
  const top = shapes[shapes.length - 1];
  const coat = look === "glaze" ? "#7a1f2e" : look === "naked" ? sponge : "#fbf4e6";

  return (
    <svg viewBox="0 0 300 300" className={cn("h-auto w-full", className)} role="img" aria-label="Previzualizare tort">
      <defs>
        <linearGradient id="cp-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6024" />
          <stop offset="0.45" stopColor="#f3dc9f" />
          <stop offset="1" stopColor="#9a6b2a" />
        </linearGradient>
        <linearGradient id="cp-shine" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cp-glow" cx="0.5" cy="0.55" r="0.5">
          <stop offset="0" stopColor="#f3dcd2" />
          <stop offset="1" stopColor="#f3dcd2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="150" cy="150" rx="150" ry="140" fill="url(#cp-glow)" />

      {/* Stand */}
      <ellipse cx="150" cy="272" rx="128" ry="9" fill="url(#cp-gold)" />
      <path d="M134 272 L140 292 H160 L166 272Z" fill="url(#cp-gold)" />
      <ellipse cx="150" cy="293" rx="38" ry="5" fill="url(#cp-gold)" />
      <ellipse cx="150" cy="266" rx="122" ry="7" fill="#fffdf8" opacity="0.6" />

      {shapes.map((s, i) => (
        <g key={i} style={{ transition: "all 700ms cubic-bezier(.22,1,.36,1)" }}>
          {/* Body */}
          <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="10" fill={coat} style={{ transition: "fill 600ms" }} />
          {look === "naked" ? (
            <g style={{ transition: "opacity 400ms" }}>
              {[0.3, 0.62].map((f) => (
                <rect key={f} x={s.x + 2} y={s.y + s.h * f} width={s.w - 4} height="6" rx="3" fill={filling} opacity="0.9" style={{ transition: "fill 600ms" }} />
              ))}
              <rect x={s.x} y={s.y} width={s.w} height="9" rx="5" fill="#fbf4e6" opacity="0.92" />
            </g>
          ) : null}
          {look === "glaze" ? (
            <g fill="#4a0f1b" opacity="0.6">
              <rect x={s.x} y={s.y} width={s.w} height="11" rx="6" />
              {Array.from({ length: Math.floor(s.w / 22) }, (_, k) => (
                <rect key={k} x={s.x + 8 + k * 22} y={s.y + 6} width="8" height={10 + ((k * 7) % 13)} rx="4" />
              ))}
            </g>
          ) : null}
          {look === "cream" || look === "flowers" ? (
            <g fill="#fffdf8" stroke="#e9d9bd" strokeWidth="0.8">
              {Array.from({ length: Math.floor(s.w / 14) }, (_, k) => (
                <circle key={k} cx={s.x + 9 + k * 14} cy={s.y + s.h - 3} r="5" />
              ))}
            </g>
          ) : null}
          {look === "flowers" ? (
            <g>
              {[0.18, 0.5, 0.82].map((f, k) => (
                <g key={f} transform={`translate(${s.x + s.w * f} ${s.y + s.h * (k % 2 ? 0.45 : 0.32)})`}>
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse key={a} rx="4.6" ry="7" cy="-5" fill={k % 2 ? "#e7a3a8" : "#f3c6b8"} transform={`rotate(${a})`} />
                  ))}
                  <circle r="3" fill="#e9cb8a" />
                </g>
              ))}
              <path d={`M${s.x + s.w * 0.1} ${s.y + s.h * 0.55} q20 -14 40 -2`} stroke="#8fa36a" strokeWidth="2" fill="none" />
            </g>
          ) : null}
          <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="10" fill="url(#cp-shine)" />
        </g>
      ))}

      {/* Topping on the top tier */}
      {top ? (
        <g>
          {look === "flowers" ? (
            <g transform={`translate(150 ${top.y - 4})`}>
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <ellipse key={a} rx="6" ry="10" cy="-8" fill="#e7a3a8" transform={`rotate(${a})`} />
              ))}
              <circle r="5" fill="#e9cb8a" />
            </g>
          ) : (
            <g>
              {[-30, -10, 10, 30].map((dx, k) => (
                <circle key={dx} cx={150 + dx} cy={top.y - 5} r={k % 2 ? 6 : 7} fill={filling} style={{ transition: "fill 600ms" }} />
              ))}
              <circle cx={150} cy={top.y - 14} r="5" fill="#b23a4c" />
            </g>
          )}
          {gold ? (
            <g fill="url(#cp-gold)">
              <path d={`M${top.x + 18} ${top.y + 14} l6 -4 l3 7 l-7 2z`} />
              <path d={`M${top.x + top.w - 26} ${top.y + 20} l7 -3 l1 8 l-6 0z`} />
              <path d={`M${top.x + top.w / 2 - 4} ${top.y + 26} l5 -3 l3 5 l-6 2z`} />
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}

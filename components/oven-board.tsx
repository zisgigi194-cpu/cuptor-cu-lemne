"use client";

import { Bell, Flame } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { localNow } from "@/lib/hours";
import { PRODUCTS, type Product } from "@/lib/products";
import { whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/** How long a batch counts as "still warm", in hours. */
const WARM = 0.75;

type Status = { kind: "warm"; at: number } | { kind: "next"; at: number; inMin: number } | { kind: "done"; at: number };

function statusOf(p: Product, hour: number): Status {
  const bakes = p.bakes ?? [];
  const warm = [...bakes].reverse().find((b) => hour >= b && hour - b < WARM);
  if (warm !== undefined) return { kind: "warm", at: warm };
  const next = bakes.find((b) => b > hour);
  if (next !== undefined) return { kind: "next", at: next, inMin: Math.round((next - hour) * 60) };
  return { kind: "done", at: bakes[bakes.length - 1] ?? 0 };
}

/** Current Romanian hour, updated every 30 s. Null until mounted. */
function useHour() {
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setHour(localNow().hour);
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return hour;
}

function Steam({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("steam pointer-events-none absolute flex gap-1.5", className)}>
      {[0, 0.8, 1.6].map((d) => (
        <span key={d} className="block h-5 w-1.5 rounded-full bg-current blur-[2px]" style={{ animationDelay: `${d}s` }} />
      ))}
    </span>
  );
}

function reserveText(p: Product, at: number) {
  return `Bună ziua! Vă rog să-mi păstrați din șarja de la ${fmt(at)}: 1 × ${p.name}. Vin să ridic azi. Mulțumesc!`;
}

/**
 * "Din cuptor azi": what is warm right now and what comes out next, from
 * each product's bake times. Guests can reserve from a coming batch on
 * WhatsApp, which turns a browse into a visit.
 *
 *   compact  the next five batches, for the home page
 *   full     every product with its whole day, for /din-cuptor
 */
export function OvenBoard({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const hour = useHour();
  const baked = PRODUCTS.filter((p) => p.bakes?.length);

  if (hour === null) {
    return <div className="card min-h-96 animate-pulse bg-paper/60" aria-hidden="true" />;
  }

  const rows = baked
    .map((p) => ({ p, s: statusOf(p, hour) }))
    .sort((a, b) => {
      const rank = (s: Status) => (s.kind === "warm" ? 0 : s.kind === "next" ? 1 : 2);
      return rank(a.s) - rank(b.s) || (a.s.kind === "next" && b.s.kind === "next" ? a.s.at - b.s.at : b.s.at - a.s.at);
    });
  const warmCount = rows.filter((r) => r.s.kind === "warm").length;

  if (variant === "compact") {
    return (
      <div className="card relative overflow-hidden p-6 md:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="t-eyebrow text-bordeaux">Tabla cuptorului</p>
            <p className="t-h3 mt-1">
              Acum e <span className="font-serif italic tabular-nums">{fmt(hour)}</span>
            </p>
          </div>
          <span className="relative grid size-14 place-items-center rounded-full bg-[image:var(--grad-crust)] text-paper shadow-lg">
            <Flame className="size-6" strokeWidth={1.5} aria-hidden="true" />
            <Steam className="-top-5 left-1/2 -translate-x-1/2 text-crust/40" />
          </span>
        </div>
        <ul className="divide-y divide-line">
          {rows.slice(0, 5).map(({ p, s }) => (
            <li key={p.id} className="flex items-center justify-between gap-4 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-serif text-[1.1rem]">{p.name}</p>
                <p className="t-script text-lg leading-tight text-gold">{p.accent}</p>
              </div>
              <StatusPill s={s} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-cocoa-soft">
          {warmCount ? `${warmCount} ${warmCount === 1 ? "produs e" : "produse sunt"} calde chiar acum.` : "Următoarea șarjă e pe drum."}{" "}
          <Link href="/din-cuptor" className="link-gold text-bordeaux">
            Vezi toată ziua
          </Link>
        </p>
      </div>
    );
  }

  /* Full board: the day as a rail from 06:00 to 18:00, one row per product. */
  const start = 6;
  const end = 18;
  const pct = (h: number) => `${((h - start) / (end - start)) * 100}%`;
  const nowInside = hour >= start && hour <= end;

  return (
    <div className="card overflow-hidden p-4 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-eyebrow text-bordeaux">Azi, în timp real</p>
          <p className="t-h2 mt-2">
            <span className="font-serif italic tabular-nums">{fmt(hour)}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded-full bg-[image:var(--grad-crust)] px-3 py-1.5 text-paper">Cald acum</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 ring-1 ring-line-gold">Urmează</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-cocoa-soft">S-a copt</span>
        </div>
      </div>

      <div className="mt-8 hidden grid-cols-[minmax(12rem,16rem)_1fr] gap-4 text-[0.7rem] text-cocoa-soft md:grid">
        <span />
        <div className="relative h-5">
          {Array.from({ length: (end - start) / 2 + 1 }, (_, i) => start + i * 2).map((h) => (
            <span key={h} className="absolute -translate-x-1/2 tabular-nums" style={{ left: pct(h) }}>
              {fmt(h)}
            </span>
          ))}
        </div>
      </div>

      <ul className="mt-2 divide-y divide-line">
        {rows.map(({ p, s }) => (
          <li key={p.id} className="grid gap-3 py-4 md:grid-cols-[minmax(12rem,16rem)_1fr] md:items-center md:gap-4">
            <div className="flex items-center justify-between gap-3 md:block">
              <div>
                <p className="font-serif text-[1.08rem] leading-tight">{p.name}</p>
                <p className="t-script text-lg leading-tight text-gold">{p.accent}</p>
              </div>
              <span className="md:hidden">
                <StatusPill s={s} />
              </span>
            </div>
            <div className="relative h-10 rounded-full bg-cream/70 ring-1 ring-line">
              {nowInside ? <span aria-hidden="true" className="absolute inset-y-[-6px] z-10 w-px bg-bordeaux" style={{ left: pct(hour) }} /> : null}
              {(p.bakes ?? []).map((b) => {
                const warm = hour >= b && hour - b < WARM;
                const past = hour >= b + WARM;
                const content = (
                  <>
                    {warm ? <Steam className="-top-5 left-1/2 -translate-x-1/2 text-crust/50" /> : null}
                    <span className="tabular-nums">{fmt(b)}</span>
                  </>
                );
                const cls = cn(
                  "absolute top-1/2 flex h-7 -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full px-2.5 text-[0.72rem] font-medium whitespace-nowrap transition-transform",
                  warm ? "bg-[image:var(--grad-crust)] text-paper shadow-md" : past ? "bg-cream text-cocoa-soft/70" : "bg-paper text-cocoa ring-1 ring-line-gold hover:scale-105",
                );
                return past || warm ? (
                  <span key={b} className={cls} style={{ left: pct(b) }}>
                    {content}
                  </span>
                ) : (
                  <a
                    key={b}
                    href={whatsappHref(reserveText(p, b))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                    style={{ left: pct(b) }}
                    title={`Păstrați-mi din șarja de ${fmt(b)}`}
                    aria-label={`Rezervă ${p.name} din șarja de la ${fmt(b)} pe WhatsApp`}
                  >
                    <Bell className="size-3 text-gold" aria-hidden="true" />
                    {content}
                  </a>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 text-sm text-cocoa-soft">
        <Bell className="size-4 text-gold" aria-hidden="true" />
        Atingeți o oră viitoare și vă păstrăm produsul din acea șarjă, cald, pe numele dumneavoastră.
      </p>
    </div>
  );
}

function StatusPill({ s }: { s: Status }) {
  if (s.kind === "warm")
    return (
      <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-[image:var(--grad-crust)] px-3.5 py-1.5 text-[0.8rem] font-medium text-paper shadow-md">
        <span className="size-1.5 rounded-full bg-paper motion-safe:animate-pulse" />
        Cald · scos la {fmt(s.at)}
      </span>
    );
  if (s.kind === "next")
    return (
      <span className="inline-flex shrink-0 items-center rounded-full bg-paper px-3.5 py-1.5 text-[0.8rem] ring-1 ring-line-gold">
        {s.inMin < 60 ? `în ${s.inMin} min` : `la ${fmt(s.at)}`}
      </span>
    );
  return <span className="inline-flex shrink-0 items-center rounded-full bg-cream px-3.5 py-1.5 text-[0.8rem] text-cocoa-soft">mâine dimineață</span>;
}

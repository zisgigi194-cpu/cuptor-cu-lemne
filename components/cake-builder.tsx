"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { CakePreview } from "@/components/cake-preview";
import { flyToCart } from "@/components/cart/fly";
import { CAKE_NOTICE_DAYS, CAKE_SIZES, type CakeChoice, EXTRAS, FILLINGS, FINISHES, SPONGES, cakePrice } from "@/lib/cakes";
import { useCart } from "@/lib/cart";
import { site, whatsappHref } from "@/lib/site";
import { cn, isoDateFromToday, lei } from "@/lib/utils";

const label = <T extends { id: string; label: string }>(list: readonly T[], id: string) => list.find((x) => x.id === id)?.label ?? "";

/**
 * Cake configurator. Five small choices on the left; on the right a drawn
 * cake that follows them, the live price, and two ways to order: straight
 * to WhatsApp as a pre-order, or into the basket with the rest.
 */
export function CakeBuilder() {
  const [c, setC] = useState<CakeChoice>({ size: "s12", sponge: "vanilie", filling: "mascarpone-fructe", finish: "flori", extras: [] });
  const [inscription, setInscription] = useState("");
  const [date, setDate] = useState("");
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const preview = useRef<HTMLDivElement>(null);

  const size = CAKE_SIZES.find((s) => s.id === c.size) ?? CAKE_SIZES[1];
  const finish = FINISHES.find((f) => f.id === c.finish) ?? FINISHES[0];
  const price = cakePrice(c);
  const perPortion = Math.round(price / size.portions);

  const [minDate] = useState(() => isoDateFromToday(CAKE_NOTICE_DAYS));

  const set = <K extends keyof CakeChoice>(key: K, value: CakeChoice[K]) => setC((prev) => ({ ...prev, [key]: value }));
  const toggleExtra = (id: string) => set("extras", c.extras.includes(id) ? c.extras.filter((e) => e !== id) : [...c.extras, id]);

  const summary = [
    `${size.label}, ${size.hint}`,
    `Blat: ${label(SPONGES, c.sponge)}`,
    `Cremă: ${label(FILLINGS, c.filling)}`,
    `Finisaj: ${finish.label}`,
    ...c.extras.map((id) => label(EXTRAS, id)),
  ];

  const message = [
    `Bună ziua, ${site.name}! Aș dori să precomand un tort:`,
    "",
    ...summary.map((s) => `• ${s}`),
    inscription ? `• Inscripție: „${inscription}”` : "",
    "",
    `Preț estimat: ${lei(price)}`,
    `Data ridicării: ${date || "de stabilit"}`,
    "",
    "Mulțumesc!",
  ]
    .filter((row, i, all) => row !== "" || all[i - 1] !== "")
    .join("\n");

  const onAdd = async () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
    await flyToCart(preview.current);
    add({
      key: `tort|${JSON.stringify(c)}|${inscription}`,
      name: `Tort ${size.label.toLowerCase()} · ${label(FILLINGS, c.filling)}`,
      detail: [size.hint, label(SPONGES, c.sponge), finish.label, inscription && `„${inscription}”`].filter(Boolean).join(" · "),
      price,
      preorderHours: CAKE_NOTICE_DAYS * 24,
    });
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <div className="space-y-12">
        <Step n={1} title="Mărimea" hint="Câți invitați aveți?">
          <div role="radiogroup" aria-label="Mărimea" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {CAKE_SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={c.size === s.id}
                onClick={() => set("size", s.id)}
                className={cn(
                  "group flex flex-col items-center rounded-2xl p-4 text-center ring-1 transition-[background-color,box-shadow,transform] duration-300 active:scale-[0.97]",
                  c.size === s.id ? "bg-[image:var(--grad-bordeaux)] text-paper ring-transparent shadow-lg" : "bg-paper ring-line hover:ring-gold",
                )}
              >
                <TierIcon tiers={s.tiers} active={c.size === s.id} />
                <span className="mt-2 font-serif text-lg">{s.label}</span>
                <span className={cn("text-xs", c.size === s.id ? "text-paper/75" : "text-cocoa-soft")}>{s.portions} porții</span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Blatul" hint="Baza tortului">
          <Swatches items={SPONGES} value={c.sponge} onChange={(id) => set("sponge", id)} name="Blatul" />
        </Step>

        <Step n={3} title="Crema" hint="Inima tortului">
          <Swatches items={FILLINGS} value={c.filling} onChange={(id) => set("filling", id)} name="Crema" />
        </Step>

        <Step n={4} title="Finisajul" hint="Cum arată pe masă">
          <div role="radiogroup" aria-label="Finisajul" className="grid gap-3 sm:grid-cols-2">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={c.finish === f.id}
                onClick={() => set("finish", f.id)}
                className={cn(
                  "flex items-center gap-4 rounded-2xl p-4 text-left ring-1 transition-[background-color,box-shadow] duration-300",
                  c.finish === f.id ? "bg-cocoa text-paper ring-cocoa" : "bg-paper ring-line hover:ring-gold",
                )}
              >
                <span className="size-10 shrink-0 rounded-full shadow-inner ring-2 ring-white/60" style={{ background: f.color }} />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-lg leading-tight">{f.label}</span>
                  <span className={cn("block text-xs", c.finish === f.id ? "text-paper/70" : "text-cocoa-soft")}>{f.note}</span>
                </span>
                <span className={cn("text-xs whitespace-nowrap", c.finish === f.id ? "text-gold-light" : "text-cocoa-soft")}>{f.delta ? `+${lei(f.delta)}/porție` : "inclus"}</span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={5} title="Detalii" hint="Opțional, dar memorabil">
          <div className="flex flex-wrap gap-2">
            {EXTRAS.map((e) => (
              <button key={e.id} type="button" aria-pressed={c.extras.includes(e.id)} onClick={() => toggleExtra(e.id)} className="chip">
                {c.extras.includes(e.id) ? <Check className="mr-1.5 size-3.5" aria-hidden="true" /> : null}
                {e.label}
                <span className="ml-2 text-xs opacity-70">+{lei(e.price)}</span>
              </button>
            ))}
          </div>
          {c.extras.includes("inscriptie") ? (
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-medium">Textul inscripției</span>
              <input value={inscription} onChange={(e) => setInscription(e.target.value.slice(0, 40))} className="input" placeholder="La mulți ani, Ana!" />
              <span className="mt-1 block text-xs text-cocoa-soft">{inscription.length}/40 caractere</span>
            </label>
          ) : null}
        </Step>
      </div>

      {/* Summary: sticky on desktop. */}
      <aside aria-label="Tortul vostru" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
        <div className="card toile overflow-hidden [--toile-opacity:0.35]">
          <div ref={preview} className="bg-[radial-gradient(70%_60%_at_50%_45%,#fff,transparent)] px-10 pt-8">
            <CakePreview
              tiers={size.tiers}
              sponge={SPONGES.find((s) => s.id === c.sponge)?.color ?? "#f3e2b8"}
              filling={FILLINGS.find((s) => s.id === c.filling)?.color ?? "#c2506a"}
              look={finish.look}
              gold={c.extras.includes("foita-aur")}
              className="mx-auto max-w-xs"
            />
          </div>
          <div className="space-y-5 p-6 md:p-8">
            <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="t-eyebrow text-bordeaux">Prețul estimat</p>
                <p className="mt-1 font-serif text-5xl font-[300] text-bordeaux tabular-nums" aria-live="polite">
                  {lei(price)}
                </p>
              </div>
              <p className="text-right text-sm text-cocoa-soft">
                {size.portions} porții
                <br />≈ {lei(perPortion)} / porție
              </p>
            </div>
            <ul className="space-y-1.5 text-sm">
              {summary.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="text-gold">✦</span>
                  {s}
                </li>
              ))}
            </ul>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Data ridicării</span>
              <input type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className="input" />
              <span className="mt-1 block text-xs text-cocoa-soft">Avem nevoie de cel puțin {CAKE_NOTICE_DAYS} zile pentru un tort făcut de la zero.</span>
            </label>
            <div className="grid gap-2">
              <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Precomandă pe WhatsApp
              </a>
              <button type="button" onClick={onAdd} className={cn("btn", added ? "btn-gold" : "btn-ghost")}>
                {added ? <Check className="size-4" aria-hidden="true" /> : <ShoppingBag className="size-4" aria-hidden="true" />}
                {added ? "În coș" : "Adaugă în coș"}
              </button>
            </div>
            <p className="text-center text-xs text-cocoa-soft">Avans 30% la confirmare. Degustare gratuită pentru torturile de peste 35 de porții.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint: string; children: React.ReactNode }) {
  return (
    <fieldset data-reveal>
      <legend className="mb-5 flex w-full items-baseline gap-4 border-b border-line pb-3">
        <span className="t-script text-4xl leading-none text-gold">{n}.</span>
        <span className="t-h3">{title}</span>
        <span className="ml-auto text-sm text-cocoa-soft">{hint}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Swatches({ items, value, onChange, name }: { items: Array<{ id: string; label: string; delta: number; color: string }>; value: string; onChange: (id: string) => void; name: string }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-3">
      {items.map((s) => (
        <button
          key={s.id}
          type="button"
          role="radio"
          aria-checked={value === s.id}
          onClick={() => onChange(s.id)}
          className={cn(
            "flex items-center gap-3 rounded-full py-2 pr-5 pl-2 ring-1 transition-[background-color,box-shadow] duration-300",
            value === s.id ? "bg-cocoa text-paper ring-cocoa" : "bg-paper ring-line hover:ring-gold",
          )}
        >
          <span className={cn("size-8 rounded-full ring-2 transition-transform duration-500", value === s.id ? "scale-110 ring-gold-light" : "ring-white")} style={{ background: s.color }} />
          <span className="text-sm">{s.label}</span>
          {s.delta ? <span className={cn("text-xs", value === s.id ? "text-gold-light" : "text-cocoa-soft")}>+{lei(s.delta)}</span> : null}
        </button>
      ))}
    </div>
  );
}

function TierIcon({ tiers, active }: { tiers: number; active: boolean }) {
  return (
    <svg viewBox="0 0 40 32" className={cn("h-8 w-10", active ? "text-gold-light" : "text-gold")} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="4" y="22" width="32" height="8" rx="2" />
        {tiers > 1 ? <rect x="9" y="14" width="22" height="8" rx="2" /> : null}
        {tiers > 2 ? <rect x="13" y="6" width="14" height="8" rx="2" /> : null}
      </g>
    </svg>
  );
}

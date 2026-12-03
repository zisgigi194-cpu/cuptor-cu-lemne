"use client";

import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { flyToCart } from "@/components/cart/fly";
import { Photo } from "@/components/photo";
import { useCart } from "@/lib/cart";
import { BOXES, EVENT_PRICES, EVENT_TYPES, type EventType, eventEstimate } from "@/lib/events";
import { site, whatsappHref } from "@/lib/site";
import { cn, lei } from "@/lib/utils";

/**
 * Guests in, trays out: pick the occasion and the head count, see how many
 * mini-cakes, savoury bites and cake portions that takes, and the price
 * with the volume thank-you discount. Sends the request on WhatsApp.
 */
export function EventPlanner() {
  const [type, setType] = useState<EventType>("botez");
  const [guests, setGuests] = useState(40);
  const [date, setDate] = useState("");
  const e = eventEstimate(type, guests);
  const typeLabel = EVENT_TYPES.find((t) => t.id === type)?.label ?? "";

  const rows = [
    { label: "Mini-prăjituri asortate", hint: "baklava, șobiyet, mini-ecler, savarină", qty: e.mini, unit: EVENT_PRICES.mini, suffix: "buc." },
    { label: "Sărățele de patiserie", hint: "mini-pateu, merdenea, börek, pide", qty: e.sarate, unit: EVENT_PRICES.sarate, suffix: "buc." },
    { label: "Tort", hint: "la alegere, din configurator", qty: e.tort, unit: EVENT_PRICES.tort, suffix: "porții" },
  ].filter((r) => r.qty > 0);

  const message = [
    `Bună ziua, ${site.name}! Organizez un eveniment și aș dori o ofertă:`,
    "",
    `• Tip: ${typeLabel}`,
    `• Invitați: ${guests}`,
    `• Data: ${date || "de stabilit"}`,
    ...rows.map((r) => `• ${r.label}: ${r.qty} ${r.suffix}`),
    "",
    `Estimare de pe site: ${lei(e.final)}`,
  ].join("\n");

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1fr_1fr]">
      <div className="space-y-8 p-6 md:p-10">
        <div>
          <p className="t-eyebrow text-bordeaux">1. Ocazia</p>
          <div role="radiogroup" aria-label="Ocazia" className="mt-4 flex flex-wrap gap-2">
            {EVENT_TYPES.map((t) => (
              <button key={t.id} type="button" role="radio" aria-checked={type === t.id} onClick={() => setType(t.id)} className="chip">
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="t-eyebrow text-bordeaux">2. Invitați</p>
          <div className="mt-4 flex items-center gap-4">
            <button type="button" onClick={() => setGuests((g) => Math.max(10, g - 5))} className="grid size-12 place-items-center rounded-full ring-1 ring-line hover:bg-cream" aria-label="Mai puțini invitați">
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <output className="w-24 text-center font-serif text-6xl font-[300] text-bordeaux tabular-nums" aria-live="polite">
              {guests}
            </output>
            <button type="button" onClick={() => setGuests((g) => Math.min(300, g + 5))} className="grid size-12 place-items-center rounded-full ring-1 ring-line hover:bg-cream" aria-label="Mai mulți invitați">
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <input
            type="range"
            min={10}
            max={300}
            step={5}
            value={guests}
            onChange={(ev) => setGuests(Number(ev.target.value))}
            aria-label="Număr de invitați"
            className="mt-5 w-full accent-[var(--bordeaux)]"
          />
          <div className="mt-1 flex justify-between text-xs text-cocoa-soft">
            <span>10</span>
            <span>40 · −5%</span>
            <span>80 · −10%</span>
            <span>300</span>
          </div>
        </div>

        <label className="block">
          <span className="t-eyebrow text-bordeaux">3. Data</span>
          <input type="date" value={date} onChange={(ev) => setDate(ev.target.value)} className="input mt-4" />
        </label>
      </div>

      <div className="linen flex flex-col bg-[image:var(--grad-cocoa)] p-6 text-paper md:p-10">
        <p className="t-script text-4xl text-gold-light">Pentru {guests} de invitați</p>
        <ul className="mt-6 divide-y divide-white/10">
          {rows.map((r) => (
            <li key={r.label} className="flex items-baseline justify-between gap-4 py-4">
              <span>
                <span className="block font-serif text-lg">{r.label}</span>
                <span className="text-xs text-paper/60">{r.hint}</span>
              </span>
              <span className="text-right whitespace-nowrap">
                <span className="block font-serif text-2xl tabular-nums">
                  {r.qty} <span className="text-sm text-paper/60">{r.suffix}</span>
                </span>
                <span className="text-xs text-paper/60">{lei(r.qty * r.unit)}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto border-t border-white/15 pt-6">
          {e.discount ? (
            <p className="text-sm text-gold-light">
              Mulțumim că sunteți mulți: −{Math.round(e.discount * 100)}% ({lei(e.total)} → {lei(e.final)})
            </p>
          ) : null}
          <div className="mt-2 flex items-end justify-between">
            <span className="t-eyebrow text-paper/70">Estimare</span>
            <span className="font-serif text-5xl font-[300] tabular-nums" aria-live="polite">
              {lei(e.final)}
            </span>
          </div>
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6 w-full">
            Cere oferta pe WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-paper/55">Vă răspundem în aceeași zi, cu meniul complet și o degustare.</p>
        </div>
      </div>
    </div>
  );
}

/** Ready-made boxes, straight into the basket. */
export function BoxCard({ box }: { box: (typeof BOXES)[number] }) {
  const add = useCart((s) => s.add);
  const ref = useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState(false);
  const onAdd = async () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    await flyToCart(ref.current);
    add({ key: box.id, name: box.name, detail: box.serves, price: box.price, preorderHours: box.preorderHours });
  };
  return (
    <article data-reveal className="group card flex flex-col p-3">
      <div ref={ref}>
        <Photo alt={box.name} file={`cutii/${box.id}.webp`} icon="coffee" tone="pistachio" className="aspect-[5/4] rounded-[1.3rem]" />
      </div>
      <div className="flex flex-1 flex-col px-3 pt-5 pb-2">
        <p className="t-script text-2xl leading-none text-gold">{box.accent}</p>
        <h3 className="t-h3 mt-1">{box.name}</h3>
        <p className="t-eyebrow mt-2 text-[0.6rem] text-bordeaux">{box.serves}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-cocoa-soft">
          {box.contents.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-gold">✦</span>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <span className="t-price text-bordeaux">{lei(box.price)}</span>
          <button type="button" onClick={onAdd} className={cn("btn btn-sm", added ? "btn-gold" : "btn-primary")}>
            {added ? <Check className="size-4" aria-hidden="true" /> : <ShoppingBag className="size-4" aria-hidden="true" />}
            {added ? "Adăugat" : "Adaugă"}
          </button>
        </div>
      </div>
    </article>
  );
}

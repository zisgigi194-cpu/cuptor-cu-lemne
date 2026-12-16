"use client";

import { Check, MessageCircle, Minus, Phone, Plus, ShoppingBag, Store, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LogoBadge } from "@/components/brand";
import { lockScroll } from "@/components/smooth-scroll";
import { cartCount, cartTotal, missingForMinimum, orderMessage, resolveLines, useCart, waivesMinimum } from "@/lib/cart";
import { MIN_ORDER, photoSrc, productHref, qtyLabel, ron } from "@/lib/catalog";
import { HOURS, localNow } from "@/lib/hours";
import { site, telHref, whatsappHref } from "@/lib/site";
import { cn, isoDateFromToday } from "@/lib/utils";

/** Pickup slots every 30 minutes, from opening to half an hour before the latest closing. */
const TIMES = Array.from({ length: 29 }, (_, i) => {
  const minutes = 6 * 60 + 30 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${minutes % 60 ? "30" : "00"}`;
});

/** Loads the saved basket after mount, so server and client agree on first paint. */
export function CartHydrator() {
  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);
  return null;
}

/**
 * The basket, as a sheet: from the right on desktop, from the bottom on
 * phones. Lines with steppers, a bar towards the 50 RON minimum, then name,
 * day and hour, and one button that opens WhatsApp with the order written
 * out. The shop confirms; the order is ready when the guest walks in.
 */
export function BasketDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const rawLines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const pickup = useCart((s) => s.pickup);
  const setPickup = useCart((s) => s.setPickup);
  const [sent, setSent] = useState(false);
  const [minDate] = useState(() => isoDateFromToday(1));
  const [errors, setErrors] = useState<{ name?: string; day?: string }>({});

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.documentElement.classList.add("sheet-open");
      lockScroll(true);
    } else if (!open && el.open) el.close();
  }, [open]);

  const lines = useMemo(() => resolveLines(rawLines), [rawLines]);
  const count = cartCount(lines);
  const total = cartTotal(lines);
  const missing = missingForMinimum(total, lines);
  const waived = waivesMinimum(lines) && total < MIN_ORDER;
  const progress = waived ? 1 : Math.min(1, total / MIN_ORDER);
  const otherDay = pickup.day !== "Azi" && pickup.day !== "Mâine";
  const todayClosed = (() => {
    const { day, hour } = localNow();
    return hour >= HOURS[day][1] - 0.5;
  })();

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (missing > 0) return;
    const next: typeof errors = {};
    if (pickup.name.trim().length < 2) next.name = "Cum vă numiți? Scriem numele pe comandă.";
    if (pickup.day === "Altă zi") next.day = "Alegeți data ridicării.";
    if (pickup.day === "Azi" && todayClosed) next.day = "Azi am închis. Alegeți mâine sau altă zi.";
    setErrors(next);
    if (Object.keys(next).length) return;
    window.open(whatsappHref(orderMessage(lines, pickup)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Coșul dumneavoastră"
      onClose={() => {
        document.documentElement.classList.remove("sheet-open");
        lockScroll(false);
        setOpen(false);
        setSent(false);
      }}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
      className="sheet fixed inset-0 h-dvh w-full"
    >
      <div
        data-lenis-prevent
        className="sheet-panel toile absolute inset-x-0 bottom-0 flex max-h-[94dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-ivory [--toile-opacity:0.35] sm:inset-y-3 sm:right-3 sm:left-auto sm:max-h-none sm:w-[460px] sm:rounded-[2rem] sm:shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)]"
      >
        <div className="awning h-2 shrink-0" aria-hidden="true" />
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <h2 className="t-h3 flex items-center gap-2.5">
            <ShoppingBag aria-hidden="true" className="size-5 text-bordeaux" strokeWidth={1.5} />
            Comanda ta
          </h2>
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-ghost btn-sm !px-3" aria-label="Închide coșul">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-y-auto p-8 text-center">
            <LogoBadge className="w-40" sizes="160px" />
            <p className="t-script text-6xl text-bordeaux">Mulțumim!</p>
            <p className="t-lead max-w-xs">S-a deschis WhatsApp cu comanda. Trimiteți mesajul, iar noi vă confirmăm. Când intrați în magazin, comanda e deja pregătită.</p>
            <p className="text-sm text-cocoa-soft">Nu s-a deschis WhatsApp? Sunați-ne la {site.phoneDisplay}.</p>
            <div className="mt-2 flex w-full flex-col gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  clear();
                  dialog.current?.close();
                }}
              >
                Am trimis, golește coșul
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>
                Înapoi la comandă
              </button>
            </div>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="t-script text-5xl text-gold">Coșul e gol</p>
            <p className="t-lead max-w-xs">Alegeți din vitrină și vă pregătim totul până ajungeți.</p>
            <Link href="/produse" onClick={() => dialog.current?.close()} className="btn btn-primary">
              Vezi produsele
            </Link>
          </div>
        ) : (
          <form onSubmit={send} className="flex min-h-0 flex-1 flex-col" noValidate>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              <ol className="mb-5 grid grid-cols-3 gap-1.5 text-center text-[0.7rem] leading-tight text-cocoa-soft">
                {[
                  [MessageCircle, "Primim pe WhatsApp"],
                  [Check, "Confirmăm"],
                  [Store, "Intrați și e gata"],
                ].map(([Icon, label], i) => {
                  const I = Icon as typeof Check;
                  return (
                    <li key={i} className="flex flex-col items-center gap-1 rounded-xl bg-paper/80 px-1.5 py-2 ring-1 ring-line">
                      <I className="size-4 text-bordeaux" aria-hidden="true" />
                      {label as string}
                    </li>
                  );
                })}
              </ol>

              <ul className="space-y-2.5">
                {lines.map((line) => (
                  <li key={line.key} className="flex gap-3 rounded-2xl bg-paper p-2 ring-1 ring-line">
                    <Link href={productHref(line.slug)} onClick={() => dialog.current?.close()} className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-parchment">
                      <Image src={photoSrc(line.photo)} alt="" fill sizes="64px" quality={70} className="object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif leading-tight font-[450]">{line.name}</p>
                      <p className="text-xs text-cocoa-soft">
                        {line.variant ? `${line.variant} · ` : ""}
                        {ron(line.price)} / {line.unit}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <div className="flex items-center rounded-full bg-ivory ring-1 ring-line">
                          <button type="button" onClick={() => setQty(line.key, line.qty - line.step)} className="grid size-9 place-items-center rounded-full hover:bg-cream" aria-label={`Mai puțin: ${line.name}`}>
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[3.4rem] text-center text-sm font-medium tabular-nums" aria-live="polite">
                            {qtyLabel(line.qty, line.unit)}
                          </span>
                          <button type="button" onClick={() => setQty(line.key, line.qty + line.step)} className="grid size-9 place-items-center rounded-full hover:bg-cream" aria-label={`Mai mult: ${line.name}`}>
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-serif tabular-nums italic">{ron(line.price * line.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <fieldset className="mt-6 space-y-4">
                <legend className="t-eyebrow mb-3 text-bordeaux">Ridicare din magazin</legend>
                <Field label="Numele" error={errors.name}>
                  <input value={pickup.name} onChange={(e) => setPickup({ name: e.target.value })} autoComplete="name" className="input" placeholder="Pe ce nume pregătim comanda" />
                </Field>
                <div>
                  <span className="mb-1.5 block text-sm font-medium">Ziua</span>
                  <div className="flex flex-wrap gap-2">
                    {["Azi", "Mâine", "Altă zi"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        disabled={d === "Azi" && todayClosed}
                        aria-pressed={d === "Altă zi" ? otherDay : pickup.day === d}
                        onClick={() => setPickup({ day: d })}
                        className="chip disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                  {otherDay ? (
                    <input
                      type="date"
                      aria-label="Data ridicării"
                      className="input mt-2"
                      min={minDate}
                      value={/^\d{4}-/.test(pickup.day) ? pickup.day : ""}
                      onChange={(e) => setPickup({ day: e.target.value || "Altă zi" })}
                    />
                  ) : null}
                  {errors.day ? (
                    <span role="alert" className="mt-1 block text-sm text-raspberry">
                      {errors.day}
                    </span>
                  ) : null}
                </div>
                <Field label="Ora la care veniți (opțional)">
                  <select value={pickup.time} onChange={(e) => setPickup({ time: e.target.value })} className="input">
                    <option value="">Oricând în program</option>
                    {TIMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Mențiuni (opțional)">
                  <textarea value={pickup.notes} onChange={(e) => setPickup({ notes: e.target.value })} rows={2} className="input min-h-20 py-3" placeholder="Feliată, ambalată separat..." />
                </Field>
              </fieldset>
            </div>

            <div className="shrink-0 border-t border-line bg-paper/95 px-5 pt-3.5 pb-[max(0.9rem,env(safe-area-inset-bottom))] backdrop-blur">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-cocoa-soft">
                  Total estimat · {count} {count === 1 ? "produs" : "produse"}
                </span>
                <span className="t-price text-bordeaux">{ron(total)}</span>
              </div>
              <div className="mt-2.5" aria-live="polite">
                <div className="h-1.5 overflow-hidden rounded-full bg-cream" aria-hidden="true">
                  <div className={cn("h-full rounded-full transition-[width] duration-500", missing ? "bg-[image:var(--grad-gold)]" : "bg-[#4f9a5b]")} style={{ width: `${progress * 100}%` }} />
                </div>
                <p className={cn("mt-1.5 text-xs", missing ? "text-cocoa" : "text-[#2f6b3a]")}>
                  {missing ? (
                    <>
                      Comanda minimă este {ron(MIN_ORDER)}. Mai adăugați <strong>{ron(missing)}</strong>.
                    </>
                  ) : waived ? (
                    "Pachetul pentru înmormântare se poate comanda fără minim. Plata se face în magazin, la ridicare."
                  ) : (
                    "Ați atins comanda minimă. Plata se face în magazin, la ridicare."
                  )}
                </p>
              </div>
              {missing ? (
                <Link href="/produse" onClick={() => dialog.current?.close()} className="btn btn-gold mt-3 w-full">
                  Mai adaug produse
                </Link>
              ) : (
                <button type="submit" className="btn btn-primary mt-3 w-full">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Trimite comanda pe WhatsApp
                </button>
              )}
              <a href={telHref} className="mt-1 flex items-center justify-center gap-2 py-1.5 text-sm text-cocoa-soft hover:text-cocoa">
                <Phone aria-hidden="true" className="size-3.5" />
                sau sunați: {site.phoneDisplay}
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-sm text-raspberry">
          {error}
        </span>
      ) : null}
    </label>
  );
}

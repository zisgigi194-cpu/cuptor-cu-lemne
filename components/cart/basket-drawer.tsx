"use client";

import { Minus, Phone, Plus, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Monogram } from "@/components/brand";
import { Photo } from "@/components/photo";
import { lockScroll } from "@/components/smooth-scroll";
import { cartCount, cartTotal, maxNotice, orderMessage, useCart } from "@/lib/cart";
import { site, telHref, whatsappHref } from "@/lib/site";
import { cn, isoDateFromToday, lei } from "@/lib/utils";

/** Pickup slots every 30 minutes, inside opening hours. */
const TIMES = Array.from({ length: 26 }, (_, i) => {
  const minutes = 7 * 60 + i * 30;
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
 * phones. Lines with steppers, then name / phone / day / hour, then one
 * button that opens WhatsApp with the order written out. Pay on pickup.
 */
export function BasketDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const pickup = useCart((s) => s.pickup);
  const setPickup = useCart((s) => s.setPickup);
  const [sent, setSent] = useState(false);
  const [minDate] = useState(() => isoDateFromToday(2));
  const [errors, setErrors] = useState<{ name?: string; phone?: string; day?: string }>({});

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.documentElement.classList.add("sheet-open");
      lockScroll(true);
    } else if (!open && el.open) el.close();
  }, [open]);

  const count = cartCount(lines);
  const total = cartTotal(lines);
  const notice = maxNotice(lines);
  /* Long-notice items cannot be picked up today; very long ones not tomorrow either. */
  const days = [
    { id: "Azi", disabled: notice >= 12 },
    { id: "Mâine", disabled: notice > 24 },
    { id: "Altă zi", disabled: false },
  ];
  const otherDay = pickup.day !== "Azi" && pickup.day !== "Mâine";

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (pickup.name.trim().length < 2) next.name = "Cum vă numiți?";
    if (pickup.phone.replace(/\D/g, "").length < 10) next.phone = "Avem nevoie de un număr de telefon valid.";
    if (days.find((d) => d.id === pickup.day)?.disabled || pickup.day === "Altă zi") next.day = "Alegeți o zi de ridicare.";
    setErrors(next);
    if (Object.keys(next).length) return;
    window.open(whatsappHref(orderMessage(lines, pickup)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Coșul tău"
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
        className="sheet-panel toile absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[2rem] bg-ivory [--toile-opacity:0.35] sm:inset-y-3 sm:right-3 sm:left-auto sm:max-h-none sm:w-[460px] sm:rounded-[2rem] sm:shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)]"
      >
        <div className="awning h-2 shrink-0" aria-hidden="true" />
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 className="t-h3 flex items-center gap-2.5">
            <ShoppingBag aria-hidden="true" className="size-5 text-bordeaux" strokeWidth={1.5} />
            Comanda ta
          </h2>
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-ghost btn-sm !px-3" aria-label="Închide coșul">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <Monogram className="size-16 text-gold" />
            <p className="t-script text-6xl text-bordeaux">Mulțumim!</p>
            <p className="t-lead max-w-xs">S-a deschis WhatsApp cu comanda. Trimiteți mesajul și vă confirmăm noi ora de ridicare.</p>
            <p className="text-sm text-cocoa-soft">Nu s-a deschis? Sunați-ne la {site.phoneDisplay}.</p>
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
        ) : count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="t-script text-6xl text-gold">Hai, nu fi timid</p>
            <p className="t-lead">Coșul e încă gol. Covrigii sunt calzi.</p>
            <Link href="/produse" onClick={() => dialog.current?.close()} className="btn btn-primary">
              Vezi vitrina
            </Link>
          </div>
        ) : (
          <form onSubmit={send} className="flex min-h-0 flex-1 flex-col" noValidate>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              <ul className="space-y-3">
                {lines.map((line) => (
                  <li key={line.key} className="flex gap-3 rounded-2xl bg-paper p-2.5 ring-1 ring-line">
                    <Photo alt={line.name} tone="cream" icon="croissant" label={false} className="size-16 shrink-0 rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif leading-tight font-[450]">{line.name}</p>
                      {line.detail ? <p className="text-sm text-cocoa-soft">{line.detail}</p> : null}
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <div className="flex items-center rounded-full ring-1 ring-line">
                          <button type="button" onClick={() => setQty(line.key, line.qty - 1)} className="grid size-8 place-items-center rounded-full hover:bg-cream" aria-label={`Scade ${line.name}`}>
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium tabular-nums" aria-live="polite">
                            {line.qty}
                          </span>
                          <button type="button" onClick={() => setQty(line.key, line.qty + 1)} className="grid size-8 place-items-center rounded-full hover:bg-cream" aria-label={`Încă un ${line.name}`}>
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-serif italic tabular-nums">{lei(line.price * line.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <fieldset className="mt-7 space-y-4">
                <legend className="t-eyebrow mb-3 text-bordeaux">Ridicare din magazin</legend>
                <Field label="Nume" error={errors.name}>
                  <input value={pickup.name} onChange={(e) => setPickup({ name: e.target.value })} autoComplete="name" className="input" placeholder="Numele dumneavoastră" />
                </Field>
                <Field label="Telefon" error={errors.phone}>
                  <input value={pickup.phone} onChange={(e) => setPickup({ phone: e.target.value })} autoComplete="tel" inputMode="tel" type="tel" className="input" placeholder="07xx xxx xxx" />
                </Field>
                <div>
                  <span className="mb-1.5 block text-sm font-medium">Ziua</span>
                  <div className="flex flex-wrap gap-2">
                    {days.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        disabled={d.disabled}
                        aria-pressed={d.id === "Altă zi" ? otherDay : pickup.day === d.id}
                        onClick={() => setPickup({ day: d.id === "Altă zi" ? "Altă zi" : d.id })}
                        className="chip disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        {d.id}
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
                  {notice ? (
                    <p className="mt-2 text-xs text-cocoa-soft">Unele produse se fac la comandă și au nevoie de {notice} ore de pregătire.</p>
                  ) : null}
                  {errors.day ? (
                    <span role="alert" className="mt-1 block text-sm text-raspberry">
                      {errors.day}
                    </span>
                  ) : null}
                </div>
                <Field label="Ora (opțional)">
                  <select value={pickup.time} onChange={(e) => setPickup({ time: e.target.value })} className="input">
                    <option value="">Oricând în program</option>
                    {TIMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Mențiuni (opțional)">
                  <textarea value={pickup.notes} onChange={(e) => setPickup({ notes: e.target.value })} rows={2} className="input min-h-20 py-3" placeholder="Feliată, ambalaj cadou, un bilețel..." />
                </Field>
              </fieldset>
            </div>

            <div className="shrink-0 border-t border-line bg-paper/90 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
              <div className="flex items-baseline justify-between">
                <span className="t-eyebrow text-cocoa-soft">Total</span>
                <span className="t-price text-bordeaux">{lei(total)}</span>
              </div>
              <p className="mt-1 text-xs text-cocoa-soft">Plata la ridicare, numerar sau card.</p>
              <button type="submit" className="btn btn-primary mt-3 w-full">
                Trimite comanda pe WhatsApp
              </button>
              <a href={telHref} className={cn("mt-1 flex items-center justify-center gap-2 py-2 text-sm text-cocoa-soft hover:text-cocoa")}>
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

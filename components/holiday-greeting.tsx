"use client";

import { MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lockScroll } from "@/components/smooth-scroll";
import { photoSrc } from "@/lib/catalog";
import { whatsappHref } from "@/lib/site";

/** One dismiss lasts the season. After 7 January 2027 the wish is gone. */
const STORAGE_KEY = "sarbatori-2026";
const END = Date.parse("2027-01-08T00:00:00");
const WHATSAPP = "Bună ziua! Aș vrea să comand pentru sărbători.";

function remember() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* Private mode: the wish simply will not stick. */
  }
}

/**
 * A short December note, once per browser. Native dialog so Escape, the
 * backdrop and the X all close it, and focus stays inside. WhatsApp opens
 * with the holiday line already written.
 */
export function HolidayGreeting() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);

  /* Decide after mount, so the server and the first paint agree (nothing). */
  useEffect(() => {
    if (Date.now() >= END) return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      return;
    }
    setShow(true);
  }, []);

  /* Wait a second so the hero can paint before the card covers it. */
  useEffect(() => {
    if (!show) return;
    const el = dialog.current;
    if (!el) return;
    const timer = window.setTimeout(() => {
      if (el.open) return;
      el.showModal();
      lockScroll(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [show]);

  if (!show) return null;

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sarbatori-titlu"
      onClose={() => {
        remember();
        lockScroll(false);
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      className="greeting fixed inset-0 h-dvh w-full p-4"
    >
      <div className="greeting-card relative w-full max-w-[22rem] overflow-hidden rounded-[1.75rem] bg-ivory shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)]">
        <div className="awning h-2" aria-hidden="true" />
        <div className="relative aspect-[3/2]">
          <Image src={photoSrc("prajituri-baclava-cu-fistic-1")} alt="Baclava cu fistic" fill sizes="22rem" quality={70} className="object-cover" />
          <button type="button" onClick={close} aria-label="Închide" className="absolute top-3 right-3 z-[2] grid size-10 place-items-center rounded-full bg-paper/92 text-cocoa shadow ring-1 ring-black/5">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="flex flex-col gap-4 px-5 py-5 text-center">
          <h2 id="sarbatori-titlu" className="t-script text-[2.6rem] leading-none text-bordeaux">
            Sărbători fericite.
          </h2>
          <p className="text-[0.95rem] leading-relaxed text-cocoa-soft">Pâine, covrigi și dulciuri pentru masă. Le pregătim și le găsiți gata când intrați în magazin.</p>
          <div className="flex flex-col gap-2">
            <a href={whatsappHref(WHATSAPP)} target="_blank" rel="noopener noreferrer" onClick={close} className="btn btn-primary h-12 w-full">
              <MessageCircle aria-hidden="true" className="size-4" />
              Comandă pe WhatsApp
            </a>
            <Link href="/produse" onClick={close} className="btn btn-ghost h-12 w-full">
              Vezi produsele
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

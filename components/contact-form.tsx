"use client";

import { useState } from "react";
import { site, whatsappHref } from "@/lib/site";

/** A short note that opens as a WhatsApp message or an e-mail. No backend. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Comandă");
  const [text, setText] = useState("");
  const body = `Bună ziua! Sunt ${name || "..."}. Subiect: ${topic}.\n\n${text}`;
  const ready = name.trim().length > 1 && text.trim().length > 3;

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Numele</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="input" />
      </label>
      <div>
        <span className="mb-1.5 block text-sm font-medium">Despre ce?</span>
        <div className="flex flex-wrap gap-2">
          {["Comandă", "Tort", "Eveniment", "Colaborare", "Altceva"].map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className="chip">
              {t}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Mesajul</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className="input min-h-32 py-3" />
      </label>
      <div className="grid gap-2 sm:grid-cols-2">
        <a
          aria-disabled={!ready}
          href={ready ? whatsappHref(body) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          Trimite pe WhatsApp
        </a>
        <a
          aria-disabled={!ready}
          href={ready ? `mailto:${site.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}` : undefined}
          className="btn btn-ghost aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          Trimite pe e-mail
        </a>
      </div>
    </form>
  );
}

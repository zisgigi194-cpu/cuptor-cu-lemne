"use client";

import { useEffect, useState } from "react";
import { openState, type OpenState } from "@/lib/hours";
import { cn } from "@/lib/utils";

/**
 * "Deschis · până la 20:00" with a live dot. Client only (the server cannot
 * know the visitor's "now"), refreshed each minute.
 */
export function OpenStatus({ className, short, onDark }: { className?: string; short?: boolean; onDark?: boolean }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(openState());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center gap-2 rounded-full px-3.5 text-[0.8rem] font-medium whitespace-nowrap",
        onDark ? "bg-white/10 text-paper ring-1 ring-white/20" : "bg-paper/80 text-cocoa ring-1 ring-line backdrop-blur",
        !state && "invisible",
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex size-2">
        {state?.open ? <span className="absolute inset-0 rounded-full bg-[#4f9a5b] motion-safe:animate-[ping-soft_1.8s_ease-out_infinite]" /> : null}
        <span className={cn("relative size-2 rounded-full", state?.open ? "bg-[#4f9a5b]" : "bg-raspberry")} />
      </span>
      {state ? (short ? (state.open ? "Deschis acum" : "Închis acum") : state.label) : "Program"}
    </span>
  );
}

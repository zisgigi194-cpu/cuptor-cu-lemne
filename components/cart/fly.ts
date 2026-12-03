"use client";

import gsap from "gsap";

/**
 * Sends a small round "macaron" from `source` to whichever basket button is
 * visible ([data-cart-target]), on a soft arc. Resolves when it lands.
 * Skipped under reduced motion.
 */
export function flyToCart(source: HTMLElement | null) {
  return new Promise<void>((resolve) => {
    if (!source || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return resolve();
    const target = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]")).find(
      (el) => el.offsetParent !== null && el.getBoundingClientRect().width > 0,
    );
    if (!target) return resolve();

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const size = 56;
    const blob = document.createElement("div");
    Object.assign(blob.style, {
      position: "fixed",
      left: `${from.left + from.width / 2 - size / 2}px`,
      top: `${from.top + from.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "999px",
      background: "var(--grad-gold)",
      boxShadow: "0 0 0 3px var(--paper), 0 12px 24px -8px rgb(44 27 19 / .5)",
      zIndex: "100",
      pointerEvents: "none",
    });
    document.body.appendChild(blob);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    gsap
      .timeline({
        onComplete: () => {
          blob.remove();
          resolve();
        },
      })
      .fromTo(blob, { scale: 0.2 }, { scale: 1.1, duration: 0.3, ease: "back.out(2.5)" })
      .to(blob, { x: dx, duration: 0.75, ease: "power2.inOut" }, 0.22)
      .to(blob, { y: dy, duration: 0.75, ease: "back.in(1.3)" }, 0.22)
      .to(blob, { scale: 0.3, duration: 0.75, ease: "power2.in" }, 0.22);
  });
}

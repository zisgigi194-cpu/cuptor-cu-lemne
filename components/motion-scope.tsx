"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One motion engine for every page. Server components only mark elements
 * with data attributes; this wrapper finds them in its subtree and plays:
 *
 *   [data-split]     letters rise out of a soft blur, like flour settling (SplitText)
 *   [data-reveal]    rise and fade, batched as they scroll in
 *   [data-curtain]   image unveils bottom-up while its content settles from a zoom
 *   [data-pop]       seal / badge pops with a small twist (value = final angle)
 *   [data-parallax]  drifts by its value (in %) while it crosses the screen
 *   [data-count]     counts up to its number
 *   [data-draw]      SVG ornament strokes draw themselves
 *
 * Elements start hidden through html.m (layout head script), so nothing
 * flashes before the engine runs. Reduced motion: everything shows, nothing moves.
 */
export function MotionScope({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      (window as unknown as { __motion?: boolean }).__motion = true;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-reveal], [data-pop], [data-curtain], [data-split] .ch"), { autoAlpha: 1 });
        scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count ?? el.textContent;
        });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const fold = window.innerHeight;
        const isAbove = (el: Element) => el.getBoundingClientRect().top < fold * 0.92;

        /* Letters rise out of a blur, per line. First-screen lines play at once. */
        gsap.utils.toArray<HTMLElement>("[data-split]", scope).forEach((line) => {
          const chars = line.querySelectorAll(".ch");
          const tween = gsap.fromTo(
            chars,
            { autoAlpha: 0, yPercent: 70, rotate: 8, filter: "blur(10px)" },
            {
              autoAlpha: 1,
              yPercent: 0,
              rotate: 0,
              filter: "blur(0px)",
              duration: 1.25,
              ease: "expo.out",
              stagger: 0.026,
              delay: Number(line.dataset.splitDelay ?? 0),
              paused: true,
              clearProps: "filter",
            },
          );
          if (isAbove(line)) tween.play();
          else ScrollTrigger.create({ trigger: line, start: "top 88%", once: true, onEnter: () => tween.play() });
        });

        /* Plain reveals, batched so a row arrives together. */
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope);
        gsap.set(reveals, { autoAlpha: 0, y: 36 });
        ScrollTrigger.batch(reveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              delay: Number((batch[0] as HTMLElement).dataset.reveal || 0),
              clearProps: "transform",
            }),
        });

        /* Curtain: the frame opens from the bottom while the picture settles. */
        gsap.utils.toArray<HTMLElement>("[data-curtain]", scope).forEach((el) => {
          const inner = el.firstElementChild;
          const tl = gsap.timeline({
            paused: true,
            delay: Number(el.dataset.curtain || 0),
          });
          tl.fromTo(
            el,
            { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
          );
          if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out", clearProps: "transform" }, 0.15);
          if (isAbove(el)) tl.play();
          else ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
        });

        /* Seals and badges. */
        gsap.utils.toArray<HTMLElement>("[data-pop]", scope).forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.5, rotation: -25 },
            {
              autoAlpha: 1,
              scale: 1,
              rotation: Number(el.dataset.pop || 0),
              duration: 1.2,
              ease: "back.out(1.8)",
              delay: isAbove(el) ? 0.9 : 0,
              scrollTrigger: isAbove(el) ? undefined : { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        /* Parallax drift. */
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
          const amount = Number(el.dataset.parallax || 12);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });

        /* Counters. */
        gsap.utils.toArray<HTMLElement>("[data-count]", scope).forEach((el) => {
          const target = Number(el.dataset.count);
          const state = { value: 0 };
          el.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 2.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
        });

        /* Ornaments draw themselves (paths need pathLength="1"). */
        gsap.utils.toArray<SVGElement>("[data-draw]", scope).forEach((svg) => {
          const paths = svg.querySelectorAll("path, line, circle");
          gsap.fromTo(
            paths,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 1.8,
              ease: "power2.inOut",
              stagger: 0.08,
              scrollTrigger: isAbove(svg) ? undefined : { trigger: svg, start: "top 92%", once: true },
            },
          );
        });
      });

      /* Images and fonts change heights after load; re-measure once. */
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener("load", refresh);
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ScrollReveal.module.css";

/*
 * Lets parts of a page ease in the first time they are scrolled into view.
 * Components mark what may move: `data-reveal` on one element, or
 * `data-reveal-children` on a grid whose items follow each other. The marks do
 * nothing on pages without this wrapper. A mark inside another mark is skipped,
 * so nothing fades twice.
 *
 * Only what is below the fold gets hidden, and only from here: without
 * JavaScript, or with reduced motion, everything is simply there.
 */

const TARGETS = "[data-reveal], [data-reveal-children] > *";

/** Between items that come into view together. */
const STAGGER_MS = 80;
const MAX_STEPS = 5;

export function ScrollReveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Measure everything first, then hide, so the page is laid out only once.
    const below = [...root.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (element) =>
        element.getBoundingClientRect().top >= window.innerHeight &&
        !element.parentElement?.closest(TARGETS),
    );

    const waiting = new Set(below);

    const show = (element: HTMLElement) => {
      delete element.dataset.revealState;
      element.style.removeProperty("--reveal-delay");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        if (entering.length === 0) return;

        entering.forEach(({ target }, i) => {
          const element = target as HTMLElement;
          const delay = Math.min(i, MAX_STEPS) * STAGGER_MS;
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.dataset.revealState = "in";
          observer.unobserve(element);
          waiting.delete(element);
          // Paused: already visible, and it should not play later on.
          if (element.closest('[data-motion="pause"]')) show(element);
        });

        // Jumped past these: they are already there when scrolling back up.
        const passed = [...waiting].filter((element) => element.getBoundingClientRect().bottom < 0);
        for (const element of passed) {
          show(element);
          observer.unobserve(element);
          waiting.delete(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const onEnd = (event: AnimationEvent) => {
      const element = event.target as HTMLElement;
      if (element.dataset.revealState === "in") show(element);
    };
    root.addEventListener("animationend", onEnd);

    for (const element of below) {
      element.dataset.revealState = "waiting";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      root.removeEventListener("animationend", onEnd);
      below.forEach(show);
    };
  }, []);

  return (
    <div ref={ref} className={`${styles.root}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}

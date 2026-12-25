"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "./Hero.module.css";

/*
 * Plays and pauses the orbit. It starts from the visitor's own setting
 * (prefers-reduced-motion); the button overrules it. Off screen it stands still.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function OrbitMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  // null: no choice made yet, follow the visitor's setting.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const playing = choice ?? !reduced;

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={styles.stage}
      data-orbit={choice === null ? "auto" : choice ? "play" : "pause"}
      data-off-screen={inView ? undefined : ""}
    >
      {children}
      <button
        type="button"
        className={styles.pause}
        aria-label={playing ? "Pause animation" : "Play animation"}
        onClick={() => setChoice(!playing)}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d={playing ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
        </svg>
      </button>
    </div>
  );
}

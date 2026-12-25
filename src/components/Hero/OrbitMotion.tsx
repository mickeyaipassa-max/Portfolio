"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { startSmoke } from "./smoke";
import styles from "./Hero.module.css";

/* Runs the scene: the orbit, and the smoke behind and below Mickey. The orbit never stops while it can be seen; off screen it stands still to save power. */
export function OrbitMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const smoke = ref.current?.querySelector<HTMLCanvasElement>('[data-smoke="main"]');
    const veil = ref.current?.querySelector<HTMLCanvasElement>('[data-smoke="veil"]');
    if (!smoke || !veil) return;
    return startSmoke(smoke, veil);
  }, []);

  return (
    <div ref={ref} className={styles.stage} data-off-screen={inView ? undefined : ""}>
      {children}
    </div>
  );
}

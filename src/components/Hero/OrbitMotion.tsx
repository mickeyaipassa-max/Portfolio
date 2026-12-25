"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Hero.module.css";

/* Runs the orbit. It never stops while it can be seen; off screen it stands still to save power. */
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

  return (
    <div ref={ref} className={styles.stage} data-off-screen={inView ? undefined : ""}>
      {children}
    </div>
  );
}

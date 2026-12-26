import type { ReactNode } from "react";
import styles from "./CaseKit.module.css";

/* A small drawing of a page, for the options a case compares. */

export const SKETCH_HEADING = "#a7a5c4";

export function SketchPage({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" className={styles.sketch} viewBox="0 0 320 170">
      <rect
        x="62"
        y="10"
        width="196"
        height="190"
        rx="12"
        fill="#2b2e36"
        stroke="rgba(190,180,255,.4)"
        strokeWidth="1.5"
      />
      {children}
    </svg>
  );
}

/** A line of text on the page. */
export function SketchLine({
  x = 80,
  y,
  width,
  fill = "#565a68",
}: {
  x?: number;
  y: number;
  width: number;
  fill?: string;
}) {
  return <rect x={x} y={y} width={width} height="5" rx="2.5" fill={fill} />;
}

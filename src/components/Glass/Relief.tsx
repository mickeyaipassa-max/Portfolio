import type { CSSProperties } from "react";
import { RELIEF_WIDTHS, type ReliefName } from "./reliefWidths";
import styles from "./Glass.module.css";

const VIEWPORTS = [
  { key: "xxl", min: 1800 },
  { key: "xl", min: 1440 },
  { key: "l", min: 1200 },
  { key: "m", min: 900 },
  { key: "s", min: 600 },
] as const;

type ReliefProps = {
  name: ReliefName;
  /** The text in the image. Empty when the text is already there for assistive tech. */
  alt: string;
  /** Fills its container instead of using the width from the design. */
  fluid?: boolean;
  /** Above the fold: load right away. */
  eager?: boolean;
  className?: string;
};

/** A word in dark relief letters, with its own drawing per viewport. */
export function Relief({ name, alt, fluid = false, eager = false, className }: ReliefProps) {
  const widths = RELIEF_WIDTHS[name];
  const style = {
    "--relief-xs": `${widths.xs}px`,
    "--relief-s": `${widths.s}px`,
    "--relief-m": `${widths.m}px`,
    "--relief-l": `${widths.l}px`,
    "--relief-xl": `${widths.xl}px`,
    "--relief-xxl": `${widths.xxl}px`,
  } as CSSProperties;

  return (
    <picture
      className={`${styles.relief}${fluid ? ` ${styles.reliefFluid}` : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      {VIEWPORTS.map(({ key, min }) => (
        <source key={key} media={`(min-width: ${min}px)`} srcSet={`/relief/${name}-${key}.svg`} />
      ))}
      <img
        src={`/relief/${name}-xs.svg`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}

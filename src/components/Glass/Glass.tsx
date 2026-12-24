import type { CSSProperties, ElementType, ReactNode } from "react";
import styles from "./Glass.module.css";

/*
 * The glass kit every section is built from. All layers are decorative and
 * sit behind the content (z-index -1 inside an isolated box).
 */

/** Corner points of a rounded box, used to cut the front plate out of the ones behind it. */
function cutout(radius: number, step: number): string {
  const corners = [
    [0, 0, 180],
    [1, 0, 270],
    [1, 1, 0],
    [0, 1, 90],
  ];
  const points: string[] = [];
  for (const [cx, cy, start] of corners) {
    for (let k = 0; k < 9; k++) {
      const angle = ((start + k * 11.25) * Math.PI) / 180;
      const x = (cx ? -radius : radius) + radius * Math.cos(angle);
      const y = (cy ? -radius : radius) + radius * Math.sin(angle);
      points.push(
        `calc(${100 * cx}% + ${x.toFixed(1)}px - ${step} * var(--stack)) calc(${100 * cy}% + ${y.toFixed(1)}px - ${step} * var(--stack))`,
      );
    }
  }
  const outer = [
    "-90px -90px",
    "calc(100% + 90px) -90px",
    "calc(100% + 90px) calc(100% + 90px)",
    "-90px calc(100% + 90px)",
    "-90px -90px",
  ];
  return `polygon(evenodd, ${[...outer, ...points, points[0]].join(", ")})`;
}

type GlassProps = {
  as?: ElementType;
  /** Only with as="a". */
  href?: string;
  /** Number of plates showing behind the front one. */
  layers?: 0 | 1 | 2 | 3;
  radius?: number;
  /** "dim": a lighter grey plate with a quiet edge and no light at the bottom. */
  tone?: "lit" | "dim";
  /** Soft purple glow around the plate. */
  glow?: boolean;
  /** Lets what is behind the front plate shine through. */
  translucent?: boolean;
  /** Eases in on scroll, on pages inside a ScrollReveal. */
  reveal?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function Glass({
  as: Tag = "div",
  href,
  layers = 1,
  radius = 22,
  tone = "lit",
  glow = false,
  translucent = false,
  reveal = false,
  className,
  style,
  children,
}: GlassProps) {
  const front = [
    styles.front,
    tone === "dim" ? styles.frontDim : "",
    glow ? styles.frontGlow : "",
    translucent ? styles.frontTranslucent : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      href={href}
      data-reveal={reveal || undefined}
      className={`${styles.glass}${className ? ` ${className}` : ""}`}
      style={{ "--radius": `${radius}px`, ...style } as CSSProperties}
    >
      {Array.from({ length: layers }, (_, i) => layers - i).map((step) => (
        <span
          key={step}
          aria-hidden="true"
          className={`${styles.plate} ${styles[`plate${step}`]}`}
          style={translucent ? { clipPath: cutout(radius, step) } : undefined}
        />
      ))}
      <span aria-hidden="true" className={front} />
      <span aria-hidden="true" className={`${styles.rim}${tone === "dim" ? ` ${styles.rimDim}` : ""}`} />
      {tone === "lit" && <span aria-hidden="true" className={styles.flare} />}
      {children}
    </Tag>
  );
}

/** The gradient body of a pill: used by buttons, primary tags and round icon buttons. */
export function PillLayers({ tone }: { tone: "primary" | "secondary" }) {
  const secondary = tone === "secondary";
  return (
    <>
      <span aria-hidden="true" className={`${styles.pillPlate}${secondary ? ` ${styles.pillPlateSecondary}` : ""}`} />
      <span aria-hidden="true" className={`${styles.pillFace}${secondary ? ` ${styles.pillFaceSecondary}` : ""}`} />
      <span aria-hidden="true" className={`${styles.pillRim}${secondary ? ` ${styles.pillRimSecondary}` : ""}`} />
    </>
  );
}

/** A single-colour SVG icon from /public, tinted with the current text colour. */
export function Icon({ src, size, className }: { src: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon}${className ? ` ${className}` : ""}`}
      style={
        {
          "--icon": `url("${src}")`,
          ...(size ? { width: size, height: size } : {}),
        } as CSSProperties
      }
    />
  );
}

/** Icon on a small square of lit glass. */
export function Tile({ icon, children, className }: { icon?: string; children?: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={`${styles.tile}${className ? ` ${className}` : ""}`}>
      <span className={styles.tilePlate} />
      <span className={styles.tileFace} />
      <span className={styles.tileRim} />
      {icon ? <Icon src={icon} className={styles.tileIcon} /> : children}
    </span>
  );
}

/** Small uppercase line above a title. */
export function Eyebrow({ as: Tag = "p", children }: { as?: ElementType; children: ReactNode }) {
  return <Tag className={styles.eyebrow}>{children}</Tag>;
}

type HaloProps = {
  /** Position and size, relative to the section ("%" or "px"). */
  left: string;
  top: string;
  width: string;
  height: string;
  /** Peak opacity. */
  strength?: number;
  tone?: "purple" | "blue" | "yellow" | "orange";
};

const HALO_COLORS = {
  purple: "112, 88, 255",
  blue: "90, 118, 255",
  yellow: "255, 238, 0",
  orange: "255, 120, 50",
};

/** Large soft light behind a section. The parent needs `isolation: isolate`. */
export function Halo({ left, top, width, height, strength = 0.3, tone = "purple" }: HaloProps) {
  const color = HALO_COLORS[tone];
  const a = strength / 2;
  const stop = (factor: number) => `rgba(${color}, ${(a * factor).toFixed(3)})`;
  return (
    <span
      aria-hidden="true"
      className={styles.halo}
      style={{
        left,
        top,
        width,
        height,
        background: `radial-gradient(closest-side, ${stop(1)} 0%, ${stop(0.72)} 24%, ${stop(0.38)} 48%, ${stop(0.12)} 74%, ${stop(0)} 100%)`,
      }}
    />
  );
}

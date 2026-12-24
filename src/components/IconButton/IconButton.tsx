import Link from "next/link";
import { Icon, PillLayers } from "@/components/Glass/Glass";
import styles from "./IconButton.module.css";

type IconButtonProps = {
  size: "s" | "m" | "l";
  /** Accessible name — this button has no visible text, only an icon. */
  ariaLabel: string;
  href?: string;
  onClick?: () => void;
  /**
   * Forces a specific visual state regardless of real interaction —
   * used only by the component library showcase to demo Hover/Pressed
   * states statically. Live usage should omit this and rely on real
   * :hover/:active.
   */
  forceState?: "default" | "hover" | "pressed";
  /**
   * Stretches the link over the nearest positioned ancestor, so the whole
   * parent (a tile) is clickable and hovering it hovers this button too.
   */
  stretch?: boolean;
};

export function IconButton({
  size,
  ariaLabel,
  href,
  onClick,
  forceState,
  stretch = false,
}: IconButtonProps) {
  const className = [
    styles.root,
    styles[size],
    forceState ? "" : styles.live,
    forceState === "hover" ? styles.hover : "",
    forceState === "pressed" ? styles.pressed : "",
    stretch && href ? styles.stretch : "",
  ]
    .filter(Boolean)
    .join(" ");

  // The disc is its own positioned box, so a stretched link can still
  // size itself to the tile around it.
  const disc = (
    <span className={styles.disc}>
      <PillLayers tone="primary" />
      <Icon src="/icon-button/arrow.svg" className={styles.icon} />
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={className}>
        {disc}
      </Link>
    );
  }

  return (
    <button type="button" aria-label={ariaLabel} onClick={onClick} className={className}>
      {disc}
    </button>
  );
}

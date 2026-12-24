import { PillLayers } from "@/components/Glass/Glass";
import styles from "./Tag.module.css";

type TagProps = {
  /** Primary: the bright gradient pill. Secondary: the quiet glass chip. */
  type: "primary" | "secondary";
  size: "s" | "m" | "l";
  children: React.ReactNode;
};

export function Tag({ type, size, children }: TagProps) {
  return (
    <span className={`${styles.tag} ${styles[type]} ${styles[size]}`}>
      {type === "primary" && <PillLayers tone="primary" />}
      {children}
    </span>
  );
}

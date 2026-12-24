import { Glass } from "@/components/Glass/Glass";
import { Tag } from "@/components/Tag/Tag";
import styles from "./Card.module.css";

type CardProps = {
  size: "s" | "m" | "l";
  tag: string;
  title: string;
  /** A single paragraph, or several shown on lines of their own. */
  description: string | string[];
  /** Optional last line, kept at the bottom of the card. */
  skills?: string;
  /** Fills the width of its parent (a grid) instead of a fixed width. */
  fill?: boolean;
};

export function Card({ size, tag, title, description, skills, fill = false }: CardProps) {
  return (
    <Glass className={`${styles.card}${fill ? "" : ` ${styles.fixed}`}`}>
      <Tag type="primary" size={size}>
        {tag}
      </Tag>
      <p className={styles.title}>{title}</p>
      <p className={styles.body}>{Array.isArray(description) ? description.join("\n") : description}</p>
      {skills && <p className={styles.skills}>{skills}</p>}
    </Glass>
  );
}

import { Glass, Tile } from "@/components/Glass/Glass";
import { Tag } from "@/components/Tag/Tag";
import styles from "./IconCard.module.css";

type IconCardProps = {
  size: "s" | "m" | "l";
  icon: string;
  /** Up to three tags, side by side at the bottom of the card. */
  tag?: string;
  tag2?: string;
  tag3?: string;
  title: string;
  description: React.ReactNode;
  /** Eases in on scroll by itself, when it is not part of a grid that does. */
  reveal?: boolean;
};

export function IconCard({ size, icon, tag, tag2, tag3, title, description, reveal }: IconCardProps) {
  const tags = [tag, tag2, tag3].filter((t): t is string => Boolean(t));
  // Three tags only fit next to each other in a smaller size.
  const tagSize = tags.length > 1 && size === "l" ? "m" : size;

  return (
    <Glass reveal={reveal} className={styles.card}>
      <Tile icon={icon} />
      <p className={styles.title}>{title}</p>
      <div className={styles.body}>{description}</div>
      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((t) => (
            <Tag key={t} type="secondary" size={tagSize}>
              {t}
            </Tag>
          ))}
        </div>
      )}
    </Glass>
  );
}

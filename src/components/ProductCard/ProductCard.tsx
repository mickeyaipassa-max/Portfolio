import Image from "next/image";
import { Glass } from "@/components/Glass/Glass";
import { IconButton } from "@/components/IconButton/IconButton";
import { Tag } from "@/components/Tag/Tag";
import type { Lang } from "@/lib/i18n";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  lang: Lang;
  client: string;
  title: string;
  discipline: string;
  href: string;
  mediaSrc: string;
  mediaAlt: string;
  /**
   * How the media sits in its frame: "cover" crops to fill (photos),
   * "contain" shows the whole image (UI mockups that must not be cropped).
   */
  mediaFit?: "cover" | "contain";
  /** The image runs up to the right edge of the card. */
  mediaBleed?: boolean;
  /** A standing image (4:5) in the same glass as in the homepage hero. */
  mediaFrame?: boolean;
  /** Which part stays in view when the image is cropped (CSS object-position). */
  mediaPosition?: string;
  /** Fills the width of its parent instead of a fixed width. */
  fill?: boolean;
  /** Third plate behind the card, on the widest viewport. */
  deep?: boolean;
  glow?: boolean;
  /** For narrow columns: two next to each other from 600px up, four from 1200px up. */
  compact?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProductCard({
  lang,
  client,
  title,
  discipline,
  href,
  mediaSrc,
  mediaAlt,
  mediaFit = "cover",
  mediaBleed = false,
  mediaFrame = false,
  mediaPosition,
  fill = false,
  deep = false,
  glow = false,
  compact = false,
  headingLevel: Heading = "h3",
}: ProductCardProps) {
  const image = (
    <Image
      src={mediaSrc}
      alt={mediaAlt}
      fill
      sizes={
        compact
          ? "(min-width: 1800px) 380px, (min-width: 1200px) 25vw, (min-width: 600px) 50vw, 100vw"
          : "(min-width: 1800px) 450px, (min-width: 1440px) 350px, (min-width: 900px) 33vw, 100vw"
      }
      className={styles.image}
      style={{ objectPosition: mediaPosition }}
    />
  );
  return (
    <Glass
      as="article"
      layers={deep ? 3 : 2}
      radius={24}
      glow={glow}
      // The whole card is one tile: the arrow link is stretched over it.
      className={`${styles.card}${fill ? "" : ` ${styles.fixed}`}${compact ? ` ${styles.compact}` : ""}`}
    >
      <div
        className={`${styles.media}${mediaFit === "contain" ? ` ${styles.contain}` : ""}${mediaBleed ? ` ${styles.bleed}` : ""}`}
      >
        {mediaFrame ? (
          <div className={styles.frame}>
            <div className={styles.ad}>{image}</div>
          </div>
        ) : (
          image
        )}
      </div>
      <div className={styles.text}>
        <p className={styles.client}>{client}</p>
        <Heading className={styles.title}>{title}</Heading>
        <Tag type="secondary" size="l">
          {discipline}
        </Tag>
        <div className={styles.action}>
          <IconButton size="l" href={href} ariaLabel={`${lang === "nl" ? "Bekijk project" : "View project"}: ${title}`} stretch />
        </div>
      </div>
    </Glass>
  );
}

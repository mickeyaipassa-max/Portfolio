import Image from "next/image";
import type { ReactNode } from "react";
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
  /** A standing ad (4:5), whole, in the same glass as in the homepage hero. */
  mediaFrame?: boolean;
  /** Drawing shown instead of the image. */
  media?: ReactNode;
  /** Fills the width of its parent instead of a fixed width. */
  fill?: boolean;
  /** Third plate behind the card, on the widest viewport. */
  deep?: boolean;
  glow?: boolean;
  /** From 900px up: media on the left, text beside it. */
  wide?: boolean;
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
  media,
  fill = false,
  deep = false,
  glow = false,
  wide = false,
  headingLevel: Heading = "h3",
}: ProductCardProps) {
  const image = (
    <Image
      src={mediaSrc}
      alt={mediaAlt}
      fill
      sizes="(min-width: 1800px) 450px, (min-width: 1440px) 350px, (min-width: 900px) 33vw, 100vw"
      className={styles.image}
    />
  );
  return (
    <Glass
      as="article"
      layers={deep ? 3 : 2}
      radius={24}
      glow={glow}
      // The whole card is one tile: the arrow link is stretched over it.
      className={`${styles.card}${fill ? "" : ` ${styles.fixed}`}${wide ? ` ${styles.wide}` : ""}`}
    >
      {media ? (
        <div className={styles.drawing}>{media}</div>
      ) : (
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
      )}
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

import { ProductCard } from "@/components/ProductCard/ProductCard";
import type { Lang } from "@/lib/i18n";
import styles from "./ProductCardGroup.module.css";

export type Project = {
  client: string;
  title: string;
  discipline: string;
  href: string;
  mediaSrc: string;
  mediaAlt: string;
  mediaFit?: "cover" | "contain";
  /** The image runs up to the right edge of the card. */
  mediaBleed?: boolean;
  /** A standing image in the same glass as in the homepage hero. */
  mediaFrame?: boolean;
  /** Which part stays in view when the image is cropped (CSS object-position). */
  mediaPosition?: string;
};

type ProductCardGroupProps = {
  lang: Lang;
  projects: Project[];
  /** Third plate behind the cards, on the widest viewport. */
  deep?: boolean;
  headingLevel?: "h2" | "h3";
};

/** A row of projects; the middle one gets a soft glow. */
export function ProductCardGroup({ lang, projects, deep = false, headingLevel }: ProductCardGroupProps) {
  return (
    <div data-reveal-children className={`${styles.group}${deep ? ` ${styles.deep}` : ""}`}>
      {projects.map((project, i) => (
        <ProductCard
          key={project.title}
          lang={lang}
          fill
          deep={deep}
          glow={i === 1}
          headingLevel={headingLevel}
          {...project}
        />
      ))}
    </div>
  );
}

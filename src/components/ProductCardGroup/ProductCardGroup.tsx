import type { CSSProperties } from "react";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import styles from "./ProductCardGroup.module.css";

export type Project = {
  client: string;
  title: string;
  discipline: string;
  href: string;
  mediaSrc: string;
  mediaAlt: string;
  mediaFit?: "cover" | "contain";
  /**
   * Lets the title wrap onto a second line and push the tag down, instead of
   * Figma's fixed 38px title box (which a long title overflows). Used by the
   * AI workflow card, whose title wraps at the L and M breakpoints.
   */
  titleWraps?: boolean;
};

type ProductCardGroupProps = {
  projects: Project[];
  /**
   * Number of columns on the row (default 3). A row with fewer projects than
   * columns, like the 4th project on its own row, keeps the same card width
   * as a full row and sits in the first column.
   */
  columns?: number;
};

export function ProductCardGroup({ projects, columns = 3 }: ProductCardGroupProps) {
  return (
    <div
      className={styles.group}
      style={{ "--product-card-group-columns": columns } as CSSProperties}
    >
      {projects.map((project) => (
        <div key={project.client} className={styles.item}>
          <ProductCard size="l" fill {...project} />
        </div>
      ))}
    </div>
  );
}

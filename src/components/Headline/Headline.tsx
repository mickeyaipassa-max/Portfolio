import { Fragment, type ReactNode } from "react";
import styles from "./Headline.module.css";

type HeadlineProps = {
  /** One entry per line. Wrap the word that gets the colours in an Accent. */
  lines: ReactNode[];
  /** "case": a step smaller, for the longer titles next to an image. */
  size?: "page" | "case";
  className?: string;
};

/** The title of a page: large white letters with one word in colour. */
export function Headline({ lines, size = "page", className }: HeadlineProps) {
  return (
    <h1
      className={`${styles.headline}${size === "case" ? ` ${styles.case}` : ""}${className ? ` ${className}` : ""}`}
    >
      {lines.map((line, i) => (
        <Fragment key={i}>
          {/* The space keeps the words apart for screen readers and search engines. */}
          {i > 0 && " "}
          <span className={styles.line}>{line}</span>
        </Fragment>
      ))}
    </h1>
  );
}

/** The word in blue, lilac and pink. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className={styles.accent}>{children}</span>;
}

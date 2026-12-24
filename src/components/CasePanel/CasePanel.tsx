import type { ReactNode } from "react";
import { Glass } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./CasePanel.module.css";

/** Centred title of a case section, with an optional line of text below it. */
export function CaseHeader({
  title,
  intro,
  narrow = false,
}: {
  title: string;
  intro?: string;
  narrow?: boolean;
}) {
  return (
    <div data-reveal className={styles.header}>
      <SectionHeading>{title}</SectionHeading>
      {intro && <p className={`body-text ${styles.intro}${narrow ? ` ${styles.narrow}` : ""}`}>{intro}</p>}
    </div>
  );
}

/** Large glass panel that holds a whole section of cards. */
export function CasePanel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Glass layers={2} radius={26} glow className={`${styles.panel}${className ? ` ${className}` : ""}`}>
      {children}
    </Glass>
  );
}

import type { ReactNode } from "react";
import { Glass } from "@/components/Glass/Glass";
import styles from "./CaseFacts.module.css";

function Fact({
  title,
  className,
  accent = false,
  children,
}: {
  title: string;
  className?: string;
  /** Impact cards: title in the accent colour. */
  accent?: boolean;
  children: ReactNode;
}) {
  return (
    <Glass className={`${styles.card}${className ? ` ${className}` : ""}`}>
      <p className={`${styles.title}${accent ? ` ${styles.accent}` : ""}`}>{title}</p>
      {children}
    </Glass>
  );
}

function Impact({
  title,
  figure,
  label,
  detail,
}: {
  title: string;
  figure: string;
  label: string;
  detail: string;
}) {
  return (
    <Fact title={title} accent>
      <p className={styles.figureLine}>
        <span className={styles.figure}>{figure}</span> {label}
      </p>
      <p className={styles.detail}>{detail}</p>
    </Fact>
  );
}

const ORGANISATION = "a.s.r. Nederland";
const ROLE = "Senior Product Designer";

export function CaseFacts() {
  return (
    <section aria-label="Facts" data-reveal-children className={styles.facts}>
      {/* Widest viewport: five cards. Below it organisation and role share one. */}
      <Fact title="Role" className={styles.wide}>
        <p className={`body-text ${styles.text}`}>{ROLE}</p>
      </Fact>
      <Fact title="Organisation & Role" className={styles.compact}>
        <p className={`body-text ${styles.text}`}>
          {ORGANISATION}
          <br />
          {ROLE}
        </p>
      </Fact>
      <Fact title="Scope">
        <p className={`body-text ${styles.text}`}>UX · UI · Strategy · Design System · Validation</p>
      </Fact>
      <Fact title="Organisation" className={styles.wide}>
        <p className={`body-text ${styles.text}`}>{ORGANISATION}</p>
      </Fact>
      <Impact
        title="UX-impact"
        figure="+51%"
        label="Funnelconversie"
        detail="9,7% conversie (vs. 6,4% voorheen)"
      />
      <Impact
        title="Businessimpact"
        figure="+50%"
        label="Verkopen"
        detail="318 verkopen (vs. 212 voorheen)"
      />
    </section>
  );
}

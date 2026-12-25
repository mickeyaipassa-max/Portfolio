import type { ReactNode } from "react";
import { Glass } from "@/components/Glass/Glass";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseFacts.module.css";

const texts = translator(NL);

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

export function CaseFacts({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <section aria-label={t("Facts")} data-reveal-children className={styles.facts}>
      {/* Widest viewport: five cards. Below it organisation and role share one. */}
      <Fact title={t("Role")} className={styles.wide}>
        <p className={`body-text ${styles.text}`}>{ROLE}</p>
      </Fact>
      <Fact title={t("Organisation & Role")} className={styles.compact}>
        <p className={`body-text ${styles.text}`}>
          {ORGANISATION}
          <br />
          {ROLE}
        </p>
      </Fact>
      <Fact title={t("Scope")}>
        <p className={`body-text ${styles.text}`}>{t("UX · UI · Strategy · Design System · Validation")}</p>
      </Fact>
      <Fact title={t("Organisation")} className={styles.wide}>
        <p className={`body-text ${styles.text}`}>{ORGANISATION}</p>
      </Fact>
      <Impact
        title={t("UX impact")}
        figure="+51%"
        label={t("Funnel conversion")}
        detail={t("9.7% conversion (vs. 6.4% previously)")}
      />
      <Impact
        title={t("Business impact")}
        figure="+50%"
        label={t("Sales")}
        detail={t("318 sales (vs. 212 previously)")}
      />
    </section>
  );
}

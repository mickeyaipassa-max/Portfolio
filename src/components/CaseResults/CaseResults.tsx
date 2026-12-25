import type { ReactNode } from "react";
import { CaseHeader } from "@/components/CasePanel/CasePanel";
import { Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Tag } from "@/components/Tag/Tag";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseResults.module.css";

const texts = translator(NL);

/** A large figure with an explanation. */
export function ResultCard({
  icon,
  title,
  figure,
  label,
  description,
  detailStrong,
  detail,
}: {
  icon: string;
  title: string;
  figure: string;
  label: string;
  description: string;
  detailStrong?: string;
  detail?: string;
}) {
  return (
    <Glass layers={2} glow className={styles.card}>
      <Tile icon={icon} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.line}>
        <span className={styles.figure}>{figure}</span> {label}
      </p>
      <p className="body-text">{description}</p>
      {detailStrong && (
        <p className={styles.detail}>
          <strong>{detailStrong}</strong> {detail}
        </p>
      )}
    </Glass>
  );
}

/** The closing section of a case: "RESULTS" with two figures. */
export function ResultsSection({
  tag,
  title,
  intro,
  children,
}: {
  tag: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.section}>
      <Halo left="10%" top="-20px" width="80%" height="600px" strength={0.34} />
      <div data-reveal className={styles.tag}>
        <Tag type="primary" size="m">
          {tag}
        </Tag>
      </div>
      <CaseHeader title={title} intro={intro} />
      <div data-reveal-children className={styles.cards}>{children}</div>
    </div>
  );
}

export function CaseResults({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <ResultsSection
      tag={t("RESULTS")}
      title={t("Higher funnel conversion and more sales")}
      intro={t("The redesigned funnel helps a greater share of visitors complete their application (UX impact), resulting in more insurance policies sold (business impact).")}
    >
      <ResultCard
        icon="/icon-card/users.svg"
        title={t("UX impact")}
        figure="+51%"
        label={t("Funnel conversion")}
        description={t("A greater share of visitors complete their application.")}
        detailStrong={t("9.7% conversion")}
        detail={t("(vs. 6.4% previously)")}
      />
      <ResultCard
        icon="/icon-card/pie-chart.svg"
        title={t("Business impact")}
        figure="+50%"
        label={t("Sales")}
        description={t("More insurance policies sold through the improved funnel.")}
        detailStrong={t("318 sales")}
        detail={t("(vs. 212 previously)")}
      />
    </ResultsSection>
  );
}

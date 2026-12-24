import type { ReactNode } from "react";
import { CaseHeader } from "@/components/CasePanel/CasePanel";
import { Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Tag } from "@/components/Tag/Tag";
import styles from "./CaseResults.module.css";

/** A large figure with an explanation; also used by the AI workflow case. */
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
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.section}>
      <Halo left="10%" top="-20px" width="80%" height="600px" strength={0.34} />
      <div data-reveal className={styles.tag}>
        <Tag type="primary" size="m">
          RESULTS
        </Tag>
      </div>
      <CaseHeader title={title} intro={intro} />
      <div data-reveal-children className={styles.cards}>{children}</div>
    </div>
  );
}

export function CaseResults() {
  return (
    <ResultsSection
      title="Higher funnel conversion and more sales"
      intro="The redesigned funnel helps a greater share of visitors complete their application (UX impact), resulting in more insurance policies sold (business impact)."
    >
      <ResultCard
        icon="/icon-card/users.svg"
        title="UX impact"
        figure="+51%"
        label="Funnel conversion"
        description="A greater share of visitors complete their application."
        detailStrong="9.7% conversion"
        detail="(vs. 6.4% previously)"
      />
      <ResultCard
        icon="/icon-card/pie-chart.svg"
        title="Business impact"
        figure="+50%"
        label="Sales"
        description="More insurance policies sold through the improved funnel."
        detailStrong="318 sales"
        detail="(vs. 212 previously)"
      />
    </ResultsSection>
  );
}

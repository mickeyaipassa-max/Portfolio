import { IconCard } from "@/components/IconCard/IconCard";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseBehaviour.module.css";

const texts = translator(NL);

const PRINCIPLES = [
  {
    icon: "/case-asr/icons/filter.svg",
    title: "Cognitive Load Reduction",
    text: "Every extra thought requires effort, so make information easy to understand and process.",
    applied: "Logical grouping · Clear language · Question sequencing",
    tag: "Simple by default",
    tag2: "Effortless",
    tag3: "Clear & transparent",
  },
  {
    icon: "/case-asr/icons/git-merge.svg",
    title: "Decision Load Reduction",
    text: "Every choice requires mental effort, so reduce unnecessary decisions and make choosing feel effortless.",
    applied: "Smart defaults · Fewer choices · Postpone unnecessary decisions",
    tag: "Understand",
    tag2: "Explore & learn",
    tag3: "Validate",
  },
  {
    icon: "/case-asr/icons/eye.svg",
    title: "Progressive Disclosure",
    text: "Information is most useful when it’s relevant so show users what they need, when they need it.",
    applied: "Contextual information · Relevant follow-up questions · Exceptions only when needed",
    tag: "Simple by default",
    tag2: "Effortless",
    tag3: "Clear & transparent",
  },
  {
    icon: "/case-asr/icons/feather.svg",
    title: "Perceived Effort",
    text: "How hard it feels matters more than how many steps it takes so reduce the perceived effort throughout the journey.",
    applied: "Smart prefill · Familiar formats · Early wins · Positive feedback",
    tag: "Understand",
    tag2: "Explore & learn",
    tag3: "Validate",
  },
] as const;

export function CaseBehaviour({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePanel>
      <CaseHeader
        title={t("Designing for human behaviour")}
        intro={t("Principles gave us direction, but we also wanted to understand how we could reduce effort throughout the journey. We translated behavioural insights into four principles that could guide concrete design decisions.")}
      />
      <div data-reveal-children className={styles.cards}>
        {PRINCIPLES.map(({ icon, title, text, applied, tag, tag2, tag3 }) => (
          <IconCard
            key={title}
            size="m"
            icon={icon}
            title={t(title)}
            description={
              <>
                <p>{t(text)}</p>
                <p className={styles.applied}>
                  <span className={styles.appliedLabel}>{t("We applied it by:")}</span> {t(applied)}
                </p>
              </>
            }
            tag={t(tag)}
            tag2={t(tag2)}
            tag3={t(tag3)}
          />
        ))}
      </div>
    </CasePanel>
  );
}

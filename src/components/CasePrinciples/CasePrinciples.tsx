import { Card } from "@/components/Card/Card";
import { CaseHeader } from "@/components/CasePanel/CasePanel";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CasePrinciples.module.css";

const texts = translator(NL);

const PRINCIPLES = [
  {
    tag: "Simple by default",
    title: "Simple where possible, detailed where needed.",
    description:
      "Keep the experience focused and only introduce complexity when it adds value or is necessary.",
  },
  {
    tag: "Effortless",
    title: "Remove unnecessary friction.",
    description:
      "Minimise the effort required to understand, navigate and complete the application.",
  },
  {
    tag: "Adaptive",
    title: "Make the journey respond to the user.",
    description:
      "Use known information and previous answers to show only what’s relevant and adapt the experience along the way.",
  },
  {
    tag: "Clear & transparent",
    title: "Always make it clear what we ask and why.",
    description:
      "Use understandable language, provide context when needed and help users know where they are and what comes next.",
  },
  {
    tag: "Effortless",
    // The English label is used twice; Dutch names what this one is about.
    tagNl: "Snel resultaat",
    title: "Get users to a meaningful outcome quickly.",
    description:
      "Reduce unnecessary steps and questions to shorten the path from starting an application to receiving a quote.",
  },
  {
    tag: "Consistent & evolving",
    title: "Build once, learn continuously.",
    description:
      "Use shared patterns across products and channels, while using data and experimentation to continuously improve the experience.",
  },
] as const;

export function CasePrinciples({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <CaseHeader title={t("Our design principles")} />
      <div data-reveal-children className={styles.cards}>
        {PRINCIPLES.map(({ tag, title, description, ...rest }) => (
          <Card
            key={title}
            size="m"
            fill
            tag={lang === "nl" && "tagNl" in rest ? rest.tagNl : t(tag)}
            title={t(title)}
            description={t(description)}
          />
        ))}
      </div>
    </>
  );
}

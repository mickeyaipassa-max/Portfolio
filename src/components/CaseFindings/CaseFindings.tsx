import { IconCard } from "@/components/IconCard/IconCard";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseFindings.module.css";

const texts = translator(NL);

const FINDINGS = [
  {
    icon: "/case-asr/icons/git-branch.svg",
    title: "Fragmented experience",
    description:
      "Different funnels used different structures and interaction patterns, creating an inconsistent experience.",
  },
  {
    icon: "/case-asr/icons/log-out.svg",
    title: "Early drop-off",
    description:
      "A significant number of users left during the first step of the application.",
  },
  {
    icon: "/case-asr/icons/compass.svg",
    title: "No sense of progress",
    description:
      "Users had little indication of where they were or what was still ahead.",
  },
  {
    icon: "/case-asr/icons/layers.svg",
    title: "High cognitive load",
    description:
      "Dense pages, insurance terminology and multiple questions increased complexity.",
  },
  {
    icon: "/case-asr/icons/alert-triangle.svg",
    title: "Legacy & accessibility",
    description:
      "Legacy solutions lacked design system components and introduced accessibility issues.",
  },
  {
    icon: "/case-asr/icons/sliders.svg",
    title: "Hard to experiment",
    description:
      "The technical setup made even small A/B tests development-heavy and slow to implement.",
  },
] as const;

export function CaseFindings({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePanel>
      <CaseHeader
        title={t("What we found")}
        intro={t("The existing journeys revealed recurring issues across experience, consistency, accessibility and technology.")}
        narrow
      />
      <div data-reveal-children className={styles.cards}>
        {FINDINGS.map(({ icon, title, description }) => (
          <IconCard
            key={title}
            size="l"
            icon={icon}
            title={t(title)}
            description={t(description)}
          />
        ))}
      </div>
    </CasePanel>
  );
}

import { IconCard } from "@/components/IconCard/IconCard";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import styles from "./CaseBehaviour.module.css";

const APPLIED = "We applied it by:";

function Description({ text, applied }: { text: string; applied: string }) {
  return (
    <>
      <p>{text}</p>
      <p className={styles.applied}>
        <span className={styles.appliedLabel}>{APPLIED}</span>
        {applied.slice(APPLIED.length)}
      </p>
    </>
  );
}

const PRINCIPLES = [
  {
    icon: "/case-asr/icons/filter.svg",
    title: "Cognitive Load Reduction",
    description: (
      <Description
        text={"Every extra thought requires effort, so make information easy to understand and process."}
        applied={"We applied it by: Logical grouping · Clear language · Question sequencing"}
      />
    ),
    tag: "Simple by default",
    tag2: "Effortless",
    tag3: "Clear & transparent",
  },
  {
    icon: "/case-asr/icons/git-merge.svg",
    title: "Decision Load Reduction",
    description: (
      <Description
        text={"Every choice requires mental effort, so reduce unnecessary decisions and make choosing feel effortless."}
        applied={"We applied it by: Smart defaults · Fewer choices · Postpone unnecessary decisions"}
      />
    ),
    tag: "Understand",
    tag2: "Explore & learn",
    tag3: "Validate",
  },
  {
    icon: "/case-asr/icons/eye.svg",
    title: "Progressive Disclosure",
    description: (
      <Description
        text={"Information is most useful when it’s relevant so show users what they need, when they need it."}
        applied={"We applied it by: Contextual information · Relevant follow-up questions · Exceptions only when needed"}
      />
    ),
    tag: "Simple by default",
    tag2: "Effortless",
    tag3: "Clear & transparent",
  },
  {
    icon: "/case-asr/icons/feather.svg",
    title: "Perceived Effort",
    description: (
      <Description
        text={"How hard it feels matters more than how many steps it takes so reduce the perceived effort throughout the journey."}
        applied={"We applied it by: Smart prefill · Familiar formats · Early wins · Positive feedback"}
      />
    ),
    tag: "Understand",
    tag2: "Explore & learn",
    tag3: "Validate",
  },
];

export function CaseBehaviour() {
  return (
    <CasePanel>
      <CaseHeader
        title="Designing for human behaviour"
        intro="Principles gave us direction, but we also wanted to understand how we could reduce effort throughout the journey. We translated behavioural insights into four principles that could guide concrete design decisions."
      />
      <div data-reveal-children className={styles.cards}>
        {PRINCIPLES.map((principle) => (
          <IconCard key={principle.title} size="m" {...principle} />
        ))}
      </div>
    </CasePanel>
  );
}

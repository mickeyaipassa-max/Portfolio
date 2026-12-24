import { CasePanel } from "@/components/CasePanel/CasePanel";
import { IconCard } from "@/components/IconCard/IconCard";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./CaseChallenge.module.css";

export function CaseChallenge() {
  return (
    <CasePanel className={styles.challenge}>
      <div data-reveal>
        <SectionHeading align="start">The challenge</SectionHeading>
        <p className={styles.subheading}>One flow, many products</p>
        <div className={`body-text ${styles.body}`}>
          <p className={styles.lead}>
            The challenge wasn&rsquo;t simply to redesign an existing application flow. We needed to
            create a generic and scalable foundation that could support different insurance products
            without compromising the experience for the customer.
          </p>
          <p>
            Existing application flows had grown around individual products, resulting in different
            patterns, interactions and solutions for similar problems. Instead of optimising each
            flow separately, we saw an opportunity to rethink the experience as a system.
          </p>
          <p>
            The new flow needed to balance multiple perspectives: make applying simple and intuitive
            for customers, support business and product requirements, use consistent UX patterns,
            align with our design system and WCAG standards, and remain flexible enough to
            accommodate different products and scenarios.
          </p>
        </div>
      </div>
      <IconCard
        reveal
        size="l"
        icon="/case-asr/icons/flag.svg"
        title="The goal was clear"
        description="Create one scalable foundation that teams could build on, while keeping each application experience relevant to the customer and the product. The home insurance application would be the first product to put this foundation into practice."
      />
    </CasePanel>
  );
}

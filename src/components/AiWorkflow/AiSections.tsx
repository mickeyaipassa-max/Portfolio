import Image from "next/image";
import type { ReactNode } from "react";
import { Card } from "@/components/Card/Card";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { ResultCard, ResultsSection } from "@/components/CaseResults/CaseResults";
import { Eyebrow, Glass, Halo } from "@/components/Glass/Glass";
import { Relief } from "@/components/Glass/Relief";
import { IconCard } from "@/components/IconCard/IconCard";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { Tag } from "@/components/Tag/Tag";
import { ToggleCard } from "./ToggleCard";
import styles from "./AiSections.module.css";

const ICONS = "/ai-workflow";

/* ───────── Hero ───────── */

export function AiHero() {
  return (
    <header className={styles.hero}>
      <Halo left="35%" top="-40px" width="70%" height="800px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.heroText}>
        <p className={styles.heroEyebrow}>Introducing an</p>
        <h1 className={styles.heroTitle} aria-label="AI-powered UX workflow">
          <Relief name="ai-powered-ux" alt="" eager />
          <Relief name="workflow" alt="" eager />
        </h1>
        <p className={styles.heroSubtitle}>
          How I introduced AI into our UX process at a.s.r. to close the gap between research,
          design and development, so simple changes go live within a week instead of months.
        </p>
      </div>
      <div className={styles.heroMedia}>
        <Image
          src={`${ICONS}/ai-robot.webp`}
          alt="The a.s.r. robot mascot working on a laptop that shows code"
          width={1024}
          height={891}
          sizes="(min-width: 1800px) 620px, (min-width: 1440px) 470px, 440px"
          className={styles.heroRobot}
          preload
        />
      </div>
    </header>
  );
}

/* ───────── Meta row ───────── */

function MetaCard({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Glass className={styles.metaCard}>
      <p className={styles.metaTitle}>{title}</p>
      <p className={`body-text ${styles.metaText}`}>{children}</p>
    </Glass>
  );
}

export function AiMeta() {
  return (
    <section aria-label="Facts" className={styles.meta}>
      <MetaCard title="Role">Senior Product Designer</MetaCard>
      <MetaCard title="Scope">AI · UX · Design System · Workflow</MetaCard>
      <MetaCard title="Organisation">a.s.r. Nederland</MetaCard>
      <MetaCard
        title={
          <>
            <span className={styles.accent}>Before</span> months to ship
          </>
        }
      >
        Updates and A/B test wins to production
      </MetaCard>
      <MetaCard
        title={
          <>
            <span className={styles.accent}>Now</span> within a week to ship
          </>
        }
      >
        Updates and A/B test wins to production
      </MetaCard>
    </section>
  );
}

/* ───────── Challenge ───────── */

export function AiChallenge() {
  return (
    <CasePanel className={styles.challenge}>
      <div>
        <SectionHeading align="start">The challenge</SectionHeading>
        <p className={styles.challengeSub}>Months of waiting for simple changes</p>
        <div className={`body-text ${styles.challengeBody}`}>
          <p className={styles.challengeLead}>
            Simple component updates and successful A/B tests took months to reach production. The
            wait wasn&rsquo;t caused by complexity, but by the number of steps and handovers between
            UX and development.
          </p>
          <p>
            Every step in the process is skilled craft work, but the friction sits in the
            transitions: many intermediate products to deliver one product, with each handover adding
            interpretation, rework and waiting time.
          </p>
          <p>
            I saw an opportunity to rethink how UX and frontend work together, with AI as a tool: a
            way of working where UX can build and validate directly, while frontend keeps control of
            what goes to production.
          </p>
        </div>
      </div>
      <IconCard
        size="l"
        icon={`${ICONS}/flag.svg`}
        title="The goal was clear"
        description="Shorten the path from customer problem to a working, testable product, without replacing developers. UX builds and delivers, frontend reviews and decides."
      />
    </CasePanel>
  );
}

/* ───────── Today's process ───────── */

const CHAIN = ["Research", "UX", "Figma", "Handoff", "Frontend", "Test", "Product"];

export function AiProcess() {
  return (
    <div className={styles.process}>
      <Halo left="0%" top="-40px" width="70%" height="460px" strength={0.28} />
      <Glass layers={2} glow className={styles.processCard}>
        <Eyebrow as="h3">Today&rsquo;s process</Eyebrow>
        <ol className={styles.chain}>
          {CHAIN.map((step, i) => (
            <li key={step} className={styles.chainItem}>
              <Tag type="secondary" size="l">
                {step}
              </Tag>
              {i < CHAIN.length - 1 && (
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.arrow}
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </Glass>
      <div className={styles.processText}>
        <SectionHeading align="start">Understanding today&rsquo;s process</SectionHeading>
        <p className="body-text">
          To get one product live, a change travels through seven steps, from research to product.
          Each step is skilled craft work. The friction sits in the handovers between them.
        </p>
      </div>
    </div>
  );
}

/* ───────── Friction ───────── */

const FRICTION = [
  {
    icon: "git-branch",
    title: "Handover moments",
    description: "Work changes hands between research, UX, design, frontend and test.",
  },
  {
    icon: "log-out",
    title: "Interpretation differences",
    description: "Design intent is read and translated again at every step.",
  },
  {
    icon: "compass",
    title: "Long feedback loops",
    description: "Feedback only arrives after several steps in the chain.",
  },
  {
    icon: "layers",
    title: "Duplicate work",
    description: "Many intermediate products are made to arrive at one product.",
  },
  {
    icon: "alert-triangle",
    title: "Slow component updates",
    description: "Simple component updates took months to reach production.",
  },
  {
    icon: "sliders",
    title: "Slow A/B implementation",
    description: "Successful A/B tests took months to be implemented.",
  },
] as const;

export function AiFriction() {
  return (
    <CasePanel>
      <CaseHeader
        title="Where simple changes slowed down"
        intro="Six points of friction between an idea and a live implementation."
      />
      <div className={`${styles.cards} ${styles.threeColumns}`}>
        {FRICTION.map(({ icon, title, description }) => (
          <IconCard
            key={title}
            size="l"
            icon={`${ICONS}/${icon}.svg`}
            title={title}
            description={description}
          />
        ))}
      </div>
    </CasePanel>
  );
}

/* ───────── Quote ───────── */

export function AiQuote() {
  return (
    <figure className={styles.quote}>
      <Halo left="10%" top="-60px" width="80%" height="420px" strength={0.32} />
      <Eyebrow as="figcaption">What we concluded</Eyebrow>
      <blockquote className={styles.quoteText}>
        &ldquo;Each discipline delivers quality. The real gain is{" "}
        <span className={styles.accent}>in between the steps.</span>&rdquo;
      </blockquote>
    </figure>
  );
}

/* ───────── Loop (four phases) ───────── */

const PHASES = [
  {
    tag: "Understand",
    title: "Customer insight and research",
    description: "Understanding the customer is the start of every loop.",
  },
  {
    tag: "Design",
    title: "Hypotheses and solutions",
    description: "Turning insight into hypotheses and possible solutions.",
  },
  {
    tag: "Build",
    title: "A working experience with a.s.r. components",
    description: "UX builds with Claude Code on a local copy of the a.s.r. Design System.",
  },
  {
    tag: "Validate",
    title: "Testing with users and data",
    description: "Testing early and often, so what we learn feeds the next loop.",
  },
] as const;

export function AiLoop() {
  return (
    <>
      <CaseHeader title="From a linear process to one continuous loop" />
      <div className={`${styles.cards} ${styles.fourColumns}`}>
        {PHASES.map((phase) => (
          <Card key={phase.tag} size="m" fill {...phase} />
        ))}
      </div>
    </>
  );
}

/* ───────── "We already tried it" ───────── */

const TRIED_CHIPS = [
  "Built from UX",
  "a.s.r. patterns and Lit components",
  "Works locally in the browser",
  "Review package ready",
];

export function AiTried() {
  return (
    <div className={styles.tried}>
      <Halo left="35%" top="-40px" width="70%" height="560px" strength={0.28} />
      <div className={styles.triedText}>
        <Eyebrow>What was already there</Eyebrow>
        <SectionHeading align="start">We already tried it</SectionHeading>
        <p className={`body-text ${styles.triedIntro}`}>
          A Toggle Card, built from UX with Claude Code on a local copy of the a.s.r. Design System.
        </p>
        <p className={styles.realised}>Realised locally</p>
        <ul className={styles.chips}>
          {TRIED_CHIPS.map((chip) => (
            <li key={chip}>
              <Tag type="secondary" size="l">
                {chip}
              </Tag>
            </li>
          ))}
        </ul>
      </div>
      <Glass layers={2} glow className={styles.mock}>
        <ToggleCard on={false} />
        <ToggleCard on outline="brand" />
      </Glass>
    </div>
  );
}

/* ───────── Frontend keeps control ───────── */

const RULES = [
  { who: "with UX", title: "Build locally", text: "In a controlled local environment, with read-only access." },
  { who: "with UX", title: "We read, dev writes", text: "Code only arrives via a developer in the repo." },
  { who: "with frontend", title: "Own standards", text: "Frontend tests via its own quality rules and pipeline." },
  { who: "with frontend", title: "Technical owner", text: "Frontend decides on any integration." },
  { who: "with frontend", title: "Nothing to production", text: "During the first validation, nothing is merged." },
] as const;

export function AiRules() {
  return (
    <>
      <Halo left="10%" top="40px" width="80%" height="600px" strength={0.28} />
      <div className={styles.rulesHead}>
        <SectionHeading align="start">Frontend keeps control</SectionHeading>
        <p className="body-text">
          UX builds and delivers. Frontend reviews and decides. We read, dev writes.
        </p>
      </div>
      <ol className={styles.rules}>
        {RULES.map(({ who, title, text }, i) => (
          <Glass key={title} as="li" className={styles.rule}>
            <div className={styles.ruleTop}>
              <span className={styles.ruleNumber} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Tag type="secondary" size="m">
                {who}
              </Tag>
            </div>
            <h3 className={styles.ruleTitle}>{title}</h3>
            <p className="body-text">{text}</p>
          </Glass>
        ))}
      </ol>
      <Glass className={styles.starting}>
        <p className={styles.startingLabel}>STARTING POINT</p>
        <p className={styles.startingText}>
          We don&rsquo;t replace developers. We investigate how to make better use of each
          other&rsquo;s expertise.
        </p>
      </Glass>
    </>
  );
}

/* ───────── Outcomes ───────── */

const OUTCOMES = [
  {
    icon: "filter",
    title: "Higher quality",
    description:
      "Better alignment between design and frontend, because UX builds with the real a.s.r. components.",
  },
  {
    icon: "git-merge",
    title: "Higher speed",
    description:
      "Faster from customer problem to a testable solution. Changes that took months can now go live within a week.",
  },
  {
    icon: "eye",
    title: "Less dependency on development",
    description:
      "Less handover and more shared responsibility, while frontend keeps the final say.",
  },
  {
    icon: "feather",
    title: "More value from UX",
    description:
      "UX delivers working, testable experiences and can test earlier and more often with users.",
  },
] as const;

export function AiOutcomes() {
  return (
    <CasePanel>
      <CaseHeader
        title="What this way of working changes"
        intro="Four outcomes this way of working is built to deliver for a.s.r."
      />
      <div className={styles.cards}>
        {OUTCOMES.map(({ icon, title, description }) => (
          <IconCard
            key={title}
            size="l"
            icon={`${ICONS}/${icon}.svg`}
            title={title}
            description={description}
          />
        ))}
      </div>
    </CasePanel>
  );
}

/* ───────── Results ───────── */

export function AiResults() {
  return (
    <div className={styles.results}>
      <ResultsSection
        title="From months to a week"
        intro="Simple component updates and successful A/B tests used to take months to go live. Now they can be implemented within a week."
      >
        <ResultCard
          icon={`${ICONS}/users.svg`}
          title="Before"
          figure="Months"
          label="to ship"
          description="Simple component updates and successful A/B tests took months to go live."
        />
        <ResultCard
          icon={`${ICONS}/performance.svg`}
          title="Now"
          figure="Within a week"
          label="to ship"
          description="The same changes can now be implemented within a week."
        />
      </ResultsSection>
    </div>
  );
}

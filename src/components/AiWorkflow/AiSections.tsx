import { Card } from "@/components/Card/Card";
import { IconCard } from "@/components/IconCard/IconCard";
import { Tag } from "@/components/Tag/Tag";
import styles from "./AiSections.module.css";

const ICONS = "/ai-workflow";

/* ───────── Hero ───────── */

export function AiHero() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroText}>
        <div className={styles.heroTitleBlock}>
          <p className={styles.heroEyebrow}>Introducing an</p>
          <h1 className={styles.heroTitle}>AI-powered UX workflow</h1>
        </div>
        <p className={styles.heroSubtitle}>
          How I introduced AI into our UX process at a.s.r. to close the gap
          between research, design and development, so simple changes go live
          within a week instead of months.
        </p>
      </div>
      <div className={styles.heroMedia}>
        <div className={styles.heroImage}>
          <img
            src={`${ICONS}/ai-robot.webp`}
            alt="The a.s.r. robot mascot working on a laptop that shows code"
            width={1024}
            height={891}
            className={styles.heroRobot}
          />
        </div>
      </div>
    </div>
  );
}

/* ───────── Meta row ───────── */

function MetaCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={styles.metaCard}>
      <p className={styles.metaTitle}>{title}</p>
      <p className={styles.metaText}>{children}</p>
    </div>
  );
}

function MetaFigure({ title, label }: { title: string; label: string }) {
  return (
    <div className={styles.metaCard}>
      <p className={styles.metaTitle}>
        <span className={styles.metaTitleAccent}>{title}</span> {label}
      </p>
      <p className={styles.metaFigureDetail}>Updates and A/B test wins to production</p>
    </div>
  );
}

export function AiMeta() {
  return (
    <div className={styles.meta}>
      <div className={styles.metaInfo}>
        <MetaCard title="Role">Senior Product Designer</MetaCard>
        <MetaCard title="Scope">AI · UX · Design System · Workflow</MetaCard>
        <MetaCard title="Organisation">a.s.r. Nederland</MetaCard>
      </div>
      <div className={styles.metaBeforeNow}>
        <MetaFigure title="Before" label="months to ship" />
        <MetaFigure title="Now" label="within a week to ship" />
      </div>
    </div>
  );
}

/* ───────── Challenge ───────── */

export function AiChallenge() {
  return (
    <div className={styles.challenge}>
      <div className={styles.challengeText}>
        <h2 className={styles.h2}>The challenge</h2>
        <p className={styles.challengeSub}>Months of waiting for simple changes</p>
        <div className={styles.challengeBody}>
          <p>
            Simple component updates and successful A/B tests took months to
            reach production. The wait wasn&rsquo;t caused by complexity, but
            by the number of steps and handovers between UX and development.
          </p>
          <p>
            Every step in the process is skilled craft work, but the friction
            sits in the transitions: many intermediate products to deliver one
            product, with each handover adding interpretation, rework and
            waiting time.
          </p>
          <p>
            I saw an opportunity to rethink how UX and frontend work together,
            with AI as a tool: a way of working where UX can build and validate
            directly, while frontend keeps control of what goes to production.
          </p>
        </div>
      </div>
      <div className={styles.challengeGoal}>
        <IconCard
          size="l"
          icon={`${ICONS}/flag.svg`}
          title="The goal was clear"
          description="Shorten the path from customer problem to a working, testable product, without replacing developers. UX builds and delivers, frontend reviews and decides."
        />
      </div>
    </div>
  );
}

/* ───────── Today's process ───────── */

const CHAIN = ["Research", "UX", "Figma", "Handoff", "Frontend", "Test", "Product"];

export function AiProcess() {
  return (
    <div className={styles.process}>
      <div className={styles.processCard}>
        <p className={styles.processLabel}>Today&rsquo;s process</p>
        <ol className={styles.chain}>
          {CHAIN.map((step, i) => (
            <li key={step} className={styles.chainItem}>
              <span className={styles.chip}>{step}</span>
              {i < CHAIN.length - 1 && (
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.processText}>
        <h2 className={styles.h2}>Understanding today&rsquo;s process</h2>
        <p className={styles.body}>
          To get one product live, a change travels through seven steps, from
          research to product. Each step is skilled craft work. The friction
          sits in the handovers between them.
        </p>
      </div>
    </div>
  );
}

/* ───────── Friction (orange) ───────── */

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
    <div className={styles.friction}>
      <div className={styles.frictionHead}>
        <h2 className={styles.h2}>Where simple changes slowed down</h2>
        <p className={styles.body}>
          Six points of friction between an idea and a live implementation.
        </p>
      </div>
      <div className={styles.frictionGrid}>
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
    </div>
  );
}

/* ───────── Quote ───────── */

export function AiQuote() {
  return (
    <figure className={styles.quote}>
      <figcaption className={styles.kicker}>What we concluded</figcaption>
      <blockquote className={styles.quoteText}>
        &ldquo;Each discipline delivers quality. The real gain is in between
        the steps.&rdquo;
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
    <div className={styles.loop}>
      <h2 className={`${styles.h2} ${styles.loopTitle}`}>
        From a linear process to one continuous loop
      </h2>
      <div className={styles.loopGrid}>
        {PHASES.map((phase) => (
          <Card key={phase.tag} size="l" fill {...phase} />
        ))}
      </div>
    </div>
  );
}

/* ───────── "We already tried it" ───────── */

const TRIED_CHIPS = [
  "Built from UX",
  "a.s.r. patterns and Lit components",
  "Works locally in the browser",
  "Review package ready",
];

function ToggleCardMock({ on }: { on: boolean }) {
  return (
    <div className={`${styles.toggleCard}${on ? ` ${styles.toggleCardOn}` : ""}`}>
      <span className={styles.toggleIcon}>
        <img src={`${ICONS}/home.svg`} alt="" aria-hidden="true" />
      </span>
      <div className={styles.toggleText}>
        <p className={styles.toggleTitle}>Opstalverzekering</p>
        <p className={styles.toggleDesc}>
          Verzeker je woning voor bijvoorbeeld brand, storm of inbraak.
        </p>
        <p className={styles.toggleLink}>Meer informatie</p>
      </div>
      <img
        src={`${ICONS}/${on ? "toggle-on" : "toggle-off"}.svg`}
        alt={on ? "Toggle on" : "Toggle off"}
        className={styles.toggleSwitch}
      />
    </div>
  );
}

export function AiTried() {
  return (
    <div className={styles.tried}>
      <div className={styles.triedText}>
        <p className={styles.kicker}>What was already there</p>
        <h2 className={styles.h2}>We already tried it</h2>
        <p className={styles.body}>
          A Toggle Card, built from UX with Claude Code on a local copy of the
          a.s.r. Design System.
        </p>
        <p className={styles.realised}>Realised locally</p>
        <ul className={styles.chips}>
          {TRIED_CHIPS.map((chip) => (
            <li key={chip} className={styles.greenChip}>
              {chip}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.mock}>
        <ToggleCardMock on={false} />
        <ToggleCardMock on />
      </div>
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
    <div className={styles.rules}>
      <div className={styles.rulesHead}>
        <div className={styles.rulesHeadRow}>
          <h2 className={styles.h2}>Frontend keeps control</h2>
          <p className={styles.rulesIntro}>
            UX builds and delivers. Frontend reviews and decides. We read, dev
            writes.
          </p>
        </div>
        <div className={styles.divider} />
      </div>
      <ol className={styles.rulesGrid}>
        {RULES.map(({ who, title, text }, i) => (
          <li key={title} className={styles.rule}>
            <div className={styles.ruleTop}>
              <span className={styles.ruleNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.ruleTag}>{who}</span>
            </div>
            <p className={styles.ruleTitle}>{title}</p>
            <p className={styles.ruleText}>{text}</p>
          </li>
        ))}
      </ol>
      <div className={styles.startingPoint}>
        <p className={styles.startingLabel}>STARTING POINT</p>
        <p className={styles.startingText}>
          We don&rsquo;t replace developers. We investigate how to make better
          use of each other&rsquo;s expertise.
        </p>
      </div>
    </div>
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
    <div className={styles.outcomes}>
      <div className={styles.sectionHead}>
        <h2 className={styles.h2}>What this way of working changes</h2>
        <p className={styles.body}>
          Four outcomes this way of working is built to deliver for a.s.r.
        </p>
      </div>
      <div className={styles.outcomesGrid}>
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
    </div>
  );
}

/* ───────── Results ───────── */

function ResultCard({
  icon,
  label,
  figure,
  text,
}: {
  icon: string;
  label: string;
  figure: string;
  text: string;
}) {
  return (
    <div className={styles.resultCard}>
      <img src={`${ICONS}/${icon}.svg`} alt="" aria-hidden="true" className={styles.resultIcon} />
      <p className={styles.resultLabel}>{label}</p>
      <div className={styles.resultBody}>
        <p className={styles.resultLine}>
          <span className={styles.resultFigure}>{figure}</span>
          <span className={styles.resultUnit}>{"   to ship"}</span>
        </p>
        <p className={styles.resultText}>{text}</p>
      </div>
    </div>
  );
}

export function AiResults() {
  return (
    <div className={styles.results}>
      <div className={styles.resultsHead}>
        <Tag type="primary" size="l">
          RESULTS
        </Tag>
        <h2 className={styles.h2}>From months to a week</h2>
        <p className={styles.resultsIntro}>
          Simple component updates and successful A/B tests used to take months
          to go live. Now they can be implemented within a week.
        </p>
      </div>
      <div className={styles.resultsGrid}>
        <ResultCard
          icon="users"
          label="Before"
          figure="Months"
          text="Simple component updates and successful A/B tests took months to go live."
        />
        <ResultCard
          icon="performance"
          label="Now"
          figure="Within a week"
          text="The same changes can now be implemented within a week."
        />
      </div>
    </div>
  );
}

import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { CasePanel } from "@/components/CasePanel/CasePanel";
import { Eyebrow, Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { MotionButton, ToggleCardFilm } from "./Motion";
import { ToggleCard } from "./ToggleCard";
import styles from "./AiSections.module.css";

const ASSETS = "/ai-workflow";

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/* ───────── Shared ───────── */

function Heading({ large = false, children }: { large?: boolean; children: ReactNode }) {
  return (
    <h2 data-reveal className={cx(styles.heading, large && styles.headingLarge)}>
      {children}
    </h2>
  );
}

/** Soft green light that fades in and out, centred on a point of its parent. */
function Glow({
  x,
  y,
  size,
  delay,
  kind,
}: {
  /** Centre and diameter in % of the parent (diameter: of its width). */
  x: number;
  y: number;
  size: number;
  /** Seconds. */
  delay?: number;
  kind: "phase" | "lamp";
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(styles.glow, styles.animated, styles[kind])}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}%`,
        animationDelay: delay ? `${delay}s` : undefined,
      }}
    />
  );
}

function Check({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/* ───────── Hero ───────── */

export function AiHero() {
  return (
    <header className={styles.hero}>
      <Halo left="35%" top="-40px" width="70%" height="800px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.heroText}>
        <p className={styles.heroEyebrow}>Introducing an</p>
        <Headline
          size="case"
          lines={[
            <Fragment key="ai">
              <Accent>AI-powered</Accent> UX
            </Fragment>,
            "workflow",
          ]}
        />
        <div className={styles.heroSubtitle}>
          <p className={styles.heroLead}>From picture to product</p>
          <p>
            At a.s.r. we build everything twice: first in Figma, then in code. I designed a way of
            working with one source, the code. Claude does the work, a person decides.
          </p>
        </div>
      </div>
      <div className={styles.heroMedia}>
        <Image
          src={`${ASSETS}/sketch-to-component.webp`}
          alt="A paper sketch of a form that turns into a real interface component"
          width={969}
          height={767}
          sizes="(min-width: 1800px) 710px, (min-width: 1440px) 510px, (min-width: 1200px) 410px, (min-width: 900px) 330px, 90vw"
          className={cx(styles.heroImage, styles.animated, styles.float)}
          preload
        />
      </div>
    </header>
  );
}

/* ───────── Facts ───────── */

const FACTS = [
  { label: "Role", value: "Senior Product Designer" },
  { label: "Scope", value: "AI · UX · Design System · Workflow" },
  { label: "Organisation", value: "a.s.r. Nederland" },
  { label: "Status", value: "First component built, pilot is next" },
];

export function AiFacts() {
  return (
    <section aria-label="Facts" className={styles.facts}>
      <Glass reveal className={styles.factsCard}>
        <dl className={styles.factsList}>
          {FACTS.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Glass>
    </section>
  );
}

/* ───────── Problem ───────── */

const CAUSES = [
  {
    title: "Two sources of truth",
    text: "The Figma library is a copy of the code, and it runs behind.",
  },
  {
    title: "Handover as translation",
    text: "A picture with annotations. The developer builds it again.",
  },
  {
    title: "Repeated design checks",
    text: "Several rounds per viewport, for both disciplines.",
  },
  {
    title: "A full backlog",
    text: "New components and small changes wait. Teams build around them.",
  },
];

export function AiProblem() {
  return (
    <>
      <Halo left="0%" top="-60px" width="100%" height="800px" strength={0.38} />
      <CasePanel>
        <div className={styles.problemTop}>
          <div data-reveal className={styles.problemText}>
            <Heading large>Two hours of work, months of waiting</Heading>
            <p className="body-text">
              It isn&rsquo;t the people. We build everything twice, and that takes the hours the
              backlog needs. So even a small change to a pattern stays on the shelf.
            </p>
          </div>
          <div data-reveal className={styles.houses}>
            <div className={styles.housesImage}>
              <Image
                src={`${ASSETS}/houses.webp`}
                alt="Two identical houses: a glass blueprint on the left, the solid version on the right"
                width={921}
                height={421}
                sizes="(min-width: 1800px) 720px, (min-width: 1440px) 500px, (min-width: 1200px) 410px, (min-width: 900px) 560px, 80vw"
              />
              <span aria-hidden="true" className={styles.beam}>
                <span className={cx(styles.beamLight, styles.animated)} />
              </span>
            </div>
            <div className={styles.housesLabels}>
              <p>
                <b>Figma</b>
                <span className={styles.comma}>, </span>
                <span>a rebuild</span>
              </p>
              <p>
                <b>Code</b>
                <span className={styles.comma}>, </span>
                <span>the real source</span>
              </p>
            </div>
          </div>
        </div>

        <div
          role="img"
          aria-label="Two hours of work, followed by months of waiting"
          data-reveal
          className={styles.time}
        >
          <div className={styles.timeLabels}>
            <p>
              Work <span className={cx(styles.timeFigure, styles.accent)}>2 hours</span>
            </p>
            <p>
              Waiting <span className={styles.timeFigure}>Months</span>
            </p>
          </div>
          <div className={styles.timeBar}>
            <span className={cx(styles.timeDot, styles.animated)} />
          </div>
        </div>

        <ul data-reveal-children className={styles.causes}>
          {CAUSES.map(({ title, text }) => (
            <li key={title}>
              <h3 className={styles.itemTitle}>{title}</h3>
              <p className="body-text">{text}</p>
            </li>
          ))}
        </ul>
      </CasePanel>
    </>
  );
}

/* ───────── Loop ───────── */

// Where each ball sits on the ring, in % of the image.
const PHASES = [
  { name: "Understand", who: "UX decides", x: 48.25, y: 10 },
  { name: "Design", who: "UX decides", x: 88.94, y: 36.45 },
  { name: "Build", who: "UX decides", x: 74.13, y: 78.63 },
  { name: "Validate", who: "UX decides", x: 23.63, y: 77.9 },
  { name: "Release", who: "Development decides", x: 10.13, y: 35.8 },
];

/** Every phase lights up for its share of a ten second round. */
const PHASE_SECONDS = 2;

export function AiLoop() {
  return (
    <>
      <Halo left="35%" top="0px" width="65%" height="700px" strength={0.36} />
      <div className={styles.loop}>
        <div data-reveal className={styles.loopText}>
          <Heading>One continuous loop, with the code as the source</Heading>
          <p className="body-text">
            Claude does the work in every phase, but a person decides. UX in the first four,
            development at release. Real components are the starting point and the result.
          </p>
        </div>

        <div data-reveal className={styles.ring}>
          <div className={styles.ringImage}>
            <Image
              src={`${ASSETS}/loop-ring.webp`}
              alt="A ring with five green balls, one for each phase, and a person in the middle"
              width={800}
              height={620}
              sizes="(min-width: 1800px) 800px, (min-width: 1440px) 500px, (min-width: 1200px) 390px, 470px"
            />
            {PHASES.map(({ name, x, y }, i) => (
              <Glow key={name} kind="phase" x={x} y={y} size={23.75} delay={i * PHASE_SECONDS} />
            ))}
            <p className={styles.ringPerson}>A person decides</p>
          </div>
          <ol className={styles.ringPhases}>
            {PHASES.map(({ name, who }, i) => (
              <li key={name}>
                <span aria-hidden="true" className={styles.phaseDot}>
                  <Glow kind="phase" x={50} y={50} size={290} delay={i * PHASE_SECONDS} />
                </span>
                <b>{name}</b> <span className={styles.phaseWho}>{who}</span>
              </li>
            ))}
          </ol>
        </div>

        <Glass reveal className={styles.robotCard}>
          <Image
            src={`${ASSETS}/ai-robot.webp`}
            alt="The a.s.r. robot mascot with a laptop"
            width={1024}
            height={891}
            sizes="150px"
            className={styles.robot}
          />
          <div>
            <h3 className={styles.itemTitle}>Better every round</h3>
            <p className="body-text">
              Every review comment becomes a fixed rule for Claude, so we don&rsquo;t have to make
              the same remark twice.
            </p>
          </div>
        </Glass>
      </div>
    </>
  );
}

/* ───────── How we make a component ───────── */

type Task = { text: string; approval?: boolean };

const STEPS: { phase: string; claude: Task; ux: Task; development?: Task }[] = [
  {
    phase: "Understand",
    claude: { text: "Finds what already exists and collects the sources" },
    ux: { text: "Confirms the goal and makes the design" },
  },
  {
    phase: "Design",
    claude: { text: "Reads the Figma design and writes the build plan" },
    ux: { text: "on the build plan", approval: true },
  },
  {
    phase: "Build",
    claude: { text: "Builds code and stories, compares them with Figma" },
    ux: { text: "on code and design", approval: true },
  },
  {
    phase: "Validate",
    claude: { text: "Tests behaviour, edge cases and WCAG" },
    ux: { text: "Tests with a screen reader, judges the findings" },
  },
  {
    phase: "Release",
    claude: { text: "Puts the review package together" },
    ux: { text: "Hands over the package" },
    development: { text: "after review, development opens the PR and merges", approval: true },
  },
];

const BREAKING = [
  {
    title: "Development joins at the start",
    text: "They decide if the change fits the next major version.",
  },
  {
    title: "Without a break if we can",
    text: "Then the old name keeps working and teams notice nothing.",
  },
  {
    title: "One team tries it first",
    text: "They test the migration note before anything is merged.",
  },
];

function TaskCell({ who, task, step }: { who: "Claude" | "UX" | "Development"; task: Task; step: number }) {
  return (
    <div
      className={cx(styles.task, task.approval && styles.approval, styles[`task${who}`])}
      style={{ "--step": step } as CSSProperties}
    >
      {task.approval && (
        <span
          aria-hidden="true"
          className={cx(styles.approvalLight, styles.animated)}
          style={{ animationDelay: `${step * PHASE_SECONDS}s` }}
        />
      )}
      <p className={styles.taskWho}>{who}</p>
      {task.approval && (
        <p className={styles.approvalTitle}>
          <Check size={16} />
          Approval
        </p>
      )}
      <p>{task.text}</p>
    </div>
  );
}

export function AiSteps() {
  return (
    <>
      <Halo left="0%" top="-60px" width="100%" height="900px" strength={0.36} />
      <CasePanel>
        <div data-reveal className={styles.stepsHead}>
          <Heading>How we make a new component</Heading>
          <p className="body-text">
            UX approves twice: the plan before there is any code, and the result before it is
            tested.
          </p>
        </div>

        <div data-reveal className={styles.lanes}>
          {/* Row labels of the table; every task already names its owner. */}
          {[
            ["Claude", "does the work"],
            ["UX", "steers and decides"],
            ["Development", "decides about code"],
          ].map(([role, does], i) => (
            <div key={role} aria-hidden="true" className={styles.lane} style={{ gridRow: i + 2 }}>
              <p>{role}</p>
              <p>{does}</p>
            </div>
          ))}
          <ol className={styles.steps}>
            {STEPS.map(({ phase, claude, ux, development }, i) => (
              <li key={phase} className={styles.step}>
                <h3 className={styles.stepTitle} style={{ "--step": i } as CSSProperties}>
                  <span aria-hidden="true" className={styles.stepNumber}>
                    {i + 1}
                  </span>
                  {phase}
                  {i < STEPS.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.stepArrow}
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  )}
                </h3>
                <div className={styles.stepTasks}>
                  <TaskCell who="Claude" task={claude} step={i} />
                  <TaskCell who="UX" task={ux} step={i} />
                  {development && <TaskCell who="Development" task={development} step={i} />}
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.noBuilding}>
            No building. Development steps in when the package is complete and tested.
          </p>
        </div>

        <div data-reveal className={styles.breaking}>
          <h3 className={styles.subTitle}>And if a change breaks something?</h3>
          <ul className={styles.breakingList}>
            {BREAKING.map(({ title, text }) => (
              <li key={title}>
                <p className={styles.breakingTitle}>{title}</p>
                <p className={styles.smallText}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </CasePanel>
    </>
  );
}

/* ───────── First example ───────── */

const FIGURES = [
  {
    figure: "2 hours",
    text: "of UX time, by my own estimate afterwards. There was a design to start from.",
  },
  { figure: "2 hours", text: "of Claude working on design, code, tests and documentation" },
  { figure: "59", text: "new tests, which together touch all code of the component" },
];

const PACKAGE = [
  { part: "Component", detail: "built with existing tokens", done: true },
  { part: "Tests", detail: "59 new ones", done: true },
  { part: "Stories", detail: "with documentation", done: true },
  { part: "Screenshots", detail: "next to the design", done: true },
  { part: "Open questions", detail: "for development", done: true },
  { part: "Screen reader test", detail: "still to do", done: false },
  { part: "Development review", detail: "still to do", done: false },
];

export function AiExample() {
  return (
    <div className={styles.example}>
      <Halo left="0%" top="60px" width="100%" height="900px" strength={0.34} />
      <div data-reveal className={styles.exampleHead}>
        <div>
          <Eyebrow>First example · Toggle Card</Eyebrow>
          <Heading>From design to review package in one day</Heading>
        </div>
        <MotionButton />
      </div>

      <div className={styles.filmRow}>
        <Glass layers={2} glow reveal className={styles.film}>
          <ToggleCardFilm label="3D animation in five phases: UX draws a blueprint, Claude turns it into a component, UX approves, everything is tested and development decides. The Toggle Card is ready." />
        </Glass>
        <ul data-reveal-children className={styles.figures}>
          {FIGURES.map(({ figure, text }) => (
            <li key={text}>
              <p className={cx(styles.figure, styles.accent)}>{figure}</p>
              <p className="body-text">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.resultRow}>
        <Glass reveal className={styles.built}>
          <Image
            src={`${ASSETS}/toggle-card.png`}
            alt="The built Toggle Card in Dutch: three insurances with a tag or a toggle"
            width={736}
            height={385}
            sizes="(min-width: 1800px) 716px, (min-width: 1440px) 560px, (min-width: 1200px) 450px, 75vw"
            className={styles.builtImage}
          />
          {/* Too small to read on a phone: two live cards instead. */}
          <div className={styles.builtCards}>
            <ToggleCard on={false} compact />
            <ToggleCard on outline="brand" compact />
          </div>
        </Glass>
        <div data-reveal className={styles.package}>
          <div className={styles.packageBar}>
            <h3>
              <span aria-hidden="true">✱ </span>Review package
            </h3>
            <span>toggle-card</span>
          </div>
          <ul className={styles.packageList}>
            {PACKAGE.map(({ part, detail, done }) => (
              <li key={part} className={done ? undefined : styles.open}>
                <span className={styles.packageMark}>{done ? <Check size={15} /> : <i />}</span>
                <span className={styles.packagePart}>{part}</span>
                <span className={styles.packageDetail}>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────── Development stays in control ───────── */

const CONTROL = [
  {
    icon: "home",
    title: "Build locally",
    text: "UX works in its own copy, with read-only access.",
  },
  {
    icon: "layers",
    title: "We read, dev writes",
    text: "Development opens the pull request from our review package.",
  },
  {
    icon: "filter",
    title: "Our own standards",
    text: "The existing lint, tests and pipeline apply in full.",
  },
  {
    icon: "git-merge",
    title: "Merged by development",
    text: "Only after review and a green pipeline.",
  },
];

export function AiControl() {
  return (
    <>
      <Halo left="-2%" top="20px" width="60%" height="600px" strength={0.3} />
      <div className={styles.control}>
        <div data-reveal className={styles.controlText}>
          <Heading>Development stays in control</Heading>
          <p className="body-text">
            UX can&rsquo;t push anything to production. Development is the gate.
          </p>
        </div>
        <div data-reveal className={styles.gate}>
          <Image
            src={`${ASSETS}/gate.webp`}
            alt="A gate with a green light, where a package passes through on a path"
            width={937}
            height={884}
            sizes="(min-width: 1800px) 690px, (min-width: 1200px) 520px, (min-width: 900px) 520px, 90vw"
          />
          <Glow kind="lamp" x={70.9} y={4} size={33.3} />
        </div>
        <ul data-reveal-children className={styles.controlList}>
          {CONTROL.map(({ icon, title, text }) => (
            <li key={title}>
              <Tile icon={`${ASSETS}/${icon}.svg`} />
              <div>
                <h3 className={styles.itemTitle}>{title}</h3>
                <p className={styles.smallText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ───────── Goal ───────── */

const TARGETS = [
  { figure: "≤ 1", text: "review round per contribution" },
  { figure: "50%", text: "fewer developer hours" },
  { figure: "8 of 10", text: "merged without a rebuild" },
  { figure: "≤ today", text: "accessibility issues per pull request" },
];

export function AiGoal() {
  return (
    <>
      <Halo left="0%" top="-40px" width="100%" height="800px" strength={0.36} />
      <CasePanel>
        <div className={styles.goalTop}>
          <div data-reveal className={styles.goalText}>
            <Heading>
              Our goal: from six days <br className={styles.goalBreak} />
              to six hours
            </Heading>
            <p className="body-text">
              For one new component, UX and development together. Today is an estimate. A pilot of
              twelve weeks measures both.
            </p>
            <dl className={styles.bars}>
              <div>
                <dt>Today, estimate</dt>
                <dd>
                  <span aria-hidden="true" className={cx(styles.bar, styles.animated)} />6 days
                </dd>
              </div>
              <div className={styles.barGoal}>
                <dt>Goal</dt>
                <dd>
                  <span aria-hidden="true" className={cx(styles.bar, styles.animated)} />6 hours
                </dd>
              </div>
            </dl>
          </div>
          <Image
            src={`${ASSETS}/blocks.webp`}
            alt="Interface blocks, such as a button, a toggle and a card, fitted together into one component"
            width={917}
            height={587}
            sizes="(min-width: 1800px) 540px, (min-width: 600px) 440px, 80vw"
            data-reveal
            className={styles.blocks}
          />
        </div>
        <h3 data-reveal className={cx(styles.subTitle, styles.targetsTitle)}>What the pilot has to show</h3>
        <ul data-reveal-children className={styles.targets}>
          {TARGETS.map(({ figure, text }) => (
            <li key={figure}>
              <p className={styles.targetFigure}>{figure}</p>
              <p className={styles.targetText}>{text}</p>
            </li>
          ))}
        </ul>
      </CasePanel>
    </>
  );
}

/* ───────── Closing ───────── */

export function AiClosing() {
  return (
    <>
      <Halo left="40%" top="-20px" width="60%" height="500px" strength={0.34} />
      <div className={styles.closing}>
        <div data-reveal className={styles.closingText}>
          <p className={styles.closingLine}>
            We take away <br />
            translation steps, <br />
            <span className={styles.accent}>not disciplines.</span>
          </p>
          <div className={styles.closingButtons}>
            <Button type="primary" size="s" href="/latest-work">
              View more work
            </Button>
            <Button type="secondary" size="s" href="/contact">
              Contact me
            </Button>
          </div>
        </div>
        <div data-reveal className={styles.door}>
          <Glow kind="lamp" x={65.6} y={34.4} size={119} />
          <Image
            src={`${ASSETS}/door.webp`}
            alt="A path of stepping stones to an open door with green light"
            width={590}
            height={855}
            sizes="(min-width: 1800px) 360px, 310px"
          />
        </div>
      </div>
    </>
  );
}

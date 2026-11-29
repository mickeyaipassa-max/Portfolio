"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HowItWorks.module.css";

/*
 * "The process · Toggle Card" — five steps, rebuilt natively from the Figma
 * keyframes "Animation — step 1 … step 5" (page "Ai pagina"). The steps
 * advance by themselves (7 s each) and can be selected or paused; the
 * terminal lines of the active step appear one after another.
 *
 * - Pauses when scrolled out of view and on request (Pause button).
 * - With prefers-reduced-motion it does not advance and shows step 3 (the
 *   static state in the Figma page), with all lines visible at once.
 */

const STEP_MS = 7000;
const STATIC_STEP = 2;

type Segment = { text: string; tone?: "accent" | "dim" | "white" };
type Line = Segment[];

type Step = {
  key: string;
  label: string;
  title: [string, string, string]; // before, highlighted, after
  layers: { text: string; indent?: boolean; active?: boolean }[];
  terminal: Line[];
  readsRepo: boolean;
};

const LAYERS_COMPONENT = [
  { text: "Toggle Card", active: true },
  { text: "state=default", indent: true },
  { text: "state=active", indent: true },
  { text: "state=dependent", indent: true },
  { text: "state=fixed", indent: true },
  { text: "compact: true / false", indent: true },
];

const STEPS: Step[] = [
  {
    key: "figma",
    label: "Figma",
    title: ["Built in ", "Figma", ""],
    layers: [
      { text: "Toggle Card", active: true },
      { text: "Icon", indent: true },
      { text: "Title", indent: true },
      { text: "Description", indent: true },
      { text: "More info", indent: true },
      { text: "Toggle", indent: true },
    ],
    terminal: [],
    readsRepo: false,
  },
  {
    key: "component",
    label: "Component",
    title: ["Claude Code turns it into a ", "component", ""],
    layers: LAYERS_COMPONENT,
    terminal: [
      [{ text: ">", tone: "accent" }, { text: " Turn this design into a component with variants" }],
      [{ text: "●", tone: "white" }, { text: " figma · use_figma", tone: "white" }],
      [{ text: "  ⎿ component ‘Toggle Card’ created", tone: "dim" }],
      [{ text: "  ⎿ 4 variants: default · active · dependent · fixed", tone: "dim" }],
      [{ text: "  ⎿ property: compact (true / false)", tone: "dim" }],
      [{ text: "✓", tone: "accent" }, { text: " component is ready in Figma" }],
    ],
    readsRepo: false,
  },
  {
    key: "audit",
    label: "Audit",
    title: ["", "Audit", " against the real repo"],
    layers: LAYERS_COMPONENT,
    terminal: [
      [{ text: ">", tone: "accent" }, { text: " Audit the component against the repo" }],
      [{ text: "● Read · src/components/** (read-only)", tone: "white" }],
      [{ text: "  " }, { text: "✓", tone: "accent" }, { text: " asr-toggle, -tag, -button, -dialog, -pictogram exist" }],
      [{ text: "  " }, { text: "✓", tone: "accent" }, { text: " pattern: AsrBaseElement + BreakpointController, same as asr-card" }],
      [{ text: "  " }, { text: "✓", tone: "accent" }, { text: " 15 --asr-* tokens found · 0 new needed" }],
      [{ text: "  " }, { text: "✓", tone: "accent" }, { text: " typography via DS classes · no hex, no inline px" }],
    ],
    readsRepo: true,
  },
  {
    key: "build",
    label: "Build",
    title: ["", "Building", " in the local copy"],
    layers: LAYERS_COMPONENT,
    terminal: [
      [{ text: ">", tone: "accent" }, { text: " Build it as a Lit component in the local copy" }],
      [{ text: "● Write · src/components/toggle-card/", tone: "white" }],
      [{ text: "  + index.ts  + toggle-card.ts  + toggle-card.styles.ts", tone: "dim" }],
      [{ text: "  + toggle-card.stories.ts  + toggle-card.test.ts", tone: "dim" }],
      [{ text: "● Write · toggle-card-group/ (5 files)", tone: "white" }],
      [{ text: "● Update · components/index.ts (+2 exports)", tone: "white" }],
      [{ text: "@customElement('asr-toggle-card')", tone: "accent" }],
      [{ text: "export class AsrToggleCard extends AsrBaseElement {" }],
    ],
    readsRepo: true,
  },
  {
    key: "handover",
    label: "Handover",
    title: ["Review package to ", "frontend", ""],
    layers: [],
    terminal: [],
    readsRepo: false,
  },
];

const REPO_CHIPS = [
  { title: "Codebase", detail: "src/components" },
  { title: "Way of building", detail: "conventions · stories" },
  { title: "Logic", detail: "patterns · asr-card" },
  { title: "DS tokens", detail: "--asr-* · 15 used" },
];

const AUDIT_ROW_1 = ["✓ asr-pictogram", "✓ title · 20 bold", "✓ asr-toggle"];
const AUDIT_ROW_2 = ["✓ asr-button · text", "✓ padding 24 · radius 6"];
const AUDIT_ROW_3 = ["✓ border brand-asr", "✓ shadow-sm"];

const VARIANTS = [
  { state: "default", on: false, pill: "" },
  { state: "active", on: true, pill: "" },
  { state: "dependent", on: false, pill: "Only with [option]" },
  { state: "fixed", on: true, pill: "Included", accent: true },
] as const;

/* ───────── Panels ───────── */

function FigmaCard({ active, toggle }: { active: boolean; toggle: "off" | "on" }) {
  return (
    <div className={`${styles.card}${active ? ` ${styles.cardActive}` : ""}`}>
      <span className={styles.cardIcon}>
        <img src="/ai-workflow/home.svg" alt="" aria-hidden="true" />
      </span>
      <div className={styles.cardText}>
        <p className={styles.cardTitle}>Opstalverzekering</p>
        <p className={styles.cardDesc}>
          Verzeker je woning voor bijvoorbeeld brand, storm of inbraak.
        </p>
        <p className={styles.cardLink}>Meer informatie</p>
      </div>
      <span className={`${styles.switch}${toggle === "on" ? ` ${styles.switchOn}` : ""}`}>
        <span className={styles.knob} />
      </span>
    </div>
  );
}

function Canvas({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className={styles.canvas}>
        <p className={styles.canvasLabel}># Toggle Card</p>
        <div className={styles.selected}>
          <i className={`${styles.handle} ${styles.hTl}`} />
          <i className={`${styles.handle} ${styles.hTr}`} />
          <i className={`${styles.handle} ${styles.hBl}`} />
          <i className={`${styles.handle} ${styles.hBr}`} />
          <FigmaCard active={false} toggle="off" />
        </div>
        <p className={styles.sizeBadge}>744 × 137</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className={styles.canvas}>
        <p className={`${styles.canvasLabel} ${styles.canvasLabelAccent}`}>❖ Toggle Card · 4 variants</p>
        <div className={styles.variants}>
          {VARIANTS.map((variant) => (
            <div key={variant.state}>
              <p className={styles.variantLabel}>state={variant.state}</p>
              <div
                className={`${styles.miniCard}${
                  variant.state === "active" || variant.state === "fixed" ? ` ${styles.miniCardAccent}` : ""
                }`}
              >
                <p className={styles.miniTitle}>Opstalverzekering</p>
                <p className={styles.miniDesc}>Verzeker je woning voor…</p>
                <div className={styles.miniFoot}>
                  <span className={styles.miniLink}>Meer informatie</span>
                  {variant.pill ? (
                    <span className={styles.miniPill}>{variant.pill}</span>
                  ) : (
                    <span className={`${styles.switch} ${styles.switchSmall}${variant.on ? ` ${styles.switchOn}` : ""}`}>
                      <span className={styles.knob} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const chips = (items: string[], dimLast = false) => (
    <div className={styles.auditRow}>
      {items.map((item, i) => (
        <span
          key={item}
          className={`${styles.auditTag}${dimLast && step === 2 && i === items.length - 1 ? ` ${styles.auditTagDim}` : ""}`}
        >
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className={styles.canvas}>
      <p className={`${styles.canvasLabel} ${styles.canvasLabelAccent}`}>❖ Toggle Card · state=active</p>
      {chips(AUDIT_ROW_1)}
      <FigmaCard active toggle="on" />
      {chips(AUDIT_ROW_2)}
      {chips(step === 3 ? [...AUDIT_ROW_3, "✓ 15 --asr-* tokens · 0 new"] : AUDIT_ROW_3, true)}
    </div>
  );
}

function FigmaPanel({ step }: { step: number }) {
  return (
    <div className={styles.figmaPanel}>
      <div className={styles.toolbar}>
        <span className={styles.tools} aria-hidden="true">
          <i />
          <i className={styles.toolActive} />
          <i />
          <i />
        </span>
        <span className={styles.toolbarTitle}>Toggle Card / Design</span>
        <span className={styles.toolbarRight}>
          <span className={styles.avatar}>UX</span>
          <span className={styles.share}>Share</span>
        </span>
      </div>
      <div className={styles.figmaBody}>
        <div className={styles.layers}>
          <p className={styles.layersTitle}>LAYERS</p>
          {STEPS[step].layers.map((layer) => (
            <p
              key={layer.text}
              className={`${styles.layer}${layer.active ? ` ${styles.layerActive}` : ""}${layer.indent ? ` ${styles.layerIndent}` : ""}`}
            >
              {layer.text}
            </p>
          ))}
        </div>
        <Canvas step={step} />
      </div>
    </div>
  );
}

function TerminalLine({ line, index, animate }: { line: Line; index: number; animate: boolean }) {
  return (
    <p
      className={`${styles.tLine}${animate ? ` ${styles.tLineAnimated}` : ""}`}
      style={animate ? { animationDelay: `${0.4 + index * 0.55}s` } : undefined}
    >
      {line.map((segment, i) => (
        <span key={i} className={segment.tone ? styles[`tone_${segment.tone}`] : undefined}>
          {segment.text}
        </span>
      ))}
    </p>
  );
}

function ClaudePanel({ step, animate }: { step: number; animate: boolean }) {
  const { terminal } = STEPS[step];
  return (
    <div className={styles.claudePanel}>
      <div className={styles.claudeHeader}>
        <span className={styles.claudeBrand}>✱ Claude Code</span>
        <span className={styles.claudePath}>~/UX-Component-Lab/ds-copy · read-only</span>
      </div>
      <div className={styles.terminal} key={step}>
        {step === 0 ? (
          <>
            <div className={styles.welcome}>
              <p className={styles.welcomeTitle}>✱ Welcome to Claude Code</p>
              <p>repo: ASR.DesignSystem 4.17.0 (local copy)</p>
              <p>permissions: read-only · no push to Azure</p>
              <p>mcp: figma (read-only)</p>
            </div>
            <p className={styles.tLine}>
              <span className={styles.tone_accent}>&gt;</span>
            </p>
            <p className={`${styles.tLine} ${styles.tone_dim}`}>
              # waiting for the design in Figma …<span className={styles.cursor} aria-hidden="true" />
            </p>
          </>
        ) : (
          terminal.map((line, i) => (
            <TerminalLine key={i} line={line} index={i} animate={animate} />
          ))
        )}
      </div>
    </div>
  );
}

function Handover() {
  return (
    <div className={styles.handover}>
      <div className={styles.handoverLeft}>
        <div className={styles.packageCard}>
          <p className={styles.packageTitle}>Review package · Toggle Card</p>
          {[
            ["change.diff", "1,053 lines"],
            ["validation.md", "what was tested locally"],
            ["handover.md", "choices + steps"],
          ].map(([file, detail]) => (
            <div key={file} className={styles.file}>
              <span className={styles.fileName}>{file}</span>
              <span className={styles.fileDetail}>{detail}</span>
            </div>
          ))}
        </div>
        <div>
          <p className={styles.statement}>
            We read,
            <br />
            dev writes.
          </p>
          <p className={styles.statementSub}>Code only arrives via a developer in the repo.</p>
        </div>
      </div>
      <div className={styles.atFrontend}>
        <p className={styles.atLabel}>AT FRONTEND · NEXT STEP</p>
        <p className={styles.atTitle}>Frontend reviews and decides</p>
        <div className={styles.atChips}>
          {["feat/ branch", "pipeline: lint · tsc · tests", "review by dev", "dev decides on merge"].map((chip, i, all) => (
            <span key={chip} className={`${styles.atChip}${i === all.length - 1 ? ` ${styles.atChipAccent}` : ""}`}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Section ───────── */

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(query.matches);
      if (query.matches) setStep(STATIC_STEP);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Advance every STEP_MS; selecting a step restarts the timer.
  useEffect(() => {
    if (reduced || paused || !inView) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [step, reduced, paused, inView]);

  const current = STEPS[step];
  const [before, highlight, after] = current.title;

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="how-it-works-title">
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <p className={styles.kicker}>THE PROCESS · TOGGLE CARD</p>
          <h2 id="how-it-works-title" className={styles.title}>
            {before}
            {highlight && <span className={styles.accent}>{highlight}</span>}
            {after}
          </h2>
        </div>
        <div className={styles.controls}>
          <ol className={styles.steps}>
            {STEPS.map((item, i) => {
              const state = i < step ? styles.stepDone : i === step ? styles.stepActive : "";
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    className={`${styles.step} ${state}`}
                    aria-current={i === step ? "step" : undefined}
                    onClick={() => setStep(i)}
                  >
                    <span className={styles.stepNum}>{i < step ? "✓" : i + 1}</span>
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ol>
          {!reduced && (
            <button
              type="button"
              className={styles.pause}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? "Play animation" : "Pause animation"}
            </button>
          )}
        </div>
      </div>

      {step < 4 ? (
        <div className={styles.panels}>
          <FigmaPanel step={step} />
          <ClaudePanel step={step} animate={!reduced} />
        </div>
      ) : (
        <Handover />
      )}

      <p className={`${styles.caption}${current.readsRepo ? "" : ` ${styles.captionHidden}`}`}>
        ↑ READS FROM THE REPO · WRITES NOTHING BACK
      </p>

      <div className={styles.strip}>
        <span className={styles.lock} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        </span>
        <div className={styles.stripText}>
          <p className={styles.stripTitle}>Local copy of the real repo</p>
          <p className={styles.stripDesc}>
            ASR.DesignSystem 4.17.0 · read-only · code only arrives via a developer in the repo
          </p>
        </div>
        <ul className={styles.repoChips}>
          {REPO_CHIPS.map((chip) => (
            <li key={chip.title} className={`${styles.repoChip}${current.readsRepo ? ` ${styles.repoChipOn}` : ""}`}>
              <span className={styles.repoChipTitle}>{chip.title}</span>
              <span className={styles.repoChipDetail}>{chip.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

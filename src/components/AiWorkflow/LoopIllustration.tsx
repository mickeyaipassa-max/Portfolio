"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LoopIllustration.module.css";

/*
 * Loop illustration for the hero of the AI workflow page: four phases
 * (Understand → Design → Build → Validate), four seconds each, 16 s per
 * loop. Rebuilt natively from the Figma keyframes ("Loop keyframe — …",
 * page "Ai pagina") — a 724 × 567 stage that is scaled to its container.
 *
 * - Pauses when scrolled out of view or when the tab is hidden.
 * - With prefers-reduced-motion it stays on the first phase (static).
 * - Decorative: exposed to assistive tech as a single image.
 */

const STAGE_W = 724;
const STAGE_H = 567;
const PHASE_MS = 4000;

// Below this container width the side notes would be unreadably small, so
// they are hidden and only the ring is shown (cropped to its bounds).
const COMPACT_BELOW = 560;
const RING_CROP = { x: 90, y: 40, w: 544, h: 487 };

const CX = 362;
const CY = 283;

const PHASES = [
  { name: "Understand", x: CX, y: 83, arc: "M162 283 A200 200 0 0 1 362 83" },
  { name: "Design", x: 562, y: CY, arc: "M362 83 A200 200 0 0 1 562 283" },
  { name: "Build", x: CX, y: 483, arc: "M562 283 A200 200 0 0 1 362 483" },
  { name: "Validate", x: 162, y: CY, arc: "M362 483 A200 200 0 0 1 162 283" },
] as const;

const TOKENS = [
  { label: "asr-card", left: 236, top: 181 },
  { label: "asr-button", left: 411, top: 181 },
  { label: "asr-toggle", left: 411, top: 363 },
  { label: "asr-tag", left: 274, top: 152 },
  { label: "asr-dialog", left: 230, top: 363 },
  { label: "--asr-color-*", left: 286, top: 391 },
];

const PULSE = [
  { d: 52, size: 9, opacity: 0.9 },
  { d: 72, size: 7, opacity: 0.6 },
  { d: 90, size: 5, opacity: 0.35 },
];

const ICON_PROPS = {
  width: 12,
  height: 12,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function NoteHeader({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.noteHeader}>
      <span className={styles.noteBadge}>{children}</span>
      <span className={styles.noteLabel}>{label}</span>
    </div>
  );
}

function NoteUnderstand() {
  return (
    <>
      <NoteHeader label="CUSTOMER QUESTION">
        <svg {...ICON_PROPS}>
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.5" y2="16.5" />
        </svg>
      </NoteHeader>
      <p className={styles.noteQuestion}>Which coverage do I want to turn on or off?</p>
      <p className={styles.noteSub}>customer insight and research</p>
    </>
  );
}

function NoteDesign() {
  return (
    <>
      <NoteHeader label="DESIGN IN FIGMA">
        <span className={styles.badgeLetter}>F</span>
      </NoteHeader>
      <div className={styles.miniCard}>
        <span className={styles.miniIcon}>
          <svg {...ICON_PROPS} width={12} height={12} strokeWidth={2.2} color="#111111">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </span>
        <span className={styles.miniText}>
          <span className={styles.miniTitle}>Opstalverzekering</span>
          <span className={styles.miniSub}>brand, storm of inbraak</span>
        </span>
        <span className={styles.miniToggle}>
          <span className={styles.miniKnob} />
        </span>
      </div>
    </>
  );
}

function NoteBuild() {
  return (
    <>
      <NoteHeader label="BUILT WITH THE DS">
        <svg {...ICON_PROPS}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </NoteHeader>
      <div className={styles.code}>
        <span>
          &lt;<span className={styles.codeTag}>asr-toggle-card</span>
        </span>
        <span>checked&gt;…</span>
      </div>
    </>
  );
}

function NoteValidate({ complete }: { complete: boolean }) {
  const rows = ["with users", "with data", "back to the loop"];
  return (
    <>
      <NoteHeader label="TESTING">
        <svg {...ICON_PROPS}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </NoteHeader>
      {rows.map((row, i) => {
        const done = complete || i < 2;
        return (
          <div key={row} className={styles.check}>
            <span className={`${styles.checkBox}${done ? ` ${styles.checkDone}` : ""}`}>
              {done && (
                <svg {...ICON_PROPS} width={10} height={10} strokeWidth={3.5}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            <span>{row}</span>
          </div>
        );
      })}
    </>
  );
}

export function LoopIllustration() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [width, setWidth] = useState(0);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);

  // Scale the fixed-size stage to the container.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => observer.disconnect();
  }, []);

  // Pause off-screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Respect reduced motion.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Advance the phase every four seconds.
  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setPhase((p) => (p + 1) % PHASES.length);
    }, PHASE_MS);
    return () => window.clearInterval(id);
  }, [reduced, inView]);

  const current = reduced ? 0 : phase;
  const previous = (current + PHASES.length - 1) % PHASES.length;
  const compact = width > 0 && width < COMPACT_BELOW;
  const crop = compact ? RING_CROP : { x: 0, y: 0, w: STAGE_W, h: STAGE_H };
  const scale = width > 0 ? width / crop.w : 1;

  const active = PHASES[current];
  const toCentre = { dx: CX - active.x, dy: CY - active.y };
  const len = Math.hypot(toCentre.dx, toCentre.dy);

  const noteState = (i: number) =>
    i === current ? styles.noteActive : i === previous ? styles.noteDim : styles.noteHidden;

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      style={{ aspectRatio: `${crop.w} / ${crop.h}` }}
      role="img"
      aria-label="The continuous loop: Understand, Design, Build, Validate, running on real components from the a.s.r. Design System"
    >
      <div
        className={styles.stage}
        data-ready={width > 0 ? "true" : "false"}
        style={{
          transform: `translate(${-crop.x * scale}px, ${-crop.y * scale}px) scale(${scale})`,
        }}
        aria-hidden="true"
      >
        <div className={styles.ring} />
        <div className={styles.orbit} />

        <svg className={styles.arcs} width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}>
          <path
            key={current}
            className={styles.arc}
            d={active.arc}
            pathLength={1}
            fill="none"
            strokeWidth={6}
            strokeLinecap="round"
          />
        </svg>

        <div className={styles.core}>
          <p className={styles.coreText}>
            Real components
            <br />
            from the a.s.r.
            <br />
            Design System
          </p>
          <p className={styles.living}>
            <span className={styles.livingDot} />
            LIVING PLATFORM
          </p>
        </div>

        {TOKENS.map((token, i) => (
          <span
            key={token.label}
            className={styles.token}
            style={{ left: token.left, top: token.top, animationDelay: `${-i * 1.1}s` }}
          >
            {token.label}
          </span>
        ))}

        <div key={`pulse-${current}`}>
          {PULSE.map((dot, i) => (
            <span
              key={dot.d}
              className={styles.pulse}
              style={{
                width: dot.size,
                height: dot.size,
                left: active.x + (toCentre.dx / len) * dot.d - dot.size / 2,
                top: active.y + (toCentre.dy / len) * dot.d - dot.size / 2,
                opacity: dot.opacity,
                animationDelay: `${i * 0.18}s`,
              }}
            />
          ))}
        </div>

        {PHASES.map((p, i) => (
          <div
            key={p.name}
            className={styles.nodeWrap}
            style={{ left: p.x, top: p.y }}
          >
            {i === current && <span className={styles.halo} />}
            <span className={`${styles.node}${i === current ? ` ${styles.nodeActive}` : ""}`}>
              {p.name}
            </span>
          </div>
        ))}

        {!compact && (
          <>
            <div className={`${styles.note} ${styles.noteUnderstand} ${noteState(0)}`}>
              <NoteUnderstand />
            </div>
            <div className={`${styles.note} ${styles.noteDesign} ${noteState(1)}`}>
              <NoteDesign />
            </div>
            <div className={`${styles.note} ${styles.noteBuild} ${noteState(2)}`}>
              <NoteBuild />
            </div>
            <div className={`${styles.note} ${styles.noteValidate} ${noteState(3)}`}>
              <NoteValidate complete={3 !== current} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

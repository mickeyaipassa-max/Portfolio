"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Glass, Halo, PillLayers } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { Tag } from "@/components/Tag/Tag";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr-steps";
import styles from "./CaseCarousel.module.css";

const texts = translator(NL);

const STEPS = [
  {
    title: "Jouw situatie",
    goal: "Goal: Collect only the necessary information required to display product options.",
  },
  {
    title: "Jouw dekking",
    goal: "Goal: Showcase the available products / coverages and add-ons.",
  },
  {
    title: "Jouw gegevens",
    goal: "Goal: Complete the product application.",
  },
  {
    title: "Laatste vragen",
    goal: "Goal: Determine eligibility through mandatory underwriting questions.",
  },
  {
    title: "Samenvatting",
    goal: "Goal: Provide users with an overview of their selected products and information. Also to finalize the application with informed consent and clarity.",
  },
  {
    title: "Succes",
    goal: "Goal: Confirm the successful submission of the application.",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

function ArrowIcon({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={flipped ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export function CaseCarousel({ lang }: { lang: Lang }) {
  const t = texts(lang);
  const windowRef = useRef<HTMLDivElement>(null);
  const moduleRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // Whether the track can still scroll in each direction. The arrows are
  // lit while it can and dim once it can't (not tied to the step number:
  // at the end of the track the last few steps share one scroll position).
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  // While a button-driven scroll is still animating, scroll events must not
  // overwrite the step that was asked for (at the end of the track the last
  // two steps share the same scroll position).
  const lockedUntil = useRef(0);

  const goTo = useCallback((index: number) => {
    const next = Math.max(0, Math.min(STEPS.length - 1, index));
    setActive(next);
    lockedUntil.current = Date.now() + 1500;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    moduleRefs.current[next]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      inline: "start",
      block: "nearest",
    });
  }, []);

  // At the end of the track the last few steps share one scroll position, so
  // once the track is at its end the counter and indicator show the last step.
  const shown = canNext ? active : STEPS.length - 1;

  // The scroll position a step snaps to, clamped to what the track can reach.
  const positionOf = useCallback((index: number) => {
    const win = windowRef.current;
    const first = moduleRefs.current[0];
    const card = moduleRefs.current[index];
    if (!win || !first || !card) return 0;
    const max = win.scrollWidth - win.clientWidth;
    const raw = card.offsetLeft - first.offsetLeft;
    return Math.max(0, Math.min(max, raw));
  }, []);

  // Arrow buttons move to the next step that actually changes the scroll
  // position (from the end, "previous" skips the steps that share it).
  const stepBy = useCallback(
    (direction: 1 | -1) => {
      const win = windowRef.current;
      if (!win) return;
      const left = win.scrollLeft;
      for (
        let i = shown + direction;
        i >= 0 && i < STEPS.length;
        i += direction
      ) {
        const position = positionOf(i);
        if (direction === 1 ? position > left + 2 : position < left - 2) {
          goTo(i);
          return;
        }
      }
    },
    [shown, positionOf, goTo],
  );

  useEffect(() => {
    const win = windowRef.current;
    if (!win) return;

    const updateEdges = () => {
      const max = win.scrollWidth - win.clientWidth;
      setCanPrev(win.scrollLeft > 2);
      setCanNext(win.scrollLeft < max - 2);
    };

    const onScroll = () => {
      updateEdges();
      if (Date.now() < lockedUntil.current) return;
      const atEnd = win.scrollLeft + win.clientWidth >= win.scrollWidth - 2;
      if (atEnd) {
        setActive(STEPS.length - 1);
        return;
      }
      const first = moduleRefs.current[0];
      const second = moduleRefs.current[1];
      if (!first || !second) return;
      const step = second.offsetLeft - first.offsetLeft;
      setActive(
        Math.max(0, Math.min(STEPS.length - 1, Math.round(win.scrollLeft / step))),
      );
    };

    // A finished button-driven scroll releases the lock right away.
    const onScrollEnd = () => {
      lockedUntil.current = 0;
    };

    updateEdges();
    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(win);

    win.addEventListener("scroll", onScroll, { passive: true });
    win.addEventListener("scrollend", onScrollEnd);
    return () => {
      resizeObserver.disconnect();
      win.removeEventListener("scroll", onScroll);
      win.removeEventListener("scrollend", onScrollEnd);
    };
  }, []);

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label={t("Foundation, six steps six goals")}
    >
      <Halo left="20%" top="160px" width="60%" height="700px" strength={0.3} />
      <div className="grid-container">
        <SectionHeading align="start">
          {t("Foundation,")} <br className={styles.titleBreak} />
          {t("six steps six goals")}
        </SectionHeading>
        <p data-reveal className={`body-text ${styles.intro}`}>
          {t("The design decisions at a glance. Each step shows the existing screen and its purpose within the insurance application flow.")}
        </p>
      </div>

      <div data-reveal className={styles.window} ref={windowRef} tabIndex={0} role="group" aria-label={t("Steps")}>
        <ol className={styles.track}>
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className={styles.module}
              ref={(el) => {
                moduleRefs.current[i] = el;
              }}
              aria-label={`${t("Step")} ${i + 1} ${t("of")} ${STEPS.length}`}
            >
              <Glass className={styles.card}>
                <div className={styles.index}>
                  <span className={styles.number}>{pad(i + 1)}</span>
                  <Tag type="secondary" size="m">
                    {`${t("Step")} ${i + 1}`}
                  </Tag>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className="body-text">{t(step.goal)}</p>
                <Image
                  src={`/case-asr/step-${i + 1}.webp`}
                  alt={`${t("Existing screen of step")} ${i + 1}: ${step.title}`}
                  width={924}
                  height={724}
                  sizes="(min-width: 1800px) 400px, 380px"
                  className={styles.shot}
                />
              </Glass>
            </li>
          ))}
        </ol>
      </div>

      <div data-reveal className={`grid-container ${styles.progress}`}>
        <div className={styles.indicators}>
          {STEPS.map((step, i) => (
            <button
              key={step.title}
              type="button"
              className={`${styles.indicator}${i === shown ? ` ${styles.indicatorActive}` : ""}`}
              aria-label={`${t("Go to step")} ${i + 1}: ${step.title}`}
              aria-current={i === shown ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span className={styles.marker} />
              {pad(i + 1)}
            </button>
          ))}
        </div>
        <div className={styles.nav}>
          <span aria-live="polite">
            {pad(shown + 1)} / {pad(STEPS.length)}
          </span>
          <button
            type="button"
            className={styles.navButton}
            aria-label={t("Previous step")}
            disabled={!canPrev}
            onClick={() => stepBy(-1)}
          >
            <PillLayers tone={canPrev ? "primary" : "secondary"} />
            <ArrowIcon flipped />
          </button>
          <button
            type="button"
            className={styles.navButton}
            aria-label={t("Next step")}
            disabled={!canNext}
            onClick={() => stepBy(1)}
          >
            <PillLayers tone={canNext ? "primary" : "secondary"} />
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}

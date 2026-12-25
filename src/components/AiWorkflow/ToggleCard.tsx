import type { Lang } from "@/lib/i18n";
import styles from "./ToggleCard.module.css";

const ALT: Record<Lang, { on: string; off: string }> = {
  en: { on: "Toggle on", off: "Toggle off" },
  nl: { on: "Schakelaar aan", off: "Schakelaar uit" },
};

/** Copy of the a.s.r. Toggle Card, in its own (light) brand style. */
export function ToggleCard({
  lang,
  on,
  outline,
  compact = false,
}: {
  /** The card itself is always Dutch, like the product. */
  lang: Lang;
  on: boolean;
  /** "brand": the yellow a.s.r. border. "selected": selected in the design tool. */
  outline?: "brand" | "selected";
  compact?: boolean;
}) {
  return (
    <div
      className={`${styles.card}${outline ? ` ${styles[outline]}` : ""}${compact ? ` ${styles.compact}` : ""}`}
    >
      <span className={styles.icon}>
        {/* eslint-disable-next-line @next/next/no-img-element -- small SVG */}
        <img src="/ai-workflow/home.svg" alt="" />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>Opstalverzekering</p>
        <p className={styles.description}>
          Verzeker je woning voor bijvoorbeeld brand, storm of inbraak.
        </p>
        <p className={styles.link}>Meer informatie</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- small SVG */}
      <img
        src={`/ai-workflow/${on ? "toggle-on" : "toggle-off"}.svg`}
        alt={ALT[lang][on ? "on" : "off"]}
        className={styles.toggle}
      />
    </div>
  );
}

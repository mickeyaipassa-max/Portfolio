import styles from "./ToggleCard.module.css";

/** Copy of the a.s.r. Toggle Card, in its own (light) brand style. */
export function ToggleCard({
  on,
  outline,
  compact = false,
}: {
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
        alt={on ? "Toggle on" : "Toggle off"}
        className={styles.toggle}
      />
    </div>
  );
}

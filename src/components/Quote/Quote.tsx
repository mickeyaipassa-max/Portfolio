import { Halo } from "@/components/Glass/Glass";
import styles from "./Quote.module.css";

export function Quote() {
  return (
    <div data-reveal className={styles.quote}>
      <Halo left="10%" top="-80px" width="80%" height="340px" strength={0.36} />
      <p className={styles.text}>
        &ldquo;I believe the best solutions emerge when different perspectives come together.&rdquo;
      </p>
      <p className={styles.eyebrow}>Better together</p>
    </div>
  );
}

import { Eyebrow, Halo } from "@/components/Glass/Glass";
import styles from "./CaseConclusion.module.css";

export function CaseConclusion() {
  return (
    <div data-reveal className={styles.conclusion}>
      <Halo left="10%" top="-60px" width="80%" height="420px" strength={0.32} />
      <Eyebrow as="h2">What we concluded</Eyebrow>
      <p className={styles.quote}>
        &ldquo;These weren&rsquo;t isolated UX issues. Together, they pointed to a bigger problem: we
        needed to{" "}
        <span className={styles.accent}>rethink the application journey as a system.</span>&rdquo;
      </p>
    </div>
  );
}

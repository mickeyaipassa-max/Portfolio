import { Contact } from "@/components/Contact/Contact";
import { Eyebrow, Halo } from "@/components/Glass/Glass";
import styles from "./ExpertisesCta.module.css";

// Last section of the Expertises page: a centred call to action with the
// shared Contact component underneath. The phone number is written the way
// the Expertises design shows it.
export function ExpertisesCta() {
  return (
    <section className="grid-container section">
      <Halo left="10%" top="-60px" width="80%" height="420px" strength={0.34} />
      <div data-reveal className={styles.copy}>
        <Eyebrow>Let&rsquo;s work together</Eyebrow>
        <h2 className={styles.title}>
          Looking for a product designer who turns ideas into{" "}
          <span className={styles.accent}>impact?</span>
        </h2>
        <p className={`body-text ${styles.text}`}>
          I&apos;m open to new opportunities, from full-time roles to freelance projects. Let&apos;s
          connect and explore how I can help your team.
        </p>
      </div>
      <Contact phoneText="+31(0) 61 56 85 638" />
    </section>
  );
}

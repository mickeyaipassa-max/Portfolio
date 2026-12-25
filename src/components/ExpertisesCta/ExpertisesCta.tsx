import { Contact } from "@/components/Contact/Contact";
import { LOOKING_FOR } from "@/components/Contact/lookingFor";
import { Eyebrow, Halo } from "@/components/Glass/Glass";
import type { Lang } from "@/lib/i18n";
import styles from "./ExpertisesCta.module.css";

// Last section of the Expertises page: a centred call to action with the
// shared Contact component underneath. The phone number is written the way
// the Expertises design shows it.
export function ExpertisesCta({ lang }: { lang: Lang }) {
  const text = LOOKING_FOR[lang];
  return (
    <section className="grid-container section">
      <Halo left="10%" top="-60px" width="80%" height="420px" strength={0.34} />
      <div data-reveal className={styles.copy}>
        <Eyebrow>{text.eyebrow}</Eyebrow>
        <h2 className={styles.title}>
          {text.title}{" "}
          <span className={styles.accent}>{text.accent}</span>
        </h2>
        <p className={`body-text ${styles.text}`}>{text.body}</p>
      </div>
      <Contact lang={lang} phoneText="+31(0) 61 56 85 638" />
    </section>
  );
}

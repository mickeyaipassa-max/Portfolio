import { Button } from "@/components/Button/Button";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import styles from "./HeroAboutMe.module.css";

export function HeroAboutMe() {
  return (
    <div className={styles.hero}>
      <div className={styles.stage}>
        <Halo left="45%" top="0%" width="60%" height="110%" strength={0.4} />
        <Halo left="-12%" top="-40px" width="60%" height="80%" strength={0.2} tone="blue" />
        <SeatedPortrait className={styles.person} />
        <div className={styles.content}>
          <Headline lines={["Hi, I’m", <Accent key="name">Mickey</Accent>]} className={styles.word} />
          <p className={styles.bio}>
            Senior Product Designer turning complex challenges into intuitive digital experiences
            through collaboration, experimentation and a healthy dose of curiosity.
          </p>
          <div className={styles.buttons}>
            <Button type="primary" size="l" href="/latest-work">
              View my latest work
            </Button>
            <Button type="secondary" size="l" href="/contact">
              Contact me
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

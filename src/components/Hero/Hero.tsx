import { Glass, Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import { Tag } from "@/components/Tag/Tag";
import styles from "./Hero.module.css";

const SKILLS = ["Ux & Ui design", "Product design", "AI-Driven"];

export function Hero() {
  return (
    <header className={`grid-container ${styles.hero}`}>
      <div className={styles.stage}>
        <Halo left="40%" top="8%" width="56%" height="103%" strength={0.42} />
        <Halo left="-10%" top="-9%" width="50%" height="82%" strength={0.2} tone="blue" />
        <Headline lines={["Mickey", <Accent key="name">Aipassa</Accent>]} className={styles.name} />
        <div className={styles.cardPlace}>
          <Glass layers={2} glow translucent className={styles.card}>
            <p className={styles.tagline}>
              &ldquo;I design digital products from complex journeys to validated experiences.&rdquo;
            </p>
            <ul className={styles.skills}>
              {SKILLS.map((skill) => (
                <li key={skill}>
                  <Tag type="secondary" size="m">
                    {skill}
                  </Tag>
                </li>
              ))}
            </ul>
          </Glass>
        </div>
        <SeatedPortrait className={styles.person} />
      </div>
    </header>
  );
}

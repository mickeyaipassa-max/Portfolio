import { Button } from "@/components/Button/Button";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import { pathTo, type Lang } from "@/lib/i18n";
import styles from "./HeroAboutMe.module.css";

const TEXT: Record<Lang, { greeting: string; bio: string; work: string; contact: string }> = {
  en: {
    greeting: "Hi, I’m",
    bio: "Senior Product Designer turning complex challenges into intuitive digital experiences through collaboration, experimentation and a healthy dose of curiosity.",
    work: "View my latest work",
    contact: "Contact me",
  },
  nl: {
    greeting: "Ik ben",
    bio: "Als Senior Product Designer maak ik van complexe vraagstukken intuïtieve digitale ervaringen. Dat doe ik door samen te werken, te experimenteren en altijd nieuwsgierig te blijven.",
    work: "Bekijk mijn werk",
    contact: "Neem contact op",
  },
};

export function HeroAboutMe({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <div className={styles.hero}>
      <div className={styles.stage}>
        <Halo left="45%" top="0%" width="60%" height="110%" strength={0.4} />
        <Halo left="-12%" top="-40px" width="60%" height="80%" strength={0.2} tone="blue" />
        <SeatedPortrait lang={lang} className={styles.person} />
        <div className={styles.content}>
          <Headline lines={[text.greeting, <Accent key="name">Mickey</Accent>]} className={styles.word} />
          <p className={styles.bio}>{text.bio}</p>
          <div className={styles.buttons}>
            <Button type="primary" size="l" href={pathTo("latest-work", lang)}>
              {text.work}
            </Button>
            <Button type="secondary" size="l" href={pathTo("contact", lang)}>
              {text.contact}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

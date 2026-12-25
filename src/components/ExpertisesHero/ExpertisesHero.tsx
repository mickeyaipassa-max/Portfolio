import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Eyebrow, Glass, Halo, Icon } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { PORTRAIT_ALT } from "@/components/SeatedPortrait/SeatedPortrait";
import { pathTo, type Lang } from "@/lib/i18n";
import styles from "./ExpertisesHero.module.css";

type Pair = [string, string];

const TEXT: Record<
  Lang,
  {
    areasTitle: string;
    areas: Pair[];
    eyebrow: string;
    title: string;
    body: string;
    button: string;
    /** [label, Feather icon file in /public/expertises/skills] */
    skills: Pair[];
  }
> = {
  en: {
    areasTitle: "Areas of expertise",
    areas: [
      ["01", "Product strategy & discovery"],
      ["02", "UX design & optimisation"],
      ["03", "UI design & design systems"],
      ["04", "AI-driven design & prototyping"],
    ],
    eyebrow: "Expertise",
    title: "From complex challenges to meaningful digital experiences.",
    body: "I combine product thinking, UX design, and experimentation to turn complex challenges into intuitive digital experiences that deliver value for users and businesses.",
    button: "Let’s work together",
    skills: [
      ["User research", "search"],
      ["Problem definition", "target"],
      ["Business alignment", "briefcase"],
      ["Roadmapping", "map"],
      ["Journey mapping", "navigation"],
      ["Prototyping", "pen-tool"],
      ["Usability testing", "check-circle"],
      ["Conversion optimisation", "trending-up"],
      ["UI design", "layout"],
      ["Design systems", "layers"],
      ["Accessibility", "eye"],
      ["Component design", "box"],
      ["AI prototyping", "cpu"],
      ["Prompt design", "message-square"],
      ["AI-powered experiences", "zap"],
      ["Innovation", "star"],
    ],
  },
  nl: {
    areasTitle: "Mijn expertises",
    areas: [
      ["01", "Productstrategie & discovery"],
      ["02", "UX-design & optimalisatie"],
      ["03", "UI-design & designsystemen"],
      ["04", "Ontwerpen & prototypen met AI"],
    ],
    eyebrow: "Expertise",
    title: "Van complexe vraagstukken naar digitale ervaringen die ertoe doen.",
    body: "Ik combineer productdenken, UX-design en experimenteren. Zo maak ik van complexe vraagstukken intuïtieve digitale ervaringen die waarde hebben voor gebruikers én bedrijven.",
    button: "Laten we samenwerken",
    skills: [
      ["Gebruikersonderzoek", "search"],
      ["Probleemdefinitie", "target"],
      ["Afstemming met de business", "briefcase"],
      ["Roadmapping", "map"],
      ["Klantreizen", "navigation"],
      ["Prototyping", "pen-tool"],
      ["Gebruikerstesten", "check-circle"],
      ["Conversieoptimalisatie", "trending-up"],
      ["UI-design", "layout"],
      ["Designsystemen", "layers"],
      ["Toegankelijkheid", "eye"],
      ["Componentdesign", "box"],
      ["AI-prototyping", "cpu"],
      ["Promptdesign", "message-square"],
      ["AI-ervaringen", "zap"],
      ["Innovatie", "star"],
    ],
  },
};

export function ExpertisesHero({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <div className={`grid-container ${styles.hero}`}>
      <div className={styles.stage}>
        <Halo left="35%" top="0px" width="70%" height="900px" strength={0.34} />
        <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
        <span aria-hidden="true" className={`${styles.portrait} ${styles.light}`} />
        <Headline lines={[<Accent key="title">Expertises</Accent>]} className={styles.word} />
        <div aria-hidden="true" className={styles.shadowBox}>
          <Image
            src="/expertises/portrait-cutout.webp"
            alt=""
            width={1452}
            height={2580}
            sizes="200px"
            className={styles.shadow}
          />
        </div>
        <div className={styles.portrait}>
          <Image
            src="/expertises/portrait-cutout.webp"
            alt={PORTRAIT_ALT[lang]}
            width={1452}
            height={2580}
            sizes="(min-width: 1800px) 840px, (min-width: 1440px) 630px, (min-width: 900px) 556px, (min-width: 600px) 409px, 307px"
            className={styles.portraitImg}
            preload
          />
        </div>

        <div className={styles.cols}>
          <div data-reveal-children className={styles.left}>
            <Glass className={`${styles.card} ${styles.areas}`}>
              <Eyebrow as="h2">{text.areasTitle}</Eyebrow>
              <ul className={styles.areaList}>
                {text.areas.map(([n, name]) => (
                  <li key={n} className={styles.area}>
                    <span className={styles.areaNumber}>{n}</span>
                    {name}
                  </li>
                ))}
              </ul>
            </Glass>

            <Glass className={`${styles.card} ${styles.copy}`}>
              <Eyebrow>{text.eyebrow}</Eyebrow>
              <h2 className={styles.title}>{text.title}</h2>
              <p className="body-text">{text.body}</p>
              <div className={styles.buttons}>
                <Button type="primary" size="s" href={pathTo("contact", lang)}>
                  {text.button}
                </Button>
              </div>
            </Glass>
          </div>

          <Glass reveal className={`${styles.card} ${styles.skills}`}>
            <Eyebrow as="h2">Skills</Eyebrow>
            <ul className={styles.skillList}>
              {text.skills.map(([name, icon]) => (
                <li key={name} className={styles.skill}>
                  <Icon src={`/expertises/skills/${icon}.svg`} size={22} className={styles.skillIcon} />
                  {name}
                </li>
              ))}
            </ul>
          </Glass>
        </div>
      </div>
    </div>
  );
}

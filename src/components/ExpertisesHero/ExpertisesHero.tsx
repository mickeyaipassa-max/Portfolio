import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Eyebrow, Glass, Halo, Icon } from "@/components/Glass/Glass";
import { Relief } from "@/components/Glass/Relief";
import styles from "./ExpertisesHero.module.css";

const AREAS: [string, string][] = [
  ["01", "Product strategy & discovery"],
  ["02", "UX design & optimisation"],
  ["03", "UI design & design systems"],
  ["04", "AI-driven design & prototyping"],
];

// [label, Feather icon file in /public/expertises/skills]
const SKILLS: [string, string][] = [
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
];

const TITLE = "From complex challenges to meaningful digital experiences.";
const BODY =
  "I combine product thinking, UX design, and experimentation to turn complex challenges into intuitive digital experiences that deliver value for users and businesses.";

// The CV file doesn't exist yet.
const WORK_HREF = "/#contact";
const CV_HREF = "#";

export function ExpertisesHero() {
  return (
    <div className={`grid-container ${styles.hero}`}>
      <div className={styles.stage}>
        <Halo left="35%" top="0px" width="70%" height="900px" strength={0.34} />
        <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
        <span aria-hidden="true" className={`${styles.portrait} ${styles.light}`} />
        <h1 className={styles.word}>
          <Relief name="expertises" alt="Expertises" eager />
        </h1>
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
            alt="Portret van Mickey Aipassa"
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
              <Eyebrow as="h2">Areas of expertise</Eyebrow>
              <ul className={styles.areaList}>
                {AREAS.map(([n, name]) => (
                  <li key={n} className={styles.area}>
                    <span className={styles.areaNumber}>{n}</span>
                    {name}
                  </li>
                ))}
              </ul>
            </Glass>

            <Glass className={`${styles.card} ${styles.copy}`}>
              <Eyebrow>Expertise</Eyebrow>
              <h2 className={styles.title}>{TITLE}</h2>
              <p className="body-text">{BODY}</p>
              <div className={styles.buttons}>
                <Button type="primary" size="s" href={WORK_HREF}>
                  Let&rsquo;s work together
                </Button>
                <Button type="secondary" size="s" href={CV_HREF}>
                  Download CV
                </Button>
              </div>
            </Glass>
          </div>

          <Glass reveal className={`${styles.card} ${styles.skills}`}>
            <Eyebrow as="h2">Skills</Eyebrow>
            <ul className={styles.skillList}>
              {SKILLS.map(([name, icon]) => (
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

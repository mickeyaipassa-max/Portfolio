import { Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Relief } from "@/components/Glass/Relief";
import type { Lang } from "@/lib/i18n";
import styles from "./IHeartTo.module.css";

type Item = {
  icon: string;
  title: string;
  description: string;
  skills: string;
};

const ITEMS: Record<Lang, Item[]> = {
  en: [
    {
      icon: "/ilto/icon-share.svg",
      title: "Turn complexity into direction",
      description:
        "I translate user needs, business goals and data into clear opportunities. Through journeys, hypotheses and stakeholder alignment, I help teams focus on what matters.",
      skills:
        "Product strategy · Customer journeys · Data & insights · Hypothesis building · Stakeholder management",
    },
    {
      icon: "/ilto/icon-user.svg",
      title: "Design experiences that work",
      description:
        "I turn insights into intuitive end-to-end experiences. From early flows and concepts to prototypes, testing and continuous optimisation.",
      skills:
        "UX design · User flows · Prototyping · Validation · Optimisation · Figma",
    },
    {
      icon: "/ilto/icon-settings.svg",
      title: "Create scalable experiences",
      description:
        "I craft polished interfaces and build design systems that create consistency, strengthen brands and help teams design and develop faster.",
      skills:
        "UI design · Design systems · Components · Figma · Branding · Visual identity",
    },
    {
      icon: "/ilto/icon-inbox.svg",
      title: "Explore what AI makes possible",
      description:
        "I use AI throughout the design process to explore, prototype and validate faster, while designing new AI-powered experiences around real user needs.",
      skills:
        "AI prototyping · AI workflows · Concepting · Experimentation · AI experiences",
    },
  ],
  nl: [
    {
      icon: "/ilto/icon-share.svg",
      title: "Richting geven aan complexiteit",
      description:
        "Ik vertaal gebruikersbehoeften, bedrijfsdoelen en data naar duidelijke kansen. Met klantreizen, hypotheses en afstemming met stakeholders help ik teams om zich te richten op wat ertoe doet.",
      skills:
        "Productstrategie · Klantreizen · Data & inzichten · Hypotheses · Stakeholdermanagement",
    },
    {
      icon: "/ilto/icon-user.svg",
      title: "Ervaringen ontwerpen die werken",
      description:
        "Ik maak van inzichten een ervaring die van begin tot eind intuïtief is. Ik werk aan de eerste flows en concepten, maak en test prototypes en blijf het ontwerp verbeteren.",
      skills: "UX-design · Userflows · Prototyping · Validatie · Optimalisatie · Figma",
    },
    {
      icon: "/ilto/icon-settings.svg",
      title: "Bouwen aan design dat meegroeit",
      description:
        "Ik ontwerp verzorgde interfaces en bouw designsystemen die zorgen voor consistentie, merken sterker maken en teams sneller laten ontwerpen en ontwikkelen.",
      skills: "UI-design · Designsystemen · Componenten · Figma · Branding · Visuele identiteit",
    },
    {
      icon: "/ilto/icon-inbox.svg",
      title: "Ontdekken wat AI mogelijk maakt",
      description:
        "Ik gebruik AI in het hele ontwerpproces om sneller te verkennen, te prototypen en te valideren. Ook ontwerp ik nieuwe AI-ervaringen die uitgaan van echte gebruikersbehoeften.",
      skills: "AI-prototyping · AI-workflows · Conceptontwikkeling · Experimenteren · AI-ervaringen",
    },
  ],
};

export function IHeartTo({ lang }: { lang: Lang }) {
  return (
    <div className={styles.section}>
      <Halo left="-6%" top="-60px" width="70%" height="600px" strength={0.22} tone="blue" />
      <Glass layers={2} radius={26} tone="dim" className={styles.panel}>
        <div data-reveal className={styles.word}>
          {lang === "nl" ? (
            <Relief name="ik-hou-van" alt="Ik hou van" />
          ) : (
            <Relief name="i-love-to" alt="I love to" />
          )}
        </div>
        <div data-reveal-children className={styles.list}>
          {ITEMS[lang].map((item) => (
            <Glass key={item.title} className={styles.item}>
              <Tile icon={item.icon} className={styles.tile} />
              <p className={styles.title}>{item.title}</p>
              <p className={styles.description}>{item.description}</p>
              <p className={styles.skills}>
                <span className={styles.skillsLabel}>Skills: </span>
                {item.skills}
              </p>
            </Glass>
          ))}
        </div>
      </Glass>
    </div>
  );
}

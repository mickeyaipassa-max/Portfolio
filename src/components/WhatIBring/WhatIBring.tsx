import { Card } from "@/components/Card/Card";
import { Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Lang } from "@/lib/i18n";
import styles from "./WhatIBring.module.css";

type BringCard = {
  tag: string;
  title: string;
  description: string | string[];
  skills: string;
};

const CARDS: Record<Lang, BringCard[]> = {
  en: [
    {
      tag: "Strategy",
      title: "Finding direction in complexity",
      description:
        "I help teams understand complex challenges and turn them into clear opportunities. By combining user needs, business goals, data and stakeholder perspectives, I create focus on what we’re solving and why.",
      skills:
        "Customer journeys · Product thinking · Data & insights · Hypotheses · Stakeholder alignment",
    },
    {
      tag: "Leadership & Collaboration",
      title: "Creating impact beyond design",
      description:
        "I bring people together around design. By managing stakeholders, creating visibility and connecting user needs with business goals, I help teams align, make better decisions and move forward together.",
      skills: "Stakeholder management · Facilitation · Presenting · Alignment · Design advocacy",
    },
    {
      tag: "UI & Systems",
      title: "Crafting experiences that scale",
      description:
        "I care about the details that make an experience feel right. With a background in branding and visual design, I create interfaces that are intuitive, consistent and recognisable, and build systems that help teams maintain that quality at scale.",
      skills: "UI design · Design systems · Components · Figma · Branding · Visual identity",
    },
    {
      tag: "AI driven",
      title: "Explore what AI makes possible",
      description: [
        "I use AI as both a design tool and a new design space. It helps me explore ideas, prototype and learn faster, while also challenging me to rethink how people interact with digital products.",
        "I’m interested in finding where AI creates genuine value, not simply adding it because we can.",
      ],
      skills: "AI prototyping · AI workflows · AI experiences · Concepting · Experimentation",
    },
  ],
  nl: [
    {
      tag: "Strategie",
      title: "Richting vinden in complexiteit",
      description:
        "Ik help teams complexe vraagstukken te begrijpen en er duidelijke kansen van te maken. Door gebruikersbehoeften, bedrijfsdoelen, data en de blik van stakeholders te combineren, breng ik focus in wat we oplossen en waarom.",
      skills: "Klantreizen · Productdenken · Data & inzichten · Hypotheses · Afstemming met stakeholders",
    },
    {
      tag: "Leiderschap & samenwerking",
      title: "Impact die verder gaat dan design",
      description:
        "Ik breng mensen samen rond design. Door stakeholders mee te nemen, werk zichtbaar te maken en gebruikersbehoeften te verbinden met bedrijfsdoelen, help ik teams op één lijn te komen, betere keuzes te maken en samen vooruit te gaan.",
      skills: "Stakeholdermanagement · Faciliteren · Presenteren · Afstemming · Design uitdragen",
    },
    {
      tag: "UI & systemen",
      title: "Ervaringen maken die meegroeien",
      description:
        "Ik let op de details waardoor een ervaring goed voelt. Met een achtergrond in branding en visueel ontwerp maak ik interfaces die intuïtief, consistent en herkenbaar zijn. Daarnaast bouw ik systemen waarmee teams die kwaliteit op grote schaal vasthouden.",
      skills: "UI-design · Designsystemen · Componenten · Figma · Branding · Visuele identiteit",
    },
    {
      tag: "AI-gedreven",
      title: "Ontdekken wat AI mogelijk maakt",
      description: [
        "Ik gebruik AI als ontwerptool én als nieuw ontwerpterrein. Het helpt me om sneller ideeën te verkennen, prototypes te maken en te leren. Ook daagt het me uit om opnieuw na te denken over hoe mensen met digitale producten omgaan.",
        "Ik zoek naar plekken waar AI echt iets toevoegt, niet naar plekken waar het toevallig kan.",
      ],
      skills: "AI-prototyping · AI-workflows · AI-ervaringen · Conceptontwikkeling · Experimenteren",
    },
  ],
};

export function WhatIBring({ lang }: { lang: Lang }) {
  return (
    <div className={styles.section}>
      <Halo left="35%" top="40px" width="65%" height="560px" strength={0.28} />
      <SectionHeading>{lang === "nl" ? "Wat ik meebreng" : "What I bring"}</SectionHeading>
      <div data-reveal-children className={styles.grid}>
        {CARDS[lang].map((card) => (
          <Card key={card.tag} size="l" fill {...card} />
        ))}
      </div>
    </div>
  );
}

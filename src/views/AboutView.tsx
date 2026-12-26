import { ProfileJsonLd } from "@/components/JsonLd/JsonLd";
import { Navigation } from "@/components/Navigation/Navigation";
import { HeroAboutMe } from "@/components/HeroAboutMe/HeroAboutMe";
import { MyStory } from "@/components/MyStory/MyStory";
import { Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { IconCard } from "@/components/IconCard/IconCard";
import { Quote } from "@/components/Quote/Quote";
import { WhatIBring } from "@/components/WhatIBring/WhatIBring";
import { PhotoTextCard } from "@/components/PhotoTextCard/PhotoTextCard";
import { BEYOND_THE_PIXELS } from "@/components/PhotoTextCard/beyondThePixels";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Lang } from "@/lib/i18n";
import styles from "./AboutView.module.css";

type WorkStep = {
  icon: string;
  title: string;
  description: string;
  tag: string;
};

const HOW_I_WORK: Record<Lang, WorkStep[]> = {
  en: [
    {
      icon: "/icon-card/search.svg",
      title: "Start with why",
      description:
        "Before jumping into solutions, I want to understand the problem, context and what success looks like. A clear purpose creates better decisions later on.",
      tag: "Understand",
    },
    {
      icon: "/icon-card/pie-chart.svg",
      title: "Understand behaviour",
      description:
        "What people say and what they do aren’t always the same. I use research, data and observation to understand behaviour, uncover friction and identify opportunities.",
      tag: "Explore & learn",
    },
    {
      icon: "/icon-card/tool.svg",
      title: "Make it tangible",
      description:
        "Ideas become more valuable when people can see, experience and challenge them. I prototype early to create conversations, align teams and turn assumptions into something we can test.",
      tag: "Understand",
    },
    {
      icon: "/icon-card/message-circle.svg",
      title: "Don’t assume",
      description:
        "Design is full of assumptions. I turn them into hypotheses and use feedback, testing and data to learn what works, and what doesn’t.",
      tag: "Validate",
    },
    {
      icon: "/icon-card/users.svg",
      title: "Design together",
      description:
        "The best solutions rarely come from one person. I like bringing design, product, technology and business together, using different perspectives to create stronger outcomes.",
      tag: "Stakeholders",
    },
    {
      icon: "/icon-card/youtube.svg",
      title: "Can this be better?",
      description:
        "Better doesn’t simply mean prettier or easier to use. It means creating the right experience for the people using it while helping the product achieve its purpose.",
      tag: "Keep asking",
    },
  ],
  nl: [
    {
      icon: "/icon-card/search.svg",
      title: "Beginnen met waarom",
      description:
        "Voordat ik aan oplossingen begin, wil ik het probleem en de context begrijpen en weten wanneer een oplossing geslaagd is. Een helder doel zorgt later voor betere keuzes.",
      tag: "Begrijpen",
    },
    {
      icon: "/icon-card/pie-chart.svg",
      title: "Gedrag begrijpen",
      description:
        "Wat mensen zeggen en wat ze doen, is niet altijd hetzelfde. Met onderzoek, data en observaties leer ik gedrag begrijpen, ontdek ik waar het stroef loopt en vind ik kansen.",
      tag: "Verkennen & leren",
    },
    {
      icon: "/icon-card/tool.svg",
      title: "Het tastbaar maken",
      description:
        "Ideeën worden meer waard als mensen ze kunnen zien, ervaren en bevragen. Daarom maak ik al vroeg prototypes: om het gesprek op gang te brengen, teams op één lijn te krijgen en aannames te kunnen testen.",
      tag: "Begrijpen",
    },
    {
      icon: "/icon-card/message-circle.svg",
      title: "Niets aannemen",
      description:
        "Design zit vol aannames. Ik maak er hypotheses van en ontdek met feedback, tests en data wat werkt en wat niet.",
      tag: "Valideren",
    },
    {
      icon: "/icon-card/users.svg",
      title: "Samen ontwerpen",
      description:
        "De beste oplossingen komen zelden van één persoon. Ik breng design, product, techniek en business graag samen, want verschillende perspectieven leiden tot een sterker resultaat.",
      tag: "Stakeholders",
    },
    {
      icon: "/icon-card/youtube.svg",
      title: "Kan dit beter?",
      description:
        "Beter is niet alleen mooier of makkelijker in gebruik. Een beter product geeft gebruikers de juiste ervaring én bereikt zijn doel.",
      tag: "Blijven vragen",
    },
  ],
};

const INTRO: Record<Lang, string> = {
  en: "Good design starts with understanding what we’re trying to achieve, for the people using the product and for the organisation behind it. I don’t believe in following a design process just for the sake of it. Every challenge is different. What matters is asking the right questions, making ideas tangible and learning as quickly as possible.",
  nl: "Goed design begint met begrijpen wat we willen bereiken, voor de mensen die het product gebruiken en voor de organisatie erachter. Ik geloof er niet in om een ontwerpproces te volgen omdat het nu eenmaal zo hoort. Elke uitdaging is anders. Het gaat erom dat je de juiste vragen stelt, ideeën tastbaar maakt en zo snel mogelijk leert.",
};

export function AboutView({ lang }: { lang: Lang }) {
  return (
    <ScrollReveal className={styles.page}>
      <ProfileJsonLd lang={lang} />
      <Navigation lang={lang} page="about" />

      <div className={`grid-container ${styles.hero}`}>
        <HeroAboutMe lang={lang} />
      </div>

      <div className={`grid-container ${styles.story}`}>
        <MyStory lang={lang} />
      </div>

      <section className="grid-container section">
        <Halo left="15%" top="160px" width="75%" height="800px" strength={0.34} />
        <SectionHeading>{lang === "nl" ? "Hoe ik werk" : "How I work"}</SectionHeading>
        <p data-reveal className={styles.intro}>{INTRO[lang]}</p>
        <div data-reveal-children className={styles.cards}>
          {HOW_I_WORK[lang].map((item) => (
            <IconCard key={item.title} size="l" {...item} />
          ))}
        </div>
      </section>

      <div className="grid-container section">
        <Quote lang={lang} />
      </div>

      <div className="grid-container section">
        <WhatIBring lang={lang} />
      </div>

      <div className={`grid-container section ${styles.pixels}`}>
        <PhotoTextCard {...BEYOND_THE_PIXELS[lang]} />
      </div>

      <Footer lang={lang} page="about" />
    </ScrollReveal>
  );
}

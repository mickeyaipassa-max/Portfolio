import { Navigation } from "@/components/Navigation/Navigation";
import { Hero } from "@/components/Hero/Hero";
import { IHeartTo } from "@/components/IHeartTo/IHeartTo";
import { AboutIntro } from "@/components/AboutIntro/AboutIntro";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { CardGrid, type Service } from "@/components/CardGrid/CardGrid";
import { Halo } from "@/components/Glass/Glass";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { ProductCardGroup } from "@/components/ProductCardGroup/ProductCardGroup";
import { homeProjects } from "@/components/ProductCardGroup/projects";
import { SiteJsonLd } from "@/components/JsonLd/JsonLd";
import { LogoCarousel } from "@/components/LogoCarousel/LogoCarousel";
import type { Lang } from "@/lib/i18n";
import styles from "./HomeView.module.css";

const HOW_I_WORK: Record<Lang, [Service, Service, Service, Service]> = {
  en: [
    {
      tag: "Understand",
      title: "Start with the right problem",
      description:
        "I combine user needs, business goals and data to understand the bigger picture and identify where design can make the most impact.",
    },
    {
      tag: "Explore",
      title: "Turn insights into possibilities",
      description:
        "I translate insights into journeys, concepts and prototypes. I explore quickly, challenge assumptions and use AI where it helps accelerate the process.",
    },
    {
      tag: "Validate",
      title: "Learn before scaling",
      description:
        "I turn assumptions into hypotheses and validate ideas through user feedback, data and experimentation iterating based on what we learn.",
    },
    {
      tag: "Align & Deliver",
      title: "Bring people along",
      description:
        "I collaborate closely with product, tech and stakeholders to create alignment, make decisions and turn ideas into polished, scalable experiences.",
    },
  ],
  nl: [
    {
      tag: "Begrijpen",
      title: "Beginnen bij het juiste probleem",
      description:
        "Ik combineer gebruikersbehoeften, bedrijfsdoelen en data om het grotere geheel te begrijpen en te zien waar design het meeste kan betekenen.",
    },
    {
      tag: "Verkennen",
      title: "Van inzichten naar mogelijkheden",
      description:
        "Ik vertaal inzichten naar klantreizen, concepten en prototypes. Ik verken snel, stel aannames ter discussie en gebruik AI waar dat het proces versnelt.",
    },
    {
      tag: "Valideren",
      title: "Eerst leren, dan opschalen",
      description:
        "Ik maak van aannames hypotheses en toets ideeën met feedback van gebruikers, data en experimenten. Wat we leren, verwerk ik in de volgende versie.",
    },
    {
      tag: "Afstemmen & opleveren",
      title: "Mensen meenemen",
      description:
        "Ik werk nauw samen met productteams, developers en stakeholders. Zo komen we op één lijn, maken we keuzes en werken we ideeën uit tot verzorgde, schaalbare ervaringen.",
    },
  ],
};

export function HomeView({ lang }: { lang: Lang }) {
  return (
    <ScrollReveal className={styles.page}>
      <SiteJsonLd />
      <Navigation lang={lang} page="home" />
      <Hero lang={lang} />

      <div className={`grid-container ${styles.first}`}>
        <IHeartTo lang={lang} />
      </div>

      <section className="grid-container section">
        <Halo left="18%" top="100px" width="70%" height="800px" strength={0.35} />
        <SectionHeading>{lang === "nl" ? "Recent werk..." : "Latest work..."}</SectionHeading>
        <div className={styles.cards}>
          <ProductCardGroup lang={lang} projects={homeProjects(lang)} deep />
        </div>
      </section>

      <section className="grid-container section">
        <Halo left="40%" top="40px" width="60%" height="540px" strength={0.26} />
        <SectionHeading>{lang === "nl" ? "Hoe ik werk" : "How I work"}</SectionHeading>
        <div className={styles.cards}>
          <CardGrid services={HOW_I_WORK[lang]} />
        </div>
      </section>

      <div className="grid-container section">
        <LogoCarousel lang={lang} />
      </div>

      <div className={`grid-container section ${styles.intro}`}>
        <AboutIntro lang={lang} />
      </div>

      <div className="grid-container section">
        <Contact lang={lang} />
      </div>

      <Footer lang={lang} page="home" />
    </ScrollReveal>
  );
}

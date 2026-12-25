import type { Metadata } from "next";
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
import { HOME_PROJECTS } from "@/components/ProductCardGroup/projects";
import { SiteJsonLd } from "@/components/JsonLd/JsonLd";
import { LogoCarousel } from "@/components/LogoCarousel/LogoCarousel";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Mickey Aipassa — Product Designer for UX, UI and AI",
  description:
    "Portfolio of product designer Mickey Aipassa: UX, UI and AI-powered design for a.s.r. Nederland, Lotus Cars and RocketSourcers, from journey to validated result.",
  path: "/",
});

const HOW_I_WORK: [Service, Service, Service, Service] = [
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
];

const HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function Home() {
  return (
    <ScrollReveal className={styles.page}>
      <SiteJsonLd />
      <Navigation hrefs={HREFS} />
      <Hero />

      <div className={`grid-container ${styles.first}`}>
        <IHeartTo />
      </div>

      <section className="grid-container section">
        <Halo left="18%" top="100px" width="70%" height="800px" strength={0.35} />
        <SectionHeading>Latest work...</SectionHeading>
        <div className={styles.cards}>
          <ProductCardGroup projects={HOME_PROJECTS} deep />
        </div>
      </section>

      <section className="grid-container section">
        <Halo left="40%" top="40px" width="60%" height="540px" strength={0.26} />
        <SectionHeading>How I work</SectionHeading>
        <div className={styles.cards}>
          <CardGrid services={HOW_I_WORK} />
        </div>
      </section>

      <div className="grid-container section">
        <LogoCarousel />
      </div>

      <div className={`grid-container section ${styles.intro}`}>
        <AboutIntro />
      </div>

      <div className="grid-container section">
        <Contact />
      </div>

      <Footer hrefs={HREFS} />
    </ScrollReveal>
  );
}

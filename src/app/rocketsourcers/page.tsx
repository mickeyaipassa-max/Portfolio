import type { Metadata } from "next";
import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import {
  RocketHero,
  RocketFacts,
  RocketChallenge,
  RocketRoute,
  RocketPage,
  RocketStyle,
  RocketForms,
  RocketSearch,
  RocketSlides,
  RocketChanges,
  RocketAudience,
  RocketMeasure,
  RocketStatus,
  RocketClosing,
} from "@/components/RocketCase/RocketSections";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import styles from "./rocketsourcers.module.css";

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  preload: false,
  subsets: ["latin"],
  weight: ["400", "700"],
});

const PAGE = {
  title: "Public sector campaign — RocketSourcers",
  description:
    "A full campaign for RocketSourcers: a landing page with two forms, SEO and GEO, and a LinkedIn ad for recruiters in the Dutch public sector.",
  path: "/rocketsourcers",
};

export const metadata: Metadata = pageMetadata(PAGE);

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function RocketSourcers() {
  return (
    <ScrollReveal className={`${styles.page} ${mono.variable}`}>
      <CaseJsonLd {...PAGE} />
      <Navigation hrefs={NAV_HREFS} />

      <div className={`grid-container ${styles.hero}`}>
        <RocketHero />
      </div>

      <div className={`grid-container ${styles.facts}`}>
        <RocketFacts />
      </div>

      <div className="grid-container section">
        <RocketChallenge />
      </div>

      <div className="grid-container section">
        <RocketRoute />
      </div>

      <div className="grid-container section">
        <RocketPage />
      </div>

      <div className="grid-container section">
        <RocketStyle />
      </div>

      <div className="grid-container section">
        <RocketForms />
      </div>

      <div className="grid-container section">
        <RocketSearch />
      </div>

      <div className="grid-container section">
        <RocketSlides />
      </div>

      <div className="grid-container section">
        <RocketChanges />
      </div>

      <div className="grid-container section">
        <RocketAudience />
      </div>

      <div className="grid-container section">
        <RocketMeasure />
      </div>

      <div className="grid-container section">
        <RocketStatus />
      </div>

      <div className="grid-container section">
        <RocketClosing />
      </div>

      <Footer hrefs={NAV_HREFS} />
    </ScrollReveal>
  );
}

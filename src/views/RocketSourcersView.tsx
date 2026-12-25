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
import type { PageInfo } from "@/lib/seo";
import styles from "./RocketSourcersView.module.css";

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  preload: false,
  subsets: ["latin"],
  weight: ["400", "700"],
});

export function RocketSourcersView(page: PageInfo) {
  return (
    <ScrollReveal className={`${styles.page} ${mono.variable}`}>
      <CaseJsonLd {...page} />
      <Navigation lang={page.lang} page={page.page} />

      <div className={`grid-container ${styles.hero}`}>
        <RocketHero lang={page.lang} />
      </div>

      <div className={`grid-container ${styles.facts}`}>
        <RocketFacts lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketChallenge lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketRoute lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketPage lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketStyle lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketForms lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketSearch lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketSlides lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketChanges lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketAudience lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketMeasure lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketStatus lang={page.lang} />
      </div>

      <div className="grid-container section">
        <RocketClosing lang={page.lang} />
      </div>

      <Footer lang={page.lang} page={page.page} />
    </ScrollReveal>
  );
}

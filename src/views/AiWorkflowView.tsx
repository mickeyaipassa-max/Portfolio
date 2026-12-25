import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import {
  AiHero,
  AiFacts,
  AiProblem,
  AiLoop,
  AiSteps,
  AiExample,
  AiControl,
  AiGoal,
  AiClosing,
} from "@/components/AiWorkflow/AiSections";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { PageInfo } from "@/lib/seo";
import styles from "./AiWorkflowView.module.css";

// Monospace for the review package — only loaded on this page.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  preload: false,
  subsets: ["latin"],
  weight: ["400", "700"],
});

export function AiWorkflowView(page: PageInfo) {
  return (
    <div className={`${styles.page} ${mono.variable}`}>
      <CaseJsonLd {...page} />
      <ScrollReveal>
        <Navigation lang={page.lang} page={page.page} />

        <div className={`grid-container ${styles.hero}`}>
          <AiHero lang={page.lang} />
        </div>

        <div className={`grid-container ${styles.facts}`}>
          <AiFacts lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiProblem lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiLoop lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiSteps lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiExample lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiControl lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiGoal lang={page.lang} />
        </div>

        <div className="grid-container section">
          <AiClosing lang={page.lang} />
        </div>

        <Footer lang={page.lang} page={page.page} />
      </ScrollReveal>
    </div>
  );
}

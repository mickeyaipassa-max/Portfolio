import type { Metadata } from "next";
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
import { pageMetadata } from "@/lib/seo";
import styles from "./ai-workflow.module.css";

// Monospace for the review package — only loaded on this page.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  preload: false,
  subsets: ["latin"],
  weight: ["400", "700"],
});

const PAGE = {
  title: "AI-powered UX workflow — a.s.r. Nederland",
  description:
    "How I designed an AI-powered way of working at a.s.r. Nederland with one source, the code: Claude does the work, a person decides, and development stays in control.",
  path: "/ai-workflow",
};

export const metadata: Metadata = pageMetadata(PAGE);

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function AiWorkflow() {
  return (
    <div className={`${styles.page} ${mono.variable}`}>
      <CaseJsonLd {...PAGE} />
      <ScrollReveal>
        <Navigation hrefs={NAV_HREFS} />

        <div className={`grid-container ${styles.hero}`}>
          <AiHero />
        </div>

        <div className={`grid-container ${styles.facts}`}>
          <AiFacts />
        </div>

        <div className="grid-container section">
          <AiProblem />
        </div>

        <div className="grid-container section">
          <AiLoop />
        </div>

        <div className="grid-container section">
          <AiSteps />
        </div>

        <div className="grid-container section">
          <AiExample />
        </div>

        <div className="grid-container section">
          <AiControl />
        </div>

        <div className="grid-container section">
          <AiGoal />
        </div>

        <div className="grid-container section">
          <AiClosing />
        </div>

        <Footer hrefs={NAV_HREFS} />
      </ScrollReveal>
    </div>
  );
}

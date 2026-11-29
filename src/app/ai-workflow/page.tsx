import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import {
  AiHero,
  AiMeta,
  AiChallenge,
  AiProcess,
  AiFriction,
  AiQuote,
  AiLoop,
  AiTried,
  AiRules,
  AiOutcomes,
  AiResults,
} from "@/components/AiWorkflow/AiSections";
import { HowItWorks } from "@/components/AiWorkflow/HowItWorks";
import { pageMetadata } from "@/lib/seo";
import styles from "./ai-workflow.module.css";

// Monospace for the terminal, code and token labels — only loaded on this page.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = pageMetadata({
  title: "AI-powered UX workflow — a.s.r. Nederland",
  description:
    "How I introduced AI into the UX process at a.s.r. Nederland: UX builds with Claude Code on a local copy of the Design System, frontend keeps control, and simple changes go live within a week instead of months.",
  path: "/ai-workflow",
});

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function AiWorkflow() {
  return (
    <div className={`${styles.page} ${mono.variable}`}>
      <Navigation hrefs={NAV_HREFS} />

      <div className={`grid-container ${styles.hero}`}>
        <AiHero />
      </div>

      <div className={`grid-container ${styles.meta}`}>
        <AiMeta />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiChallenge />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiProcess />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiFriction />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiQuote />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiLoop />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <HowItWorks />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiTried />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiRules />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiOutcomes />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <AiResults />
      </div>

      <div className={`grid-container ${styles.section}`}>
        <Footer hrefs={NAV_HREFS} />
      </div>
    </div>
  );
}

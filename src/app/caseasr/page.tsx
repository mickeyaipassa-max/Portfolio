import type { Metadata } from "next";
import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import { CaseHero } from "@/components/CaseHero/CaseHero";
import { CaseFacts } from "@/components/CaseFacts/CaseFacts";
import { CaseChallenge } from "@/components/CaseChallenge/CaseChallenge";
import { PhotoTextCard } from "@/components/PhotoTextCard/PhotoTextCard";
import { CaseFindings } from "@/components/CaseFindings/CaseFindings";
import { CaseConclusion } from "@/components/CaseConclusion/CaseConclusion";
import { CasePrinciples } from "@/components/CasePrinciples/CasePrinciples";
import { CaseBehaviour } from "@/components/CaseBehaviour/CaseBehaviour";
import { CaseCarousel } from "@/components/CaseCarousel/CaseCarousel";
import { CaseResults } from "@/components/CaseResults/CaseResults";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import styles from "./caseasr.module.css";

const PAGE = {
  title: "Insurance Purchase Flow — a.s.r. Nederland",
  description:
    "How I redesigned a.s.r. Nederland's application flow into a scalable, reusable insurance purchase flow, lifting funnel conversion from 6.4% to 9.7% and sales by 50%.",
  path: "/caseasr",
};

export const metadata: Metadata = pageMetadata(PAGE);

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function CaseAsr() {
  return (
    <div className={styles.page}>
      <CaseJsonLd {...PAGE} />
      <ScrollReveal>
        <Navigation hrefs={NAV_HREFS} />

        <div className={`grid-container ${styles.hero}`}>
          <CaseHero />
        </div>

        <div className={`grid-container ${styles.facts}`}>
          <CaseFacts />
        </div>

        <div className="grid-container section">
          <CaseChallenge />
        </div>

        <div className="grid-container section">
          <PhotoTextCard
            backPhoto={{
              src: "/case-asr/journey-back.webp",
              alt: "A screen from the existing application flow",
              crop: { width: "100%", height: "239.36%", left: "0", top: "-0.05%" },
            }}
            frontPhoto={{
              src: "/case-asr/journey-front.webp",
              alt: "A second screen from the existing application flow",
              crop: { width: "100%", height: "195.42%", left: "0", top: "0.05%" },
            }}
            heading="Understanding the"
            headingSecondLine="existing journey"
            paragraphs={[
              "Rather than starting with screens, I started by looking at the existing application journey as a whole. I mapped the flow from start to finish and combined this with available data, existing UX knowledge and the different requirements surrounding the application process.",
              "This helped me identify where customers experienced friction, where similar problems were solved in different ways, and where product-specific solutions had created unnecessary complexity.",
            ]}
            screens
          />
        </div>

        <div className={`grid-container section ${styles.findings}`}>
          <CaseFindings />
        </div>

        <div className={`grid-container section ${styles.conclusion}`}>
          <CaseConclusion />
        </div>

        <div className="grid-container section">
          <CasePrinciples />
        </div>

        <div className="grid-container section">
          <CaseBehaviour />
        </div>

        <div className="section">
          <CaseCarousel />
        </div>

        <div className="grid-container section">
          <CaseResults />
        </div>

        <Footer hrefs={NAV_HREFS} />
      </ScrollReveal>
    </div>
  );
}

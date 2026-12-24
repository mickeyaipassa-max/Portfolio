import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import {
  LotusHero,
  LotusFacts,
  LotusPreview,
  LotusScreens,
  LotusDevices,
  LotusStyle,
  LotusMobile,
  LotusRecommendation,
  LotusClosing,
} from "@/components/LotusCase/LotusSections";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import styles from "./lotuscars.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Digital campaign — Lotus Cars",
  description:
    "The event website for the European kick-off of the Lotus Limitless Tour in Monaco: from the invitation and RSVP to the hotel, the route and the countdown.",
  path: "/lotuscars",
});

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function LotusCars() {
  return (
    <ScrollReveal className={styles.page}>
      <Navigation hrefs={NAV_HREFS} />

      <div className={`grid-container ${styles.hero}`}>
        <LotusHero />
      </div>

      <div className={`grid-container ${styles.facts}`}>
        <LotusFacts />
      </div>

      <div className="grid-container section">
        <LotusPreview />
      </div>

      <div className="grid-container section">
        <LotusScreens />
      </div>

      <div className="grid-container section">
        <LotusDevices />
      </div>

      <div className="grid-container section">
        <LotusStyle />
      </div>

      <div className="grid-container section">
        <LotusMobile />
      </div>

      <div className="grid-container section">
        <LotusRecommendation />
      </div>

      <div className="grid-container section">
        <LotusClosing />
      </div>

      <Footer hrefs={NAV_HREFS} />
    </ScrollReveal>
  );
}

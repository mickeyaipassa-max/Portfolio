import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { ExpertisesHero } from "@/components/ExpertisesHero/ExpertisesHero";
import { ExpertisesWork } from "@/components/ExpertisesWork/ExpertisesWork";
import { ExpertisesCta } from "@/components/ExpertisesCta/ExpertisesCta";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "UX, UI and AI design expertise — Mickey Aipassa",
  description:
    "Product strategy, UX and UI design, design systems and AI-driven prototyping: how Mickey Aipassa turns complex challenges into intuitive digital experiences.",
  path: "/expertises",
});

export default function Expertises() {
  return (
    <ScrollReveal>
      <Navigation
        hrefs={{
          "latest-work": "/latest-work",
          "about-me": "/about",
          expertises: "/expertises",
          contact: "/contact",
        }}
        activeItem="expertises"
      />
      <ExpertisesHero />
      <ExpertisesWork />
      <ExpertisesCta />
      <Footer
        hrefs={{
          "latest-work": "/latest-work",
          "about-me": "/about",
          expertises: "/expertises",
          contact: "/contact",
        }}
      />
    </ScrollReveal>
  );
}

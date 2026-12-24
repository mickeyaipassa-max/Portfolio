import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { LatestWorkHero } from "@/components/LatestWorkHero/LatestWorkHero";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Latest work — Mickey Aipassa",
  description:
    "Selected work by Mickey Aipassa: a generic purchase flow for a.s.r. Nederland, a public sector campaign for RocketSourcers and a digital campaign for Lotus Cars.",
  path: "/latest-work",
});

const HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function LatestWork() {
  return (
    <ScrollReveal>
      <Navigation hrefs={HREFS} activeItem="latest-work" />
      <LatestWorkHero />
      <Footer hrefs={HREFS} />
    </ScrollReveal>
  );
}

import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { LatestWorkHero } from "@/components/LatestWorkHero/LatestWorkHero";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "UX and product design cases — Mickey Aipassa",
  description:
    "Six design cases by Mickey Aipassa: a purchase flow, AI chat, sign-up form and AI workflow for a.s.r. Nederland, and campaigns for RocketSourcers and Lotus Cars.",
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

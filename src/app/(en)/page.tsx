import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = pageMetadata({
  page: "home",
  lang: "en",
  title: "Mickey Aipassa — Product Designer for UX, UI and AI",
  description:
    "Portfolio of product designer Mickey Aipassa: UX, UI and AI-powered design for a.s.r. Nederland, Lotus Cars and RocketSourcers, from journey to validated result.",
});

export default function HomePage() {
  return <HomeView lang="en" />;
}

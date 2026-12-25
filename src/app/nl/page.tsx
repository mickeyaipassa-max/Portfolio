import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata: Metadata = pageMetadata({
  page: "home",
  lang: "nl",
  title: "Mickey Aipassa — Product Designer voor UX, UI en AI",
  description:
    "Portfolio van product designer Mickey Aipassa: UX, UI en design met AI voor a.s.r. Nederland, Lotus Cars en RocketSourcers, van klantreis tot bewezen resultaat.",
});

export default function HomePage() {
  return <HomeView lang="nl" />;
}

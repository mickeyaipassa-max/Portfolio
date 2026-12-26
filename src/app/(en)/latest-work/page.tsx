import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LatestWorkView } from "@/views/LatestWorkView";

export const metadata: Metadata = pageMetadata({
  page: "latest-work",
  lang: "en",
  title: "UX and product design cases — Mickey Aipassa",
  description:
    "Eight design cases by Mickey Aipassa, including a purchase flow, AI chat and AI workflow for a.s.r. Nederland, and work for Fotoreisshop, RocketSourcers and Lotus Cars.",
});

export default function LatestWorkPage() {
  return <LatestWorkView lang="en" />;
}

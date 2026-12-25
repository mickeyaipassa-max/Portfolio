import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LatestWorkView } from "@/views/LatestWorkView";

export const metadata: Metadata = pageMetadata({
  page: "latest-work",
  lang: "en",
  title: "UX and product design cases — Mickey Aipassa",
  description:
    "Six design cases by Mickey Aipassa: a purchase flow, AI chat, sign-up form and AI workflow for a.s.r. Nederland, and campaigns for RocketSourcers and Lotus Cars.",
});

export default function LatestWorkPage() {
  return <LatestWorkView lang="en" />;
}

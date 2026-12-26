import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LatestWorkView } from "@/views/LatestWorkView";

export const metadata: Metadata = pageMetadata({
  page: "latest-work",
  lang: "nl",
  title: "Cases over UX en product design — Mickey Aipassa",
  description:
    "Acht designcases van Mickey Aipassa, waaronder een aankoopflow, AI-chat en AI-workflow voor a.s.r. Nederland en werk voor Fotoreisshop, RocketSourcers en Lotus Cars.",
});

export default function LatestWorkPage() {
  return <LatestWorkView lang="nl" />;
}

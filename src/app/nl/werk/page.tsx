import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LatestWorkView } from "@/views/LatestWorkView";

export const metadata: Metadata = pageMetadata({
  page: "latest-work",
  lang: "nl",
  title: "Cases over UX en product design — Mickey Aipassa",
  description:
    "Zes designcases van Mickey Aipassa: een aankoopflow, AI-chat, aanmeldformulier en AI-workflow voor a.s.r. Nederland, en campagnes voor RocketSourcers en Lotus Cars.",
});

export default function LatestWorkPage() {
  return <LatestWorkView lang="nl" />;
}

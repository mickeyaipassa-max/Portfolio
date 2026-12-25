import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ExpertisesView } from "@/views/ExpertisesView";

export const metadata: Metadata = pageMetadata({
  page: "expertises",
  lang: "en",
  title: "UX, UI and AI design expertise — Mickey Aipassa",
  description:
    "Product strategy, UX and UI design, design systems and AI-driven prototyping: how Mickey Aipassa turns complex challenges into intuitive digital experiences.",
});

export default function ExpertisesPage() {
  return <ExpertisesView lang="en" />;
}

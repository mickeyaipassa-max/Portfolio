import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ExpertisesView } from "@/views/ExpertisesView";

export const metadata: Metadata = pageMetadata({
  page: "expertises",
  lang: "nl",
  title: "UX-, UI- en AI-design: expertises — Mickey Aipassa",
  description:
    "Productstrategie, UX- en UI-design, designsystemen en prototypen met AI: zo maakt Mickey Aipassa van complexe vraagstukken intuïtieve digitale ervaringen.",
});

export default function ExpertisesPage() {
  return <ExpertisesView lang="nl" />;
}

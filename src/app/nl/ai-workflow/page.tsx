import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { AiWorkflowView } from "@/views/AiWorkflowView";

const PAGE: PageInfo = {
  title: "UX-workflow met AI — a.s.r. Nederland",
  description:
    "Hoe ik bij a.s.r. Nederland een manier van werken met AI ontwierp, met de code als enige bron: Claude doet het werk, een mens beslist en development houdt de regie.",
  page: "ai-workflow",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function AiWorkflow() {
  return <AiWorkflowView {...PAGE} />;
}

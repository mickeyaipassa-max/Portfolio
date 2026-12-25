import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { AiWorkflowView } from "@/views/AiWorkflowView";

const PAGE: PageInfo = {
  title: "AI-powered UX workflow — a.s.r. Nederland",
  description:
    "How I designed an AI-powered way of working at a.s.r. Nederland with one source, the code: Claude does the work, a person decides, and development stays in control.",
  page: "ai-workflow",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function AiWorkflow() {
  return <AiWorkflowView {...PAGE} />;
}

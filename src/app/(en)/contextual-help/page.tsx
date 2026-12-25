import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { ContextualHelpView } from "@/views/ContextualHelpView";

const PAGE: PageInfo = {
  title: "AI chat as contextual help — a.s.r. Nederland",
  description:
    "How an AI chat offers more information in the car insurance funnel of a.s.r. Nederland, right next to the question, without filling the funnel with content.",
  page: "contextual-help",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ContextualHelp() {
  return <ContextualHelpView {...PAGE} />;
}

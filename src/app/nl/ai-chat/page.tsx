import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { ContextualHelpView } from "@/views/ContextualHelpView";

const PAGE: PageInfo = {
  title: "AI-chat als hulp op het juiste moment — a.s.r. Nederland",
  description:
    "Hoe een AI-chat meer informatie geeft in de autoverzekeringsfunnel van a.s.r. Nederland, direct naast de vraag en zonder de funnel vol te zetten.",
  page: "contextual-help",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ContextualHelp() {
  return <ContextualHelpView {...PAGE} />;
}

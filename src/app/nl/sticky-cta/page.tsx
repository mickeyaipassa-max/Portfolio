import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { StickyCtaView } from "@/views/StickyCtaView";

const PAGE: PageInfo = {
  title: "Sticky call-to-action voor de autoverzekering — a.s.r. Nederland",
  description:
    "Hoe bezoekers van de autoverzekeringspagina van a.s.r. Nederland altijd hun premie kunnen berekenen, met een balk die er alleen is als hij nodig is.",
  page: "sticky-cta",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function StickyCta() {
  return <StickyCtaView {...PAGE} />;
}

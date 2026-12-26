import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { StickyCtaView } from "@/views/StickyCtaView";

const PAGE: PageInfo = {
  title: "Sticky call to action for car insurance — a.s.r. Nederland",
  description:
    "How a sticky bar with a number plate field lets visitors of the a.s.r. Nederland car insurance page start at any moment, and only shows up when it’s needed.",
  page: "sticky-cta",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function StickyCta() {
  return <StickyCtaView {...PAGE} />;
}

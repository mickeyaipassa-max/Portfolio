import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { RocketSourcersView } from "@/views/RocketSourcersView";

const PAGE: PageInfo = {
  title: "Public sector campaign — RocketSourcers",
  description:
    "A full campaign for RocketSourcers: a landing page with two forms, SEO and GEO, and a LinkedIn ad for recruiters in the Dutch public sector.",
  page: "rocketsourcers",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function RocketSourcers() {
  return <RocketSourcersView {...PAGE} />;
}

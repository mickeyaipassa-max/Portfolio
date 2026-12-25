import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { RocketSourcersView } from "@/views/RocketSourcersView";

const PAGE: PageInfo = {
  title: "Campagne voor de publieke sector — RocketSourcers",
  description:
    "Een complete campagne voor RocketSourcers: een landingspagina met twee formulieren, SEO en GEO, en een LinkedIn-advertentie voor recruiters bij de overheid.",
  page: "rocketsourcers",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function RocketSourcers() {
  return <RocketSourcersView {...PAGE} />;
}

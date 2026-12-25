import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { ActingForOthersView } from "@/views/ActingForOthersView";

const PAGE: PageInfo = {
  title: "Aanmeldflow voor bewindvoerders — a.s.r. Nederland",
  description:
    "Een formulier in vier stappen waarmee bewindvoerders aan a.s.r. Nederland laten weten dat ze de financiën regelen van een klant die dat niet zelf kan.",
  page: "acting-for-others",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ActingForOthers() {
  return <ActingForOthersView {...PAGE} />;
}

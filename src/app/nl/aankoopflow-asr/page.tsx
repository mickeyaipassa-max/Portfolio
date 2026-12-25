import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { CaseAsrView } from "@/views/CaseAsrView";

const PAGE: PageInfo = {
  title: "Aankoopflow voor verzekeringen — a.s.r. Nederland",
  description:
    "Hoe ik de aanvraagflow van a.s.r. Nederland opnieuw ontwierp tot één herbruikbare aankoopflow: de funnelconversie steeg van 6,4% naar 9,7% en de verkoop met 50%.",
  page: "caseasr",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function CaseAsr() {
  return <CaseAsrView {...PAGE} />;
}

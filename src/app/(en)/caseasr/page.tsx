import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { CaseAsrView } from "@/views/CaseAsrView";

const PAGE: PageInfo = {
  title: "Insurance Purchase Flow — a.s.r. Nederland",
  description:
    "How I redesigned a.s.r. Nederland's application flow into a scalable, reusable insurance purchase flow, lifting funnel conversion from 6.4% to 9.7% and sales by 50%.",
  page: "caseasr",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function CaseAsr() {
  return <CaseAsrView {...PAGE} />;
}

import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { LotusCarsView } from "@/views/LotusCarsView";

const PAGE: PageInfo = {
  title: "Digital campaign — Lotus Cars",
  description:
    "The event website for the European kick-off of the Lotus Limitless Tour in Monaco: from the invitation and RSVP to the hotel, the route and the countdown.",
  page: "lotuscars",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function LotusCars() {
  return <LotusCarsView {...PAGE} />;
}

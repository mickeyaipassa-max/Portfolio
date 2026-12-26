import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { FotoreisshopView } from "@/views/FotoreisshopView";

const PAGE: PageInfo = {
  title: "Huisstijl en website voor fotoreizen — Fotoreisshop",
  description:
    "Hoe twee hoekjes uit de zoeker van een camera het gezicht van Fotoreisshop werden, en hoe de website bezoekers op weg helpt naar hun fotoreis.",
  page: "fotoreisshop",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Fotoreisshop() {
  return <FotoreisshopView {...PAGE} />;
}

import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { FotoreisshopView } from "@/views/FotoreisshopView";

const PAGE: PageInfo = {
  title: "Brand identity and website for photo trips — Fotoreisshop",
  description:
    "How two small viewfinder corners became the brand of Fotoreisshop, and how the website takes people from a beautiful photo to a booked photo trip.",
  page: "fotoreisshop",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Fotoreisshop() {
  return <FotoreisshopView {...PAGE} />;
}

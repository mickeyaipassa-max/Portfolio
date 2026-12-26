import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { FotoreisshopView } from "@/views/FotoreisshopView";

const PAGE: PageInfo = {
  title: "Huisstijl en website voor fotoreizen — Fotoreisshop",
  description:
    "Hoe twee kleine zoekerhoekjes het merk van Fotoreisshop werden, en hoe de website mensen van een mooie foto naar een geboekte fotoreis brengt.",
  page: "fotoreisshop",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Fotoreisshop() {
  return <FotoreisshopView {...PAGE} />;
}

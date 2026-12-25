import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { LotusCarsView } from "@/views/LotusCarsView";

const PAGE: PageInfo = {
  title: "Digitale campagne — Lotus Cars",
  description:
    "De eventwebsite voor de Europese aftrap van de Lotus Limitless Tour in Monaco: van de uitnodiging en aanmelding tot het hotel, de route en de aftelklok.",
  page: "lotuscars",
  lang: "nl",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function LotusCars() {
  return <LotusCarsView {...PAGE} />;
}

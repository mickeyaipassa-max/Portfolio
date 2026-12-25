import type { Metadata } from "next";
import { pageMetadata, type PageInfo } from "@/lib/seo";
import { ActingForOthersView } from "@/views/ActingForOthersView";

const PAGE: PageInfo = {
  title: "Sign-up flow for administrators — a.s.r. Nederland",
  description:
    "A form in four steps with which administrators let a.s.r. Nederland know that they look after the finances of a customer who can’t do that alone.",
  page: "acting-for-others",
  lang: "en",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ActingForOthers() {
  return <ActingForOthersView {...PAGE} />;
}

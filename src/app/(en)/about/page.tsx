import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = pageMetadata({
  page: "about",
  lang: "en",
  title: "About Mickey Aipassa — Product Designer",
  description:
    "From branding to digital product design: how Mickey Aipassa brings business, human behaviour and design together to create meaningful value.",
});

export default function AboutPage() {
  return <AboutView lang="en" />;
}

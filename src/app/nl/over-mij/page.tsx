import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = pageMetadata({
  page: "about",
  lang: "nl",
  title: "Over Mickey Aipassa — Product Designer",
  description:
    "Van branding naar digital product design: zo brengt Mickey Aipassa business, menselijk gedrag en design samen om iets te maken dat waarde toevoegt.",
});

export default function AboutPage() {
  return <AboutView lang="nl" />;
}

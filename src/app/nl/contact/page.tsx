import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = pageMetadata({
  page: "contact",
  lang: "nl",
  title: "Contact met Mickey Aipassa — Product Designer",
  description:
    "Op zoek naar een product- of UX-designer? Mickey Aipassa staat open voor een vaste baan en freelance opdrachten. Mail, bel of stuur een bericht.",
});

export default function ContactPage() {
  return <ContactView lang="nl" />;
}

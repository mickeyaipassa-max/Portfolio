import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = pageMetadata({
  page: "contact",
  lang: "en",
  title: "Contact Mickey Aipassa — Product Designer",
  description:
    "Open to new opportunities, from full-time roles to freelance projects. Get in touch with Mickey Aipassa by email, phone or message.",
});

export default function ContactPage() {
  return <ContactView lang="en" />;
}

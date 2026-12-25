import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation/Navigation";
import { ContactHero } from "@/components/ContactHero/ContactHero";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Mickey Aipassa — Product Designer",
  description:
    "Open to new opportunities, from full-time roles to freelance projects. Get in touch with Mickey Aipassa by email, phone or message.",
  path: "/contact",
});

const HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

export default function Contact() {
  return (
    <ScrollReveal>
      <Navigation hrefs={HREFS} activeItem="contact" />
      <ContactHero />
      <Footer hrefs={HREFS} />
    </ScrollReveal>
  );
}

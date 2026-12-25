import { Navigation } from "@/components/Navigation/Navigation";
import { ContactHero } from "@/components/ContactHero/ContactHero";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Lang } from "@/lib/i18n";

export function ContactView({ lang }: { lang: Lang }) {
  return (
    <ScrollReveal>
      <Navigation lang={lang} page="contact" />
      <ContactHero lang={lang} />
      <Footer lang={lang} page="contact" />
    </ScrollReveal>
  );
}

import { Navigation } from "@/components/Navigation/Navigation";
import { LatestWorkHero } from "@/components/LatestWorkHero/LatestWorkHero";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Lang } from "@/lib/i18n";

export function LatestWorkView({ lang }: { lang: Lang }) {
  return (
    <ScrollReveal>
      <Navigation lang={lang} page="latest-work" />
      <LatestWorkHero lang={lang} />
      <Footer lang={lang} page="latest-work" />
    </ScrollReveal>
  );
}

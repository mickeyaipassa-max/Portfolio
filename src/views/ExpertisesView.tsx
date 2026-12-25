import { Navigation } from "@/components/Navigation/Navigation";
import { ExpertisesHero } from "@/components/ExpertisesHero/ExpertisesHero";
import { ExpertisesWork } from "@/components/ExpertisesWork/ExpertisesWork";
import { ExpertisesCta } from "@/components/ExpertisesCta/ExpertisesCta";
import { Footer } from "@/components/Footer/Footer";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Lang } from "@/lib/i18n";

export function ExpertisesView({ lang }: { lang: Lang }) {
  return (
    <ScrollReveal>
      <Navigation lang={lang} page="expertises" />
      <ExpertisesHero lang={lang} />
      <ExpertisesWork lang={lang} />
      <ExpertisesCta lang={lang} />
      <Footer lang={lang} page="expertises" />
    </ScrollReveal>
  );
}

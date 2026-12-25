import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import { CaseHero } from "@/components/CaseHero/CaseHero";
import { CaseFacts } from "@/components/CaseFacts/CaseFacts";
import { CaseChallenge } from "@/components/CaseChallenge/CaseChallenge";
import { PhotoTextCard } from "@/components/PhotoTextCard/PhotoTextCard";
import { CaseFindings } from "@/components/CaseFindings/CaseFindings";
import { CaseConclusion } from "@/components/CaseConclusion/CaseConclusion";
import { CasePrinciples } from "@/components/CasePrinciples/CasePrinciples";
import { CaseBehaviour } from "@/components/CaseBehaviour/CaseBehaviour";
import { CaseCarousel } from "@/components/CaseCarousel/CaseCarousel";
import { CaseResults } from "@/components/CaseResults/CaseResults";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { translator } from "@/lib/i18n";
import type { PageInfo } from "@/lib/seo";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseAsrView.module.css";

const texts = translator(NL);

export function CaseAsrView(page: PageInfo) {
  const t = texts(page.lang);
  return (
    <div className={styles.page}>
      <CaseJsonLd {...page} />
      <ScrollReveal>
        <Navigation lang={page.lang} page={page.page} />

        <div className={`grid-container ${styles.hero}`}>
          <CaseHero lang={page.lang} />
        </div>

        <div className={`grid-container ${styles.facts}`}>
          <CaseFacts lang={page.lang} />
        </div>

        <div className="grid-container section">
          <CaseChallenge lang={page.lang} />
        </div>

        <div className="grid-container section">
          <PhotoTextCard
            backPhoto={{
              src: "/case-asr/journey-back.webp",
              alt: t("A screen from the existing application flow"),
              crop: { width: "100%", height: "239.36%", left: "0", top: "-0.05%" },
            }}
            frontPhoto={{
              src: "/case-asr/journey-front.webp",
              alt: t("A second screen from the existing application flow"),
              crop: { width: "100%", height: "195.42%", left: "0", top: "0.05%" },
            }}
            heading={t("Understanding the")}
            headingSecondLine={t("existing journey")}
            paragraphs={[
              t("Rather than starting with screens, I started by looking at the existing application journey as a whole. I mapped the flow from start to finish and combined this with available data, existing UX knowledge and the different requirements surrounding the application process."),
              t("This helped me identify where customers experienced friction, where similar problems were solved in different ways, and where product-specific solutions had created unnecessary complexity."),
            ]}
            screens
          />
        </div>

        <div className={`grid-container section ${styles.findings}`}>
          <CaseFindings lang={page.lang} />
        </div>

        <div className={`grid-container section ${styles.conclusion}`}>
          <CaseConclusion lang={page.lang} />
        </div>

        <div className="grid-container section">
          <CasePrinciples lang={page.lang} />
        </div>

        <div className="grid-container section">
          <CaseBehaviour lang={page.lang} />
        </div>

        <div className="section">
          <CaseCarousel lang={page.lang} />
        </div>

        <div className="grid-container section">
          <CaseResults lang={page.lang} />
        </div>

        <Footer lang={page.lang} page={page.page} />
      </ScrollReveal>
    </div>
  );
}

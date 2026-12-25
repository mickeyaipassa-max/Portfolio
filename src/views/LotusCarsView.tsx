import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import {
  LotusHero,
  LotusFacts,
  LotusPreview,
  LotusScreens,
  LotusDevices,
  LotusStyle,
  LotusMobile,
  LotusRecommendation,
  LotusClosing,
} from "@/components/LotusCase/LotusSections";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { PageInfo } from "@/lib/seo";
import styles from "./LotusCarsView.module.css";

export function LotusCarsView(page: PageInfo) {
  return (
    <ScrollReveal className={styles.page}>
      <CaseJsonLd {...page} />
      <Navigation lang={page.lang} page={page.page} />

      <div className={`grid-container ${styles.hero}`}>
        <LotusHero lang={page.lang} />
      </div>

      <div className={`grid-container ${styles.facts}`}>
        <LotusFacts lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusPreview lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusScreens lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusDevices lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusStyle lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusMobile lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusRecommendation lang={page.lang} />
      </div>

      <div className="grid-container section">
        <LotusClosing lang={page.lang} />
      </div>

      <Footer lang={page.lang} page={page.page} />
    </ScrollReveal>
  );
}

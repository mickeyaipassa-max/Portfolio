import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { CasePage, CaseSection } from "@/components/CaseKit/CaseKit";
import {
  StickyAnatomy,
  StickyContent,
  StickyCorners,
  StickyFacts,
  StickyHero,
  StickyIdea,
  StickyMoments,
  StickyNextPage,
  StickyProblem,
  StickyQuestions,
} from "@/components/StickyCta/StickySections";
import type { PageInfo } from "@/lib/seo";

export function StickyCtaView(page: PageInfo) {
  return (
    <CasePage lang={page.lang} page={page.page} hero={<StickyHero lang={page.lang} />} facts={<StickyFacts lang={page.lang} />}>
      <CaseSection>
        <StickyProblem lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyIdea lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyMoments lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyAnatomy lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyCorners lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyNextPage lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyContent lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <StickyQuestions lang={page.lang} />
      </CaseSection>
      <CaseJsonLd {...page} />
    </CasePage>
  );
}

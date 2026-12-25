import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import {
  ActingAudience,
  ActingCertainty,
  ActingDetails,
  ActingFacts,
  ActingHero,
  ActingIdea,
  ActingLearn,
  ActingMobile,
  ActingMore,
  ActingSteps,
} from "@/components/ActingForOthers/ActingSections";
import { CasePage, CaseSection } from "@/components/CaseKit/CaseKit";
import type { PageInfo } from "@/lib/seo";

export function ActingForOthersView(page: PageInfo) {
  return (
    <CasePage lang={page.lang} page={page.page} hero={<ActingHero lang={page.lang} />} facts={<ActingFacts lang={page.lang} />}>
      <CaseSection>
        <ActingAudience lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingIdea lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingSteps lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingDetails lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingCertainty lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingMore lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingMobile lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <ActingLearn lang={page.lang} />
      </CaseSection>
      <CaseJsonLd {...page} />
    </CasePage>
  );
}

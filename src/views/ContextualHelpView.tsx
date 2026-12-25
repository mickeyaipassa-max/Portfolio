import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import { CasePage, CaseSection } from "@/components/CaseKit/CaseKit";
import {
  HelpAnatomy,
  HelpAnswers,
  HelpFacts,
  HelpHero,
  HelpIdea,
  HelpInPage,
  HelpMobile,
  HelpNext,
  HelpProblem,
} from "@/components/ContextualHelp/HelpSections";
import type { PageInfo } from "@/lib/seo";

export function ContextualHelpView(page: PageInfo) {
  return (
    <CasePage lang={page.lang} page={page.page} hero={<HelpHero lang={page.lang} />} facts={<HelpFacts lang={page.lang} />}>
      <CaseSection>
        <HelpProblem lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpIdea lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpInPage lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpAnswers lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpAnatomy lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpMobile lang={page.lang} />
      </CaseSection>
      <CaseSection>
        <HelpNext lang={page.lang} />
      </CaseSection>
      <CaseJsonLd {...page} />
    </CasePage>
  );
}

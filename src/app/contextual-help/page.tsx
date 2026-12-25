import type { Metadata } from "next";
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
import { pageMetadata } from "@/lib/seo";

const PAGE = {
  title: "AI chat as contextual help — a.s.r. Nederland",
  description:
    "How an AI chat offers more information in the car insurance funnel of a.s.r. Nederland, right next to the question, without filling the funnel with content.",
  path: "/contextual-help",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ContextualHelp() {
  return (
    <CasePage hero={<HelpHero />} facts={<HelpFacts />}>
      <CaseSection>
        <HelpProblem />
      </CaseSection>
      <CaseSection>
        <HelpIdea />
      </CaseSection>
      <CaseSection>
        <HelpInPage />
      </CaseSection>
      <CaseSection>
        <HelpAnswers />
      </CaseSection>
      <CaseSection>
        <HelpAnatomy />
      </CaseSection>
      <CaseSection>
        <HelpMobile />
      </CaseSection>
      <CaseSection>
        <HelpNext />
      </CaseSection>
      <CaseJsonLd {...PAGE} />
    </CasePage>
  );
}

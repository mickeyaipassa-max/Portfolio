import type { Metadata } from "next";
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
import { pageMetadata } from "@/lib/seo";

const PAGE = {
  title: "Sign-up flow for administrators — a.s.r. Nederland",
  description:
    "A form in four steps with which administrators let a.s.r. Nederland know that they look after the finances of a customer who can’t do that alone.",
  path: "/acting-for-others",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ActingForOthers() {
  return (
    <CasePage hero={<ActingHero />} facts={<ActingFacts />}>
      <CaseSection>
        <ActingAudience />
      </CaseSection>
      <CaseSection>
        <ActingIdea />
      </CaseSection>
      <CaseSection>
        <ActingSteps />
      </CaseSection>
      <CaseSection>
        <ActingDetails />
      </CaseSection>
      <CaseSection>
        <ActingCertainty />
      </CaseSection>
      <CaseSection>
        <ActingMore />
      </CaseSection>
      <CaseSection>
        <ActingMobile />
      </CaseSection>
      <CaseSection>
        <ActingLearn />
      </CaseSection>
      <CaseJsonLd {...PAGE} />
    </CasePage>
  );
}

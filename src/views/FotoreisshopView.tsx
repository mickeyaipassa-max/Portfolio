import { CasePage, CaseSection } from "@/components/CaseKit/CaseKit";
import {
  FotoreisBackdrop,
  FotoreisBrand,
  FotoreisColours,
  FotoreisFacts,
  FotoreisHero,
  FotoreisIdea,
  FotoreisJourney,
  FotoreisMobile,
  FotoreisPlaces,
  FotoreisTrip,
  FotoreisVisit,
} from "@/components/FotoreisCase/FotoreisSections";
import { CaseJsonLd } from "@/components/JsonLd/JsonLd";
import type { PageInfo } from "@/lib/seo";

export function FotoreisshopView(page: PageInfo) {
  const { lang } = page;
  return (
    <CasePage
      lang={lang}
      page={page.page}
      backdrop={<FotoreisBackdrop />}
      hero={<FotoreisHero lang={lang} />}
      facts={<FotoreisFacts lang={lang} />}
    >
      <CaseSection>
        <FotoreisPlaces lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisIdea lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisBrand lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisColours lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisJourney lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisTrip lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisMobile lang={lang} />
      </CaseSection>
      <CaseSection>
        <FotoreisVisit lang={lang} />
      </CaseSection>
      <CaseJsonLd {...page} />
    </CasePage>
  );
}

import { Glass, Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { PORTRAIT_ALT } from "@/components/SeatedPortrait/SeatedPortrait";
import type { Lang } from "@/lib/i18n";
import styles from "./MyStory.module.css";

const TEXT: Record<Lang, { title: string; subheading: string; paragraphs: string[] }> = {
  en: {
    title: "My story",
    subheading: "Design has always been part of my life!",
    paragraphs: [
      "I’ve been designing for as long as I can remember. As a kid, I would redesign game covers and LP artwork simply because I thought they could be better. That curiosity eventually took me to the Grafisch Lyceum and later to the Willem de Kooning Academy, where design became more than an interest, it became my profession.",
      "I started my career in branding, creating visual identities and shaping how brands express themselves. Over time, my curiosity shifted from how things look to how they work, how people behave and why they make certain choices.",
      "That led me into digital product design, where I could bring business, human behaviour and design together to create meaningful value.",
      "Today, my work can range from the smallest visual detail to untangling complex end-to-end journeys and turning them into simple, intuitive digital experiences. Different challenges, but still driven by the same curiosity I had when redesigning those covers: how can this be better, for the people using it and the purpose it needs to serve?",
    ],
  },
  nl: {
    title: "Mijn verhaal",
    subheading: "Ontwerpen hoort al mijn hele leven bij mij!",
    paragraphs: [
      "Ik ontwerp al zo lang ik me kan herinneren. Als kind maakte ik nieuwe versies van gamecovers en LP-hoezen, gewoon omdat ik dacht dat het beter kon. Die nieuwsgierigheid bracht me naar het Grafisch Lyceum en later naar de Willem de Kooning Academie, waar ontwerpen meer werd dan een interesse: het werd mijn vak.",
      "Ik begon mijn carrière in branding. Daar werkte ik aan visuele identiteiten en aan de manier waarop merken zich laten zien. Gaandeweg verschoof mijn nieuwsgierigheid van hoe dingen eruitzien naar hoe ze werken, hoe mensen zich gedragen en waarom ze bepaalde keuzes maken.",
      "Zo kwam ik terecht bij digital product design. Daar komen business, menselijk gedrag en design samen en kan ik iets maken dat echt waarde toevoegt.",
      "Tegenwoordig werk ik aan alles van het kleinste visuele detail tot complexe klantreizen, die ik ontrafel en terugbreng tot eenvoudige, intuïtieve digitale ervaringen. De uitdagingen zijn anders, maar mijn nieuwsgierigheid is nog dezelfde als toen ik die covers opnieuw ontwierp: hoe kan dit beter, voor de mensen die het gebruiken en voor het doel dat het moet dienen?",
    ],
  },
};

export function MyStory({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <section className={styles.section}>
      <Halo left="-6%" top="-60px" width="70%" height="600px" strength={0.22} tone="blue" />
      <Glass layers={2} radius={28} glow className={styles.panel}>
        <div data-reveal className={styles.text}>
          <SectionHeading align="start">{text.title}</SectionHeading>
          <p className={styles.subheading}>{text.subheading}</p>
          <div className={styles.body}>
            {text.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div data-reveal className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element -- an oversized,
              shifted crop that object-fit can't express */}
          <img
            src="/my-story/photo.webp"
            alt={PORTRAIT_ALT[lang]}
            className={styles.photoImg}
            loading="lazy"
          />
        </div>
      </Glass>
    </section>
  );
}

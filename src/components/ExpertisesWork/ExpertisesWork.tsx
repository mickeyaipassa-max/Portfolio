import { Eyebrow, Glass, Halo, Icon, PillLayers, Tile } from "@/components/Glass/Glass";
import { Tag } from "@/components/Tag/Tag";
import { pathTo, type Lang, type PageKey } from "@/lib/i18n";
import styles from "./ExpertisesWork.module.css";

type Metric = [value: string, label: string];
type Item = [icon: string, label: string];

type Expertise = {
  number: string;
  icon: string;
  label: string;
  title: string;
  text: string;
  tags: string[];
  work: {
    title: string;
    text: string;
    page: PageKey;
    items?: Item[];
    metrics?: Metric[];
  };
};

const EXPERTISES: Record<Lang, Expertise[]> = {
  en: [
    {
      number: "01",
      icon: "compass",
      label: "PRODUCT STRATEGY & DISCOVERY",
      title: "Finding the right problems to solve.",
      text: "I help teams understand complex challenges, uncover user needs and business opportunities, and define a clear product direction. By combining research, data and stakeholder input, I turn ambiguity into actionable insights.",
      tags: ["User research", "Problem definition", "Business alignment", "Roadmapping"],
      work: {
        title: "RocketSourcers — Platform strategy",
        text: "Defined the product direction based on user research and business goals, resulting in a focused roadmap.",
        page: "rocketsourcers",
        items: [
          ["user", "User interviews"],
          ["target", "Opportunity mapping"],
          ["check", "Strategy workshop"],
        ],
      },
    },
    {
      number: "02",
      icon: "chart",
      label: "UX DESIGN & OPTIMISATION",
      title: "Designing experiences that make a measurable difference.",
      text: "I design and improve end-to-end user journeys, with a focus on reducing friction and increasing conversion. I validate solutions through testing and iteration to ensure real impact for the users and the business.",
      tags: ["Journey mapping", "Prototyping", "Usability testing", "Conversion optimisation"],
      work: {
        title: "a.s.r. — Insurance application funnels",
        text: "Redesigned the application funnels for home, contents and liability insurance, resulting in higher conversion and more sales.",
        page: "caseasr",
        metrics: [
          ["+51%", "Funnel conversion (opstalverzekering)"],
          ["+50%", "Completed purchases (opstalverzekering)"],
        ],
      },
    },
    {
      number: "03",
      icon: "layers",
      label: "UI DESIGN & DESIGN SYSTEMS",
      title: "Turning complexity into clear, scalable interfaces.",
      text: "I design intuitive, consistent and accessible interfaces that bring clarity to complex information. I work with design systems to ensure scalability, consistency and efficient collaboration with development teams.",
      tags: ["UI design", "Design systems", "Accessibility", "Component design"],
      work: {
        title: "Lotus Cars — Global website",
        text: "Designed a high-end, content-driven website with a focus on brand experience, performance and a flexible design system.",
        page: "lotuscars",
        items: [
          ["grid", "Design system"],
          ["monitor", "High-fidelity UI"],
          ["code", "Developer handover"],
        ],
      },
    },
    {
      number: "04",
      icon: "sparkles",
      label: "AI-DRIVEN DESIGN & PROTOTYPING",
      title: "Exploring new ways to design, prototype and innovate.",
      text: "I use AI tools and emerging technologies to work smarter, explore ideas faster and design new types of digital experiences. From AI-powered features to intelligent prototypes, I help teams unlock the potential of AI in a responsible and user-centered way.",
      tags: ["AI prototyping", "Prompt design", "AI-powered experiences", "Innovation"],
      work: {
        title: "Exploring AI — Prototyping new possibilities",
        text: "Experimented with AI-driven concepts to explore new user experiences and validate value early in the product process.",
        page: "ai-workflow",
        items: [
          ["bulb", "Concept development"],
          ["flask", "AI prototyping"],
          ["eye", "User testing"],
        ],
      },
    },
  ],
  nl: [
    {
      number: "01",
      icon: "compass",
      label: "PRODUCTSTRATEGIE & DISCOVERY",
      title: "Eerst het juiste probleem vinden.",
      text: "Ik help teams complexe vraagstukken te begrijpen, gebruikersbehoeften en zakelijke kansen te ontdekken en een duidelijke productrichting te kiezen. Door onderzoek, data en input van stakeholders te combineren, maak ik van onduidelijkheid inzichten waar je mee verder kunt.",
      tags: ["Gebruikersonderzoek", "Probleemdefinitie", "Afstemming met de business", "Roadmapping"],
      work: {
        title: "RocketSourcers — Platformstrategie",
        text: "Ik heb de productrichting bepaald op basis van gebruikersonderzoek en bedrijfsdoelen. Het resultaat is een gerichte roadmap.",
        page: "rocketsourcers",
        items: [
          ["user", "Gebruikersinterviews"],
          ["target", "Kansen in kaart"],
          ["check", "Strategieworkshop"],
        ],
      },
    },
    {
      number: "02",
      icon: "chart",
      label: "UX-DESIGN & OPTIMALISATIE",
      title: "Ervaringen ontwerpen die meetbaar verschil maken.",
      text: "Ik ontwerp en verbeter klantreizen van begin tot eind, met de focus op minder drempels en meer conversie. Ik test mijn oplossingen en stel ze bij, zodat ze echt iets opleveren voor gebruikers en voor het bedrijf.",
      tags: ["Klantreizen", "Prototyping", "Gebruikerstesten", "Conversieoptimalisatie"],
      work: {
        title: "a.s.r. — Aanvraagfunnels voor verzekeringen",
        text: "Ik heb de aanvraagfunnels voor de opstal-, inboedel- en aansprakelijkheidsverzekering opnieuw ontworpen. Dat leverde een hogere conversie en meer verkopen op.",
        page: "caseasr",
        metrics: [
          ["+51%", "Funnelconversie (opstalverzekering)"],
          ["+50%", "Afgeronde aankopen (opstalverzekering)"],
        ],
      },
    },
    {
      number: "03",
      icon: "layers",
      label: "UI-DESIGN & DESIGNSYSTEMEN",
      title: "Van complexiteit naar heldere interfaces die meegroeien.",
      text: "Ik ontwerp intuïtieve, consistente en toegankelijke interfaces die complexe informatie duidelijk maken. Met designsystemen zorg ik voor schaalbaarheid, consistentie en een soepele samenwerking met developers.",
      tags: ["UI-design", "Designsystemen", "Toegankelijkheid", "Componentdesign"],
      work: {
        title: "Lotus Cars — Wereldwijde website",
        text: "Ik heb een hoogwaardige website ontworpen waarin de content centraal staat, met aandacht voor merkbeleving, prestaties en een flexibel designsysteem.",
        page: "lotuscars",
        items: [
          ["grid", "Designsysteem"],
          ["monitor", "High-fidelity UI"],
          ["code", "Overdracht aan developers"],
        ],
      },
    },
    {
      number: "04",
      icon: "sparkles",
      label: "ONTWERPEN & PROTOTYPEN MET AI",
      title: "Nieuwe manieren verkennen om te ontwerpen, te prototypen en te innoveren.",
      text: "Ik gebruik AI-tools en nieuwe technologie om slimmer te werken, ideeën sneller te verkennen en nieuwe soorten digitale ervaringen te ontwerpen. Van functies met AI tot slimme prototypes: ik help teams de mogelijkheden van AI verantwoord te benutten, met de gebruiker voorop.",
      tags: ["AI-prototyping", "Promptdesign", "AI-ervaringen", "Innovatie"],
      work: {
        title: "AI verkennen — Nieuwe mogelijkheden prototypen",
        text: "Ik heb geëxperimenteerd met AI-concepten om nieuwe gebruikerservaringen te verkennen en al vroeg in het productproces te toetsen wat ze waard zijn.",
        page: "ai-workflow",
        items: [
          ["bulb", "Conceptontwikkeling"],
          ["flask", "AI-prototyping"],
          ["eye", "Gebruikerstesten"],
        ],
      },
    },
  ],
};

const TEXT: Record<Lang, { selected: string; view: string }> = {
  en: { selected: "Selected work", view: "View case study" },
  nl: { selected: "Uitgelicht werk", view: "Bekijk de case" },
};

const iconSrc = (name: string) => `/expertises/work/${name}.svg`;

export function ExpertisesWork({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <section className={`grid-container ${styles.work}`} aria-label="Expertises">
      <Halo left="20%" top="400px" width="80%" height="1200px" strength={0.26} />
      {EXPERTISES[lang].map((e) => (
        <article key={e.number} data-reveal-children className={styles.row}>
          <Glass layers={2} glow className={styles.copy}>
            <div className={styles.head}>
              <span className={styles.number} aria-hidden="true">
                {e.number}
              </span>
              <Tile icon={iconSrc(e.icon)} />
            </div>
            <Eyebrow>{e.label}</Eyebrow>
            <h2 className={styles.title}>{e.title}</h2>
            <p className="body-text">{e.text}</p>
            <ul className={styles.tags}>
              {e.tags.map((t) => (
                <li key={t}>
                  <Tag type="secondary" size="m">
                    {t}
                  </Tag>
                </li>
              ))}
            </ul>
          </Glass>

          <Glass className={styles.case}>
            <div className={styles.caseTop}>
              <Eyebrow>{text.selected}</Eyebrow>
              <a href={pathTo(e.work.page, lang)} className={styles.open} aria-label={`${text.view}: ${e.work.title}`}>
                <PillLayers tone="secondary" />
                <Icon src={iconSrc("arrow-dark")} size={18} />
              </a>
            </div>
            <h3 className={styles.caseTitle}>{e.work.title}</h3>
            <p className="body-text">{e.work.text}</p>
            {e.work.metrics && (
              <ul className={styles.metrics}>
                {e.work.metrics.map(([value, label]) => (
                  <li key={value} className={styles.metric}>
                    <span className={styles.metricValue}>{value}</span>
                    <span className={styles.metricLabel}>{label}</span>
                  </li>
                ))}
              </ul>
            )}
            {e.work.items && (
              <ul className={styles.items}>
                {e.work.items.map(([icon, label]) => (
                  <li key={label} className={styles.item}>
                    <Icon src={iconSrc(icon)} size={20} className={styles.itemIcon} />
                    {label}
                  </li>
                ))}
              </ul>
            )}
            <a href={pathTo(e.work.page, lang)} className={styles.link}>
              {text.view}
              <Icon src={iconSrc("arrow-orange")} size={18} className={styles.itemIcon} />
            </a>
          </Glass>
        </article>
      ))}
    </section>
  );
}

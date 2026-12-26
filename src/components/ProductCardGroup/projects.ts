import { pathTo, type Lang, type PageKey } from "@/lib/i18n";
import type { Project } from "./ProductCardGroup";

type ProjectText = Pick<Project, "title" | "discipline" | "mediaAlt">;

type ProjectSource = Omit<Project, keyof ProjectText | "href"> & {
  page: PageKey;
  text: Record<Lang, ProjectText>;
};

const SOURCES = {
  purchase: {
    page: "caseasr",
    client: "a.s.r. Nederland",
    mediaSrc: "/product-cards/asr-nederland.webp",
    mediaFit: "contain",
    text: {
      en: {
        title: "Generic purchase flow",
        discipline: "Ux & Ui Design",
        mediaAlt: "a.s.r. Nederland project",
      },
      nl: {
        title: "Generieke aankoopflow",
        discipline: "UX- & UI-design",
        mediaAlt: "Project voor a.s.r. Nederland",
      },
    },
  },
  campaign: {
    page: "rocketsourcers",
    client: "RocketSourcers",
    mediaSrc: "/rocketsourcers/slide-1.webp",
    mediaFrame: true,
    text: {
      en: {
        title: "Public sector campaign",
        discipline: "Ux, Ui & Campaign Design",
        mediaAlt:
          "RocketSourcers ad: “Jullie volgende vacature hoeft niet bij nul te beginnen” (your next vacancy does not have to start from zero)",
      },
      nl: {
        title: "Campagne voor de publieke sector",
        discipline: "UX-, UI- & campagnedesign",
        mediaAlt: "Advertentie van RocketSourcers: “Jullie volgende vacature hoeft niet bij nul te beginnen”",
      },
    },
  },
  lotus: {
    page: "lotuscars",
    client: "Lotus Cars",
    mediaSrc: "/product-cards/lotus-cars.webp",
    mediaBleed: true,
    text: {
      en: {
        title: "Digital campaign",
        discipline: "Ux, Ui & Visual Design",
        mediaAlt: "Lotus Cars project",
      },
      nl: {
        title: "Digitale campagne",
        discipline: "UX-, UI- & visueel design",
        mediaAlt: "Project voor Lotus Cars",
      },
    },
  },
  // With the image from the hero of the case.
  ai: {
    page: "ai-workflow",
    client: "a.s.r. Nederland",
    mediaSrc: "/ai-workflow/sketch-to-component.webp",
    text: {
      en: {
        title: "AI-powered UX workflow",
        discipline: "AI, UX & Design System",
        mediaAlt: "A paper sketch of a form that turns into a real interface component",
      },
      nl: {
        title: "UX-workflow met AI",
        discipline: "AI, UX & designsysteem",
        mediaAlt: "Een papieren schets van een formulier die verandert in een echt interfacecomponent",
      },
    },
  },
  help: {
    page: "contextual-help",
    client: "a.s.r. Nederland",
    mediaSrc: "/contextual-help/chat-3d-tag.webp",
    text: {
      en: {
        title: "AI chat as contextual help",
        discipline: "Ux, Ui & Conversation Design",
        mediaAlt:
          "The question “Hulp nodig met kiezen?” (need help choosing?) as a 3D tag on the edge of the AI chat it opens",
      },
      nl: {
        title: "AI-chat als hulp op het juiste moment",
        discipline: "UX-, UI- & conversationdesign",
        mediaAlt: "De vraag “Hulp nodig met kiezen?” als 3D-tag op de rand van de AI-chat die ermee opengaat",
      },
    },
  },
  administrator: {
    page: "acting-for-others",
    client: "a.s.r. Nederland",
    mediaSrc: "/acting-for-others/hero-1.webp",
    text: {
      en: {
        title: "Sign-up flow for administrators",
        discipline: "Ux, Ui & Form Design",
        mediaAlt: "The first step of the sign-up form for administrators",
      },
      nl: {
        title: "Aanmeldflow voor bewindvoerders",
        discipline: "UX-, UI- & formulierdesign",
        mediaAlt: "De eerste stap van het aanmeldformulier voor bewindvoerders",
      },
    },
  },
  sticky: {
    page: "sticky-cta",
    client: "a.s.r. Nederland",
    mediaSrc: "/sticky-cta/phone-3d.webp",
    text: {
      en: {
        title: "Sticky call to action",
        discipline: "Ux, Ui & Interaction Design",
        mediaAlt: "A phone in 3D, with the sticky bar for the number plate coming forward from the screen",
      },
      nl: {
        title: "Sticky call-to-action",
        discipline: "UX-, UI- & interactiedesign",
        mediaAlt: "Een telefoon in 3D, waarbij de sticky balk voor het kenteken uit het scherm naar voren komt",
      },
    },
  },
  fotoreis: {
    page: "fotoreisshop",
    client: "Fotoreisshop",
    mediaSrc: "/fotoreisshop/card.webp",
    text: {
      en: {
        title: "Brand & website for photo trips",
        discipline: "Ux, Ui & Brand Identity",
        mediaAlt: "The homepage of Fotoreisshop on a phone, in front of a desert landscape with a hot-air balloon",
      },
      nl: {
        title: "Huisstijl & website voor fotoreizen",
        discipline: "UX-, UI- & huisstijldesign",
        mediaAlt: "De homepage van Fotoreisshop op een telefoon, voor een woestijnlandschap met een luchtballon",
      },
    },
  },
} as const satisfies Record<string, ProjectSource>;

function project(key: keyof typeof SOURCES, lang: Lang): Project {
  const { page, text, ...rest }: ProjectSource = SOURCES[key];
  return { ...rest, ...text[lang], href: pathTo(page, lang) };
}

/** The three cases on Home. */
export function homeProjects(lang: Lang): Project[] {
  return [{ ...project("ai", lang), mediaFit: "contain" }, project("campaign", lang), project("lotus", lang)];
}

/** All cases on Latest work: a row of three, the AI workflow on its own row, a pair, and Fotoreisshop and the sticky CTA each on their own row. */
export function allProjects(lang: Lang) {
  return {
    row: [project("purchase", lang), project("campaign", lang), project("lotus", lang)],
    ai: project("ai", lang),
    help: project("help", lang),
    administrator: project("administrator", lang),
    fotoreis: project("fotoreis", lang),
    sticky: project("sticky", lang),
  };
}

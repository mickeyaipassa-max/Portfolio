/*
 * The site in two languages. English has the short addresses, Dutch lives
 * under /nl. Texts sit next to the component that shows them, as a
 * Record<Lang, …>: leaving out a language is a type error.
 */

export const LANGS = ["en", "nl"] as const;
export type Lang = (typeof LANGS)[number];

/** The address of every public page, in the order of the menu, then the cases. */
export const ROUTES = {
  home: { en: "/", nl: "/nl" },
  "latest-work": { en: "/latest-work", nl: "/nl/werk" },
  about: { en: "/about", nl: "/nl/over-mij" },
  expertises: { en: "/expertises", nl: "/nl/expertises" },
  contact: { en: "/contact", nl: "/nl/contact" },
  caseasr: { en: "/caseasr", nl: "/nl/aankoopflow-asr" },
  "ai-workflow": { en: "/ai-workflow", nl: "/nl/ai-workflow" },
  lotuscars: { en: "/lotuscars", nl: "/nl/lotuscars" },
  rocketsourcers: { en: "/rocketsourcers", nl: "/nl/rocketsourcers" },
  "contextual-help": { en: "/contextual-help", nl: "/nl/ai-chat" },
  "acting-for-others": { en: "/acting-for-others", nl: "/nl/bewindvoerders" },
  "sticky-cta": { en: "/sticky-cta", nl: "/nl/sticky-cta" },
  fotoreisshop: { en: "/fotoreisshop", nl: "/nl/fotoreisshop" },
} as const satisfies Record<string, { en: string; nl?: string }>;

export type PageKey = keyof typeof ROUTES;
export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];

/** The address of a page in one language, or undefined when it is not translated. */
export function translatedPath(page: PageKey, lang: Lang): string | undefined {
  const route: { en: string; nl?: string } = ROUTES[page];
  return route[lang];
}

/** Where a link to a page goes; falls back to English for a page without translation. */
export function pathTo(page: PageKey, lang: Lang): string {
  return translatedPath(page, lang) ?? ROUTES[page].en;
}

/**
 * For pages with a lot of text, such as the cases. The English text is the key
 * and stays readable in the component; the Dutch lives in src/texts/nl. A text
 * without a translation is a type error.
 */
export function translator<Text extends string>(dutch: Record<Text, string>) {
  return (lang: Lang) =>
    (text: Text): string =>
      lang === "nl" ? dutch[text] : text;
}

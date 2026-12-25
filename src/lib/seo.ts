import type { Metadata } from "next";
import { LANGS, ROUTES, translatedPath, type Lang, type PageKey } from "@/lib/i18n";

export const SITE_URL = "https://mickeyaipassa.nl";
export const SITE_NAME = "Mickey Aipassa";

export const PERSON_ID = `${SITE_URL}/#mickey`;

/** Mickey for search engines (schema.org), used on Home and About. */
export const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/share/about.jpg`,
  jobTitle: "Product Designer",
  knowsAbout: [
    "Product design",
    "UX design",
    "UI design",
    "Product strategy",
    "Design systems",
    "Conversion optimisation",
    "AI-driven prototyping",
  ],
};

/** The full address of a path; the homepage without a slash at the end. */
export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** The picture shown when a page is shared, 1200 × 630: public/share/<page>.jpg, or nl-<page>.jpg. */
export function shareImage(page: PageKey, lang: Lang) {
  return `/share/${lang === "nl" ? "nl-" : ""}${page}.jpg`;
}

/** The same page in every language it exists in, for hreflang. English is the default. */
export function languageAlternates(page: PageKey): Record<string, string> | undefined {
  if (!translatedPath(page, "nl")) return undefined;
  const paths = LANGS.map((lang) => [lang, absoluteUrl(translatedPath(page, lang) ?? "/")]);
  return { ...Object.fromEntries(paths), "x-default": absoluteUrl(ROUTES[page].en) };
}

const LOCALE: Record<Lang, string> = { en: "en_US", nl: "nl_NL" };

export type PageInfo = { page: PageKey; lang: Lang; title: string; description: string };

// A page's own title/description, plus the canonical URL, its translations and
// the Open Graph and Twitter tags (Next does not copy these from the title).
export function pageMetadata({ page, lang, title, description }: PageInfo): Metadata {
  const path = translatedPath(page, lang);
  const languages = languageAlternates(page);
  const images = [{ url: shareImage(page, lang), width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE[lang],
      alternateLocale: languages && LANGS.filter((other) => other !== lang).map((other) => LOCALE[other]),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

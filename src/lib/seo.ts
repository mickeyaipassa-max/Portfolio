import type { Metadata } from "next";

export const SITE_URL = "https://mickeyaipassa.nl";
export const SITE_NAME = "Mickey Aipassa";

// Public pages, in the order they appear in the menu (plus the case study).
export const PAGES = ["/", "/latest-work", "/about", "/expertises", "/contact", "/caseasr", "/ai-workflow", "/lotuscars", "/rocketsourcers", "/contextual-help", "/acting-for-others"] as const;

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

/** The picture shown when a page is shared, 1200 × 630: public/share/<page>.jpg. */
export function shareImage(path: string) {
  return `/share/${path === "/" ? "home" : path.slice(1)}.jpg`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** Path of the page, e.g. "/caseasr" — used for the canonical and og:url. */
  path: string;
};

// A page's own title/description, plus the canonical URL and the Open Graph
// and Twitter tags (Next does not copy these from the title/description).
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const images = [{ url: shareImage(path), width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

import { LANGS, pathTo, type Lang } from "@/lib/i18n";
import { PERSON, PERSON_ID, SITE_NAME, SITE_URL, absoluteUrl, shareImage, type PageInfo } from "@/lib/seo";

/** Tells search engines and AI in a fixed format what is on the page (schema.org). */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Home: the site and the person it is about. */
export function SiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: LANGS,
            publisher: { "@id": PERSON_ID },
          },
          PERSON,
        ],
      }}
    />
  );
}

/** About: a page about one person. */
export function ProfileJsonLd({ lang }: { lang: Lang }) {
  const url = absoluteUrl(pathTo("about", lang));
  return <JsonLd data={{ "@type": "ProfilePage", url, inLanguage: lang, mainEntity: PERSON }} />;
}

const LATEST_WORK: Record<Lang, string> = { en: "Latest work", nl: "Recent werk" };

/** A case: a piece of work by Mickey, and its place in the site. */
export function CaseJsonLd({ page, lang, title, description }: PageInfo) {
  const url = absoluteUrl(pathTo(page, lang));
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": `${url}#case`,
            url,
            name: title,
            description,
            image: `${SITE_URL}${shareImage(page, lang)}`,
            inLanguage: lang,
            creator: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(pathTo("home", lang)) },
              { "@type": "ListItem", position: 2, name: LATEST_WORK[lang], item: absoluteUrl(pathTo("latest-work", lang)) },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
        ],
      }}
    />
  );
}

import { PERSON, PERSON_ID, SITE_NAME, SITE_URL, shareImage } from "@/lib/seo";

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
            inLanguage: "en",
            publisher: { "@id": PERSON_ID },
          },
          PERSON,
        ],
      }}
    />
  );
}

/** About: a page about one person. */
export function ProfileJsonLd() {
  return <JsonLd data={{ "@type": "ProfilePage", url: `${SITE_URL}/about`, mainEntity: PERSON }} />;
}

/** A case: a piece of work by Mickey, and its place in the site. */
export function CaseJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;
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
            image: `${SITE_URL}${shareImage(path)}`,
            inLanguage: "en",
            creator: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Latest work", item: `${SITE_URL}/latest-work` },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
        ],
      }}
    />
  );
}

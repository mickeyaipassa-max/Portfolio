import type { MetadataRoute } from "next";
import { LANGS, PAGE_KEYS, translatedPath } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) =>
    PAGE_KEYS.flatMap((page) => {
      const path = translatedPath(page, lang);
      const languages = languageAlternates(page);
      return path ? [{ url: absoluteUrl(path), ...(languages && { alternates: { languages } }) }] : [];
    }),
  );
}

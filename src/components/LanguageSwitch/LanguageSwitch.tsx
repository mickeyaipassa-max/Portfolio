import { LANGS, pathTo, translatedPath, type Lang, type PageKey } from "@/lib/i18n";
import styles from "./LanguageSwitch.module.css";

const NAMES: Record<Lang, string> = { en: "English", nl: "Nederlands" };
const LABEL: Record<Lang, string> = { en: "Language", nl: "Taal" };

type LanguageSwitchProps = {
  lang: Lang;
  page: PageKey;
  /** "short": EN and NL. "full": the names of the languages. */
  size?: "short" | "full";
  className?: string;
};

/**
 * Opens the same page in the other language. Plain links: search engines can
 * follow them, and the other language is a document of its own.
 */
export function LanguageSwitch({ lang, page, size = "short", className }: LanguageSwitchProps) {
  return (
    <ul
      aria-label={LABEL[lang]}
      className={`${styles.switch} ${styles[size]}${className ? ` ${className}` : ""}`}
    >
      {LANGS.map((option) => {
        const isCurrent = option === lang;
        // A case that is not translated yet: to the overview in that language.
        const href = translatedPath(page, option) ?? pathTo("latest-work", option);
        return (
          <li key={option}>
            <a
              href={href}
              lang={option}
              hrefLang={option}
              aria-label={size === "short" ? NAMES[option] : undefined}
              aria-current={isCurrent ? "true" : undefined}
              className={styles.option}
            >
              <span className={styles.name}>{size === "short" ? option.toUpperCase() : NAMES[option]}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

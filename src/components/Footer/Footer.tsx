import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Glass/Glass";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { NAV_ITEMS } from "@/components/Navigation/navItems";
import { pathTo, type Lang, type PageKey } from "@/lib/i18n";
import styles from "./Footer.module.css";

const TEXT: Record<Lang, { nav: string; rights: string }> = {
  en: { nav: "Footer navigation", rights: "All rights reserved." },
  nl: { nav: "Footernavigatie", rights: "Alle rechten voorbehouden." },
};

type FooterProps = { lang: Lang; page: PageKey };

function FooterLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <a href={href} className={styles.link}>
      <Icon src={icon} size={24} className={styles.icon} />
      {label}
    </a>
  );
}

function FooterLogo({ lang }: { lang: Lang }) {
  return (
    <Link href={pathTo("home", lang)} aria-label="Home" className={styles.logo}>
      <Image src="/glass/portrait.webp" alt="" fill sizes="150px" className={styles.logoImage} />
    </Link>
  );
}

export function Footer({ lang, page }: FooterProps) {
  const copyright = `© ${new Date().getFullYear()} Mickey Aipassa. ${TEXT[lang].rights}`;

  return (
    <footer data-reveal className={styles.footer}>
      <FooterLogo lang={lang} />
      <nav aria-label={TEXT[lang].nav} className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <FooterLink
            key={item.page}
            href={pathTo(item.page, lang)}
            label={item.label[lang]}
            icon={item.icon}
          />
        ))}
      </nav>
      <LanguageSwitch lang={lang} page={page} size="full" />
      <p className={styles.copyright}>{copyright}</p>
    </footer>
  );
}

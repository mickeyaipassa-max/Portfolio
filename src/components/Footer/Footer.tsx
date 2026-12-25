import Image from "next/image";
import Link from "next/link";
import { CookieSettings } from "@/components/CookieNotice/CookieNotice";
import { Icon } from "@/components/Glass/Glass";
import styles from "./Footer.module.css";

type FooterNavKey = "latest-work" | "about-me" | "expertises" | "contact";

const FOOTER_LINKS: { key: FooterNavKey; label: string; icon: string }[] = [
  { key: "latest-work", label: "Latest work", icon: "/nav/feather.svg" },
  { key: "about-me", label: "About me", icon: "/nav/smile.svg" },
  { key: "expertises", label: "Expertises", icon: "/nav/award.svg" },
  { key: "contact", label: "Contact", icon: "/nav/message-circle.svg" },
];

type FooterProps = {
  hrefs: Record<FooterNavKey, string>;
};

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

function FooterLogo() {
  return (
    <Link href="/" aria-label="Home" className={styles.logo}>
      <Image src="/glass/portrait.webp" alt="" fill sizes="150px" className={styles.logoImage} />
    </Link>
  );
}

export function Footer({ hrefs }: FooterProps) {
  const copyright = `© ${new Date().getFullYear()} Mickey Aipassa. All rights reserved.`;

  return (
    <footer data-reveal className={styles.footer}>
      <FooterLogo />
      <nav aria-label="Footer navigatie" className={styles.nav}>
        {FOOTER_LINKS.map((item) => (
          <FooterLink key={item.key} href={hrefs[item.key]} label={item.label} icon={item.icon} />
        ))}
      </nav>
      <p className={styles.copyright}>{copyright}</p>
      <CookieSettings className={styles.cookies} />
    </footer>
  );
}

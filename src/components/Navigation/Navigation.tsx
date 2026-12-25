"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Icon } from "@/components/Glass/Glass";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { pathTo, type Lang, type PageKey } from "@/lib/i18n";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS } from "./navItems";
import { NavLink, useOpenAtTop } from "./NavLink";
import styles from "./Navigation.module.css";

const TEXT: Record<Lang, { main: string; sticky: string; openMenu: string }> = {
  en: { main: "Main navigation", sticky: "Main navigation (sticky)", openMenu: "Open menu" },
  nl: { main: "Hoofdnavigatie", sticky: "Hoofdnavigatie (vast)", openMenu: "Menu openen" },
};

type NavigationProps = {
  lang: Lang;
  /** The page it is on: marks the item and points the language switch to its translation. */
  page: PageKey;
};

type NavRowProps = NavigationProps & {
  menuId: string;
  menuOpen: boolean;
  onMenuOpen: (event: MouseEvent<HTMLButtonElement>) => void;
};

function NavItem({
  href,
  label,
  icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: string;
  isActive: boolean;
}) {
  return (
    <NavLink
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`${styles.item}${isActive ? ` ${styles.active}` : ""}`}
    >
      <Icon src={icon} size={24} className={styles.itemIcon} />
      <span className={styles.label}>{label}</span>
    </NavLink>
  );
}

function Logo({ lang }: { lang: Lang }) {
  return (
    <NavLink href={pathTo("home", lang)} aria-label="Home" className={styles.logo}>
      <Image src="/glass/portrait.webp" alt="" fill sizes="120px" className={styles.logoImage} preload />
    </NavLink>
  );
}

function NavRow({ lang, page, menuId, menuOpen, onMenuOpen }: NavRowProps) {
  return (
    <div className={`grid-container ${styles.row}`}>
      <Logo lang={lang} />
      {NAV_ITEMS.map((item) => (
        <NavItem
          key={item.page}
          href={pathTo(item.page, lang)}
          label={item.label[lang]}
          icon={item.icon}
          isActive={page === item.page}
        />
      ))}
      <button
        type="button"
        aria-label={TEXT[lang].openMenu}
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={onMenuOpen}
        className={styles.menu}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <LanguageSwitch lang={lang} page={page} className={styles.language} />
    </div>
  );
}

/*
 * Two bars: the regular header (in the page flow, no background of its own)
 * and a sticky copy of dark glass that is pinned to the top of the viewport.
 * The sticky one only slides in once the regular header has scrolled out of
 * view, with a smaller logo on most viewports. It is fixed, so it never takes
 * up space in the layout. Both open the same menu on small screens.
 */
export function Navigation({ lang, page }: NavigationProps) {
  const barRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  const [opener, setOpener] = useState<HTMLElement | null>(null);
  const menuId = useId();
  useOpenAtTop();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const observer = new IntersectionObserver(([entry]) => {
      setStuck(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  const rowProps: NavRowProps = {
    lang,
    page,
    menuId,
    menuOpen: opener !== null,
    onMenuOpen: (event) => setOpener(event.currentTarget),
  };

  return (
    <>
      <nav ref={barRef} aria-label={TEXT[lang].main} className={styles.bar}>
        <NavRow {...rowProps} />
      </nav>

      <nav
        aria-label={TEXT[lang].sticky}
        aria-hidden={!stuck}
        inert={!stuck}
        className={`${styles.sticky}${stuck ? ` ${styles.stuck}` : ""}`}
      >
        <NavRow {...rowProps} />
      </nav>

      <MobileMenu
        id={menuId}
        lang={lang}
        page={page}
        opener={opener}
        onClose={() => setOpener(null)}
      />
    </>
  );
}

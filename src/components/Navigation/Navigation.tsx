"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Glass/Glass";
import styles from "./Navigation.module.css";

type NavKey = "latest-work" | "about-me" | "expertises" | "contact";

const NAV_ITEMS: { key: NavKey; label: string; icon: string }[] = [
  { key: "latest-work", label: "Latest work", icon: "/nav/feather.svg" },
  { key: "about-me", label: "About me", icon: "/nav/smile.svg" },
  { key: "expertises", label: "Expertises", icon: "/nav/award.svg" },
  { key: "contact", label: "Contact", icon: "/nav/message-circle.svg" },
];

type NavigationProps = {
  hrefs: Record<NavKey, string>;
  activeItem?: NavKey;
  onMenuToggle?: () => void;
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
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`${styles.item}${isActive ? ` ${styles.active}` : ""}`}
    >
      <Icon src={icon} size={24} className={styles.itemIcon} />
      <span className={styles.label}>{label}</span>
    </Link>
  );
}

function Logo() {
  return (
    <Link href="/" aria-label="Home" className={styles.logo}>
      <Image src="/glass/portrait.webp" alt="" fill sizes="120px" className={styles.logoImage} preload />
    </Link>
  );
}

function NavRow({ hrefs, activeItem, onMenuToggle }: NavigationProps) {
  const renderItem = (item: (typeof NAV_ITEMS)[number]) => (
    <NavItem
      key={item.key}
      href={hrefs[item.key]}
      label={item.label}
      icon={item.icon}
      isActive={activeItem === item.key}
    />
  );

  return (
    <div className={`grid-container ${styles.row}`}>
      {NAV_ITEMS.slice(0, 2).map(renderItem)}
      <Logo />
      {NAV_ITEMS.slice(2).map(renderItem)}
      <button type="button" aria-label="Menu" onClick={onMenuToggle} className={styles.menu}>
        <span className={styles.menuIcon} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}

/*
 * Two bars: the regular header (in the page flow, no background of its own)
 * and a sticky copy of dark glass that is pinned to the top of the viewport.
 * The sticky one only slides in once the regular header has scrolled out of
 * view, with a smaller logo on most viewports. It is fixed, so it never takes
 * up space in the layout.
 */
export function Navigation(props: NavigationProps) {
  const barRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const observer = new IntersectionObserver(([entry]) => {
      setStuck(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav ref={barRef} aria-label="Hoofdnavigatie" className={styles.bar}>
        <NavRow {...props} />
      </nav>

      <nav
        aria-label="Hoofdnavigatie (vast)"
        aria-hidden={!stuck}
        inert={!stuck}
        className={`${styles.sticky}${stuck ? ` ${styles.stuck}` : ""}`}
      >
        <NavRow {...props} />
      </nav>
    </>
  );
}

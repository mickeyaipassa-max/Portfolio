"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { Glass, Icon } from "@/components/Glass/Glass";
import { NavLink } from "./NavLink";
import styles from "./MobileMenu.module.css";

export type MenuItem = { label: string; icon: string; href: string; isActive: boolean };

type MobileMenuProps = {
  id: string;
  items: MenuItem[];
  /** The menu button that was tapped, or null while the menu is closed. */
  opener: HTMLElement | null;
  onClose: () => void;
};

/*
 * The menu behind the menu button, below 900px. A native modal dialog: the
 * browser keeps the focus inside, makes the page behind it inert, closes it
 * with Escape or the back gesture, and hands the focus back to the button.
 */
export function MobileMenu({ id, items, opener, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !opener) return;

    // The close button takes the exact place of the button that was tapped.
    const button = opener.getBoundingClientRect();
    const page = document.documentElement;
    dialog.style.setProperty("--button-top", `${Math.max(button.top, 16)}px`);
    dialog.style.setProperty("--button-right", `${page.clientWidth - button.right}px`);
    dialog.showModal();

    // The page behind the menu stays where it is.
    page.style.overflow = "hidden";

    // From 900px the links are in the bar itself.
    const desktop = window.matchMedia("(min-width: 900px)");
    const closeOnDesktop = () => desktop.matches && dialog.close();
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      page.style.removeProperty("overflow");
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [opener]);

  const close = () => dialogRef.current?.close();

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === event.currentTarget) close();
  };

  const links: MenuItem[] = [
    { label: "Home", icon: "/nav/home.svg", href: "/", isActive: pathname === "/" },
    ...items,
  ];

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onClick={closeOnBackdrop}
      className={styles.dialog}
    >
      <Glass radius={26} glow className={styles.panel}>
        <div className={styles.head}>
          <h2 id={`${id}-title`} className={styles.title}>
            Menu
          </h2>
          <button type="button" aria-label="Close menu" onClick={close} className={styles.close}>
            <span aria-hidden="true" className={styles.cross} />
          </button>
        </div>
        <nav aria-labelledby={`${id}-title`} className={styles.nav}>
          <ul>
            {links.map(({ label, icon, href, isActive }) => (
              <li key={label}>
                <NavLink
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={close}
                  className={styles.link}
                >
                  <Icon src={icon} size={24} className={styles.linkIcon} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Glass>
    </dialog>
  );
}

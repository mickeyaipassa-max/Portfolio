"use client";

import { useLayoutEffect, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/*
 * Next.js keeps the scroll position on a new page as long as that page is
 * visible there. From the sticky bar or the menu that would open a page
 * somewhere halfway, so these links always start it at the top. The browser's
 * back button still returns to where the visitor was.
 */
let pathToOpenAtTop: string | null = null;

export function NavLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href={href}
      onNavigate={() => {
        if (href.includes("#")) return;
        if (href === pathname) window.scrollTo(0, 0);
        else pathToOpenAtTop = href;
      }}
    />
  );
}

/** Used once per page, by the navigation. */
export function useOpenAtTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (pathToOpenAtTop === pathname) window.scrollTo(0, 0);
    pathToOpenAtTop = null;
  }, [pathname]);
}

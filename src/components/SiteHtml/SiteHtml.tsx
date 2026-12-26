import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import "@/styles/tokens.css";
import "@/styles/grid.css";
import { VisitCounter } from "@/components/VisitCounter/VisitCounter";
import type { Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";

const inter = Inter({
  variable: "--font-family-base",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

// Only a few short lines are italic, all below the fold: not worth waiting for.
const interItalic = Inter({
  variable: "--font-family-italic",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: "italic",
  preload: false,
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mickey Aipassa — Product Designer",
  description: "Portfolio of product designer Mickey Aipassa",
};

export const siteViewport: Viewport = {
  themeColor: "#36383e",
  colorScheme: "dark",
};

/** The document around every page. Each language has its own root layout that renders it. */
export function SiteHtml({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${interItalic.variable}`}>
      <body>
        <div className="site">{children}</div>
        <VisitCounter />
      </body>
    </html>
  );
}

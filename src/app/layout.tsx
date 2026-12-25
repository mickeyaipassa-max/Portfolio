import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/styles/tokens.css";
import "@/styles/grid.css";
import { CookieNotice } from "@/components/CookieNotice/CookieNotice";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mickey Aipassa — Product Designer",
  description: "Portfolio of product designer Mickey Aipassa",
};

export const viewport: Viewport = {
  themeColor: "#36383e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interItalic.variable}`}>
      <body>
        <div className="site">{children}</div>
        <CookieNotice />
      </body>
    </html>
  );
}

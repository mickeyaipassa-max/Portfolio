import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/styles/tokens.css";
import "@/styles/grid.css";
import { SITE_URL } from "@/lib/seo";

const inter = Inter({
  variable: "--font-family-base",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mickey Aipassa",
  description: "Portfolio of Mickey Aipassa",
};

export const viewport: Viewport = {
  themeColor: "#36383e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div className="site">{children}</div>
      </body>
    </html>
  );
}

import type { ReactNode } from "react";
import { SiteHtml, siteMetadata, siteViewport } from "@/components/SiteHtml/SiteHtml";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteHtml lang="en">{children}</SiteHtml>;
}

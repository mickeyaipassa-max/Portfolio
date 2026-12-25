import type { ReactNode } from "react";
import { SiteHtml, siteMetadata, siteViewport } from "@/components/SiteHtml/SiteHtml";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function DutchLayout({ children }: { children: ReactNode }) {
  return <SiteHtml lang="nl">{children}</SiteHtml>;
}

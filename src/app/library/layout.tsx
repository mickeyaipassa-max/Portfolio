import type { Metadata } from "next";

// The component library is for building the site, not for visitors.
export const metadata: Metadata = {
  title: "Component library — Mickey Aipassa",
  robots: { index: false, follow: false },
};

export default function LibraryLayout({ children }: LayoutProps<"/library">) {
  return children;
}

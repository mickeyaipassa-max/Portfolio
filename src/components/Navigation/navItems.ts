import type { Lang, PageKey } from "@/lib/i18n";

/** The links in the menu and the footer. */
export const NAV_ITEMS = [
  { page: "latest-work", icon: "/nav/feather.svg", label: { en: "Latest work", nl: "Recent werk" } },
  { page: "about", icon: "/nav/smile.svg", label: { en: "About me", nl: "Over mij" } },
  { page: "expertises", icon: "/nav/award.svg", label: { en: "Expertises", nl: "Expertises" } },
  { page: "contact", icon: "/nav/message-circle.svg", label: { en: "Contact", nl: "Contact" } },
] as const satisfies { page: PageKey; icon: string; label: Record<Lang, string> }[];

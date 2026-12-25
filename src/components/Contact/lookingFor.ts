import type { Lang } from "@/lib/i18n";

/** The invitation on the Expertises and the Contact page; `accent` is the word in colour. */
export const LOOKING_FOR: Record<Lang, { eyebrow: string; title: string; accent: string; body: string }> = {
  en: {
    eyebrow: "Let’s work together",
    title: "Looking for a product designer who turns ideas into",
    accent: "impact?",
    body: "I'm open to new opportunities, from full-time roles to freelance projects. Let's connect and explore how I can help your team.",
  },
  nl: {
    eyebrow: "Laten we samenwerken",
    title: "Op zoek naar een product designer die van ideeën",
    accent: "impact maakt?",
    body: "Ik sta open voor nieuwe kansen, van een vaste baan tot freelance opdrachten. Neem contact op, dan kijken we samen hoe ik je team kan helpen.",
  },
};

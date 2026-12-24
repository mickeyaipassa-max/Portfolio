import type { Project } from "./ProductCardGroup";

// The three cases shown on Home and on the Latest work page.
export const PROJECTS: [Project, Project, Project] = [
  {
    client: "a.s.r. Nederland",
    title: "Generic purchase flow",
    discipline: "Ux & Ui Design",
    href: "/caseasr",
    mediaSrc: "/product-cards/asr-purchase-flow.webp",
    mediaAlt: "Two screens of the redesigned insurance application flow",
    mediaFit: "contain",
  },
  {
    client: "RocketSourcers",
    title: "New website",
    discipline: "Ux, Ui & Visual Design",
    href: "#",
    mediaSrc: "/product-cards/rocketsourcers.webp",
    mediaAlt: "RocketSourcers project",
  },
  {
    client: "Lotus Cars",
    title: "Digital campaign",
    discipline: "Ux, Ui & Visual Design",
    href: "#",
    mediaSrc: "/product-cards/lotus-cars.webp",
    mediaAlt: "Lotus Cars project",
    mediaBleed: true,
  },
];

// The AI workflow case: the 4th project, shown on its own row on Latest work
// (with the loop drawing instead of the image).
export const AI_PROJECT: Project = {
  client: "a.s.r. Nederland",
  title: "AI-powered UX workflow",
  discipline: "AI, UX & Design System",
  href: "/ai-workflow",
  mediaSrc: "/product-cards/ai-workflow.webp",
  mediaAlt:
    "The loop Understand, Design, Build, Validate around real components from the a.s.r. Design System",
};

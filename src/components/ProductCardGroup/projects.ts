import type { Project } from "./ProductCardGroup";

// The three cases shown on Home and on the Latest work page.
export const PROJECTS: [Project, Project, Project] = [
  {
    client: "a.s.r. Nederland",
    title: "Generic purchase flow",
    discipline: "Ux & Ui Design",
    href: "/caseasr",
    mediaSrc: "/product-cards/asr-nederland.webp",
    mediaAlt: "a.s.r. Nederland project",
    mediaFit: "contain",
  },
  {
    client: "RocketSourcers",
    title: "Public sector campaign",
    discipline: "Ux, Ui & Campaign Design",
    href: "/rocketsourcers",
    mediaSrc: "/product-cards/rocketsourcers.webp",
    mediaAlt: "RocketSourcers project",
  },
  {
    client: "Lotus Cars",
    title: "Digital campaign",
    discipline: "Ux, Ui & Visual Design",
    href: "/lotuscars",
    mediaSrc: "/product-cards/lotus-cars.webp",
    mediaAlt: "Lotus Cars project",
    mediaBleed: true,
  },
];

// The AI workflow case: the 4th project, shown on its own row on Latest work
// with the image from the hero of the case.
export const AI_PROJECT: Project = {
  client: "a.s.r. Nederland",
  title: "AI-powered UX workflow",
  discipline: "AI, UX & Design System",
  href: "/ai-workflow",
  mediaSrc: "/ai-workflow/sketch-to-component.webp",
  mediaAlt: "A paper sketch of a form that turns into a real interface component",
};

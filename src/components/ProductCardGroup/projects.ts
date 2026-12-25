import type { Project } from "./ProductCardGroup";

// The first three cases on the Latest work page.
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
    mediaSrc: "/rocketsourcers/slide-1.webp",
    mediaAlt: "RocketSourcers ad: “Jullie volgende vacature hoeft niet bij nul te beginnen” (your next vacancy does not have to start from zero)",
    mediaFrame: true,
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

// The three cases on Home: the AI workflow takes the place of the purchase flow.
export const HOME_PROJECTS: [Project, Project, Project] = [
  { ...AI_PROJECT, mediaFit: "contain" },
  PROJECTS[1],
  PROJECTS[2],
];

// Two more a.s.r. cases, next to each other at the end of Latest work.
export const HELP_PROJECT: Project = {
  client: "a.s.r. Nederland",
  title: "AI chat as contextual help",
  discipline: "Ux, Ui & Conversation Design",
  href: "/contextual-help",
  mediaSrc: "/contextual-help/chat-3d-tag.webp",
  mediaAlt: "The question “Hulp nodig met kiezen?” (need help choosing?) as a 3D tag on the edge of the AI chat it opens",
};

export const ADMINISTRATOR_PROJECT: Project = {
  client: "a.s.r. Nederland",
  title: "Sign-up flow for administrators",
  discipline: "Ux, Ui & Form Design",
  href: "/acting-for-others",
  mediaSrc: "/acting-for-others/hero-1.webp",
  mediaAlt: "The first step of the sign-up form for administrators",
};

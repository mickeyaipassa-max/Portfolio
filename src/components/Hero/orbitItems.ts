/*
 * The work that circles around Mickey. Three orbits at different heights; every
 * item has a place in it (degrees, 0 is in front) on wide screens, and on
 * narrow ones where there is room for fewer.
 * Sizes are design pixels of the 1440 board.
 */

type Orbit = "high" | "middle" | "low";
type Place = { orbit: Orbit; angle: number };

export type OrbitItem = {
  label: string;
  href: string;
  src: string;
  /** Size of the glass card. */
  width: number;
  height: number;
  /** A cut-out image that sticks out of the glass, instead of filling it. */
  cutOut?: { width: number; offset: number; naturalWidth: number; naturalHeight: number };
  wide: Place;
  narrow?: Place;
};

export const ORBIT_ITEMS: OrbitItem[] = [
  {
    label: "AI workflow: a sketch that turns into a component",
    href: "/ai-workflow",
    src: "/ai-workflow/sketch-to-component.webp",
    width: 186,
    height: 150,
    cutOut: { width: 236, offset: -26, naturalWidth: 969, naturalHeight: 767 },
    wide: { orbit: "high", angle: 0 },
    narrow: { orbit: "high", angle: 0 },
  },
  {
    label: "Lotus Cars: event website on a phone",
    href: "/lotuscars",
    src: "/lotus/rsvp.webp",
    width: 158,
    height: 196,
    cutOut: { width: 122, offset: -22, naturalWidth: 532, naturalHeight: 1079 },
    wide: { orbit: "high", angle: 90 },
    narrow: { orbit: "high", angle: 120 },
  },
  {
    label: "AI workflow: the AI teammate",
    href: "/ai-workflow",
    src: "/ai-workflow/ai-robot.webp",
    width: 168,
    height: 146,
    cutOut: { width: 196, offset: -34, naturalWidth: 1024, naturalHeight: 891 },
    wide: { orbit: "high", angle: 180 },
    narrow: { orbit: "high", angle: 240 },
  },
  {
    label: "a.s.r.: AI chat that helps you choose your car insurance",
    href: "/contextual-help",
    src: "/hero/ai-chat.webp",
    width: 186,
    height: 214,
    wide: { orbit: "high", angle: 270 },
    narrow: { orbit: "middle", angle: 40 },
  },
  {
    label: "RocketSourcers: campaign post",
    href: "/rocketsourcers",
    src: "/rocketsourcers/slide-1.webp",
    width: 164,
    height: 202,
    wide: { orbit: "middle", angle: 30 },
    narrow: { orbit: "middle", angle: 160 },
  },
  {
    label: "a.s.r.: sign-up flow for administrators",
    href: "/acting-for-others",
    src: "/hero/sign-up-flow.webp",
    width: 132,
    height: 248,
    wide: { orbit: "middle", angle: 120 },
    narrow: { orbit: "middle", angle: 280 },
  },
  {
    label: "Lotus Cars: digital invitation",
    href: "/lotuscars",
    src: "/lotus/preview-invitation.webp",
    width: 196,
    height: 184,
    wide: { orbit: "middle", angle: 210 },
  },
  {
    label: "AI workflow: Toggle Card, from blueprint to component",
    href: "/ai-workflow",
    src: "/ai-workflow/toggle-card-film.webp",
    width: 240,
    height: 142,
    wide: { orbit: "middle", angle: 300 },
  },
  {
    label: "Lotus Cars: event website on every screen",
    href: "/lotuscars",
    src: "/lotus/devices.webp",
    width: 214,
    height: 142,
    cutOut: { width: 290, offset: 6, naturalWidth: 2400, naturalHeight: 1125 },
    wide: { orbit: "low", angle: 60 },
    narrow: { orbit: "low", angle: 200 },
  },
  {
    label: "a.s.r.: insurance purchase flow",
    href: "/caseasr",
    src: "/case-asr/hero-main.webp",
    width: 214,
    height: 172,
    wide: { orbit: "low", angle: 150 },
    narrow: { orbit: "low", angle: 320 },
  },
  {
    label: "AI workflow: design system building blocks",
    href: "/ai-workflow",
    src: "/ai-workflow/blocks.webp",
    width: 182,
    height: 132,
    cutOut: { width: 222, offset: -30, naturalWidth: 917, naturalHeight: 587 },
    wide: { orbit: "low", angle: 240 },
  },
  {
    label: "RocketSourcers: landing page",
    href: "/rocketsourcers",
    src: "/rocketsourcers/page-desktop.webp",
    width: 250,
    height: 162,
    wide: { orbit: "low", angle: 330 },
    narrow: { orbit: "low", angle: 80 },
  },
];

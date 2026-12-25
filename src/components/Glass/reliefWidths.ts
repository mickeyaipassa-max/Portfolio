/*
 * Display width of each relief image per viewport, as on the design boards.
 * The files are public/relief/<name>-<viewport>.svg; every file has 7% of its
 * width as padding on all sides, so the soft shadow is not cut off.
 */
export const RELIEF_WIDTHS = {
  "name": { xs: 342, s: 536, m: 772, l: 1000, xl: 1200, xxl: 1600 },
  "hi": { xs: 342, s: 428, m: 626, l: 400, xl: 480, xxl: 564 },
  "i-love-to": { xs: 288, s: 451, m: 180, l: 190, xl: 250, xxl: 301 },
  "ik-ben": { xs: 342, s: 428, m: 626, l: 400, xl: 480, xxl: 564 },
  "ik-hou-van": { xs: 218, s: 342, m: 180, l: 190, xl: 250, xxl: 301 },
  "about": { xs: 342, s: 460, m: 410, l: 560, xl: 640, xxl: 820 },
  "expertises": { xs: 328, s: 517, m: 764, l: 833, xl: 997, xxl: 1332 },
  "contact": { xs: 266, s: 420, m: 619, l: 676, xl: 809, xxl: 1080 },
  "latest-work": { xs: 334, s: 519, m: 749, l: 979, xl: 1172, xxl: 1565 },
  "insurance": { xs: 229, s: 361, m: 295, l: 397, xl: 469, xxl: 614 },
  "purchase-flow": { xs: 337, s: 532, m: 434, l: 585, xl: 691, xxl: 904 },
  "ai-powered-ux": { xs: 323, s: 509, m: 416, l: 560, xl: 662, xxl: 866 },
  "workflow": { xs: 238, s: 375, m: 306, l: 413, xl: 488, xxl: 638 },
  "lotus-cars": { xs: 331, s: 520, m: 318, l: 426, xl: 514, xxl: 689 },
  "rocketsourcers": { xs: 320, s: 440, m: 380, l: 450, xl: 540, xxl: 720 },
} as const;

export type ReliefName = keyof typeof RELIEF_WIDTHS;

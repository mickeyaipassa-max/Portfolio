import type { CSSProperties } from "react";
import { Glass, Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Lang } from "@/lib/i18n";
import styles from "./LogoCarousel.module.css";

// Sizes in design pixels at the widest viewport; the CSS scales them down.
const LOGOS = [
  { src: "/logos/openbaar-ministerie.png", alt: "Openbaar Ministerie", width: 72, height: 72 },
  { src: "/logos/lotus.svg", alt: "Lotus Cars", width: 148, height: 28 },
  { src: "/logos/asr-light.svg", alt: "a.s.r.", width: 114, height: 55 },
  { src: "/logos/freshcotton.svg", alt: "freshcotton", width: 162, height: 27 },
  { src: "/logos/rocketsourcers.svg", alt: "RocketSourcers", width: 170, height: 25 },
  { src: "/logos/knaap.svg", alt: "KNAAP", width: 161, height: 22 },
];

export function LogoCarousel({ lang }: { lang: Lang }) {
  return (
    <div className={styles.section}>
      <Halo left="10%" top="40px" width="80%" height="340px" strength={0.28} />
      <SectionHeading>{lang === "nl" ? "Gewerkt voor" : "Worked for"}</SectionHeading>
      <ul data-reveal-children className={styles.logos}>
        {LOGOS.map((logo) => (
          <Glass key={logo.alt} as="li" layers={0} radius={60} className={styles.pill}>
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG logos, turned white in CSS */}
            <img
              src={logo.src}
              alt={logo.alt}
              className={styles.logo}
              style={{ "--w": logo.width, "--h": logo.height } as CSSProperties}
            />
          </Glass>
        ))}
      </ul>
    </div>
  );
}

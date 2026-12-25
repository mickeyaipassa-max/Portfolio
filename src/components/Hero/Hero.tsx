import type { CSSProperties } from "react";
import Image from "next/image";
import { Halo } from "@/components/Glass/Glass";
import { SeatedPhoto, SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import { Tag } from "@/components/Tag/Tag";
import type { Lang } from "@/lib/i18n";
import { OrbitMotion } from "./OrbitMotion";
import { ORBIT_ITEMS, type OrbitItem } from "./orbitItems";
import styles from "./Hero.module.css";

const TEXT: Record<Lang, { tagline: string; skills: string[] }> = {
  en: {
    tagline: "“I design digital products from complex journeys to validated experiences.”",
    skills: ["Ux & Ui design", "Product design", "AI-Driven"],
  },
  nl: {
    tagline: "“Ik ontwerp digitale producten, van complexe klantreis tot ervaring die zich bewijst.”",
    skills: ["UX- & UI-design", "Product design", "AI-gedreven"],
  },
};

function OrbitCard({ item }: { item: OrbitItem }) {
  const { src, width, height, cutOut, wide, narrow } = item;
  const place = narrow ?? wide;
  const style = {
    "--w": width,
    "--h": height,
    "--narrow-base": `var(--${place.orbit})`,
    "--narrow-time": `var(--${place.orbit}-time)`,
    "--narrow-angle": `${place.angle}deg`,
    "--wide-base": `var(--${wide.orbit})`,
    "--wide-time": `var(--${wide.orbit}-time)`,
    "--wide-angle": `${wide.angle}deg`,
  } as CSSProperties;

  // Only what every screen shows is loaded right away, after the photo of
  // Mickey; the rest is lazy, so phones never download it.
  const load = narrow
    ? ({ loading: "eager", fetchPriority: "low" } as const)
    : ({ loading: "lazy" } as const);

  return (
    <div
      aria-hidden="true"
      className={`${styles.item}${narrow ? "" : ` ${styles.wideOnly}`}`}
      style={style}
    >
      <span className={styles.glass}>
        {!cutOut && (
          <span className={styles.screen}>
            <Image src={src} alt="" fill sizes="(min-width: 600px) 340px, 200px" {...load} />
          </span>
        )}
      </span>
      {cutOut && (
        <Image
          src={src}
          alt=""
          width={cutOut.naturalWidth}
          height={cutOut.naturalHeight}
          sizes="(min-width: 600px) 340px, 200px"
          {...load}
          className={styles.cutOut}
          style={{ "--image-w": cutOut.width, "--image-y": cutOut.offset } as CSSProperties}
        />
      )}
    </div>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  return (
    <header className={styles.hero}>
      {/* The first name in the wall is an image; this one is for screen readers and search engines. */}
      <h1 className="sr-only">Mickey Aipassa</h1>
      <div className={`grid-container ${styles.intro}`}>
        <p className={styles.tagline}>{TEXT[lang].tagline}</p>
        <ul className={styles.skills}>
          {TEXT[lang].skills.map((skill) => (
            <li key={skill}>
              <Tag type="secondary" size="m">
                {skill}
              </Tag>
            </li>
          ))}
        </ul>
      </div>
      <OrbitMotion>
        <Halo left="8%" top="-30%" width="84%" height="125%" strength={0.42} />
        <div aria-hidden="true" className={styles.vignette} />
        <div aria-hidden="true" className={styles.room} />
        <Image
          src="/hero/mickey-wall.webp"
          alt=""
          width={2720}
          height={760}
          sizes="95vw"
          loading="eager"
          className={styles.name}
        />
        <div aria-hidden="true" className={styles.glow} />
        <SeatedPortrait lang={lang} photo={false} className={styles.shadows} />
        <div className={styles.space}>
          <div className={styles.ring}>
            <div className={styles.person}>
              <SeatedPhoto lang={lang} src="/hero/seated-soft.webp" />
            </div>
            {ORBIT_ITEMS.map((item) => (
              <OrbitCard key={item.src} item={item} />
            ))}
          </div>
        </div>
      </OrbitMotion>
    </header>
  );
}

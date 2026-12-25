import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Halo } from "@/components/Glass/Glass";
import { SeatedPhoto, SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import { Tag } from "@/components/Tag/Tag";
import { OrbitMotion } from "./OrbitMotion";
import { ORBIT_ITEMS, type OrbitItem } from "./orbitItems";
import styles from "./Hero.module.css";

const SKILLS = ["Ux & Ui design", "Product design", "AI-Driven"];

/** A trail of light along an orbit: one half behind Mickey, one in front. */
function Trail({ className }: { className: string }) {
  return (
    <>
      <span aria-hidden="true" className={`${styles.trail} ${styles.back} ${className}`}>
        <i />
      </span>
      <span aria-hidden="true" className={`${styles.trail} ${styles.front} ${className}`}>
        <i />
      </span>
    </>
  );
}

function OrbitCard({ item }: { item: OrbitItem }) {
  const { label, href, src, width, height, cutOut, wide, narrow } = item;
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

  // Only what every screen shows is loaded right away; the rest is lazy, so
  // phones never download it.
  const loading = narrow ? "eager" : "lazy";

  return (
    <Link
      href={href}
      aria-label={label}
      className={`${styles.item}${narrow ? "" : ` ${styles.wideOnly}`}`}
      style={style}
    >
      <span className={styles.glass}>
        {!cutOut && (
          <span className={styles.screen}>
            <Image src={src} alt="" fill sizes="(min-width: 600px) 340px, 200px" loading={loading} />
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
          loading={loading}
          className={styles.cutOut}
          style={{ "--image-w": cutOut.width, "--image-y": cutOut.offset } as CSSProperties}
        />
      )}
    </Link>
  );
}

export function Hero() {
  return (
    <header className={styles.hero}>
      {/* The portrait says it all; the name stays for screen readers and search engines. */}
      <h1 className="sr-only">Mickey Aipassa</h1>
      <div className={`grid-container ${styles.intro}`}>
        <p className={styles.tagline}>
          &ldquo;I design digital products from complex journeys to validated experiences.&rdquo;
        </p>
        <ul className={styles.skills}>
          {SKILLS.map((skill) => (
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
        <SeatedPortrait photo={false} className={styles.shadows} />
        <div className={styles.space}>
          <div className={styles.ring}>
            <div className={styles.person}>
              <SeatedPhoto />
            </div>
            <Trail className={styles.blue} />
            <Trail className={styles.warm} />
            {ORBIT_ITEMS.map((item) => (
              <OrbitCard key={item.src} item={item} />
            ))}
          </div>
        </div>
      </OrbitMotion>
    </header>
  );
}

import { Fragment } from "react";
import Image from "next/image";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ProductCardGroup } from "@/components/ProductCardGroup/ProductCardGroup";
import { allProjects } from "@/components/ProductCardGroup/projects";
import type { Lang } from "@/lib/i18n";
import styles from "./LatestWorkHero.module.css";

export function LatestWorkHero({ lang }: { lang: Lang }) {
  const { row, ai, help, administrator, fotoreis, sticky } = allProjects(lang);

  return (
    <div className={`grid-container ${styles.hero}`}>
      <Halo left="30%" top="0px" width="70%" height="900px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <Halo left="18%" top="600px" width="70%" height="900px" strength={0.32} />
      <Headline
        lines={[
          <Fragment key="title">
            {lang === "nl" ? "Recent" : "Latest"} <Accent>{lang === "nl" ? "werk" : "work"}</Accent>
          </Fragment>,
        ]}
      />
      <div className={styles.projects}>
        <ProductCardGroup lang={lang} projects={row} headingLevel="h2" />
        {/* The 4th project has a row of its own from 900px up. */}
        <div data-reveal className={styles.row}>
          <ProductCard
            {...ai}
            lang={lang}
            fill
            wide
            glow
            headingLevel="h2"
            media={
              <Image
                src={ai.mediaSrc}
                alt={ai.mediaAlt}
                width={969}
                height={767}
                sizes="(min-width: 1800px) 560px, (min-width: 1200px) 430px, (min-width: 900px) 300px, 90vw"
                className={styles.sketch}
              />
            }
          />
        </div>
        <div data-reveal-children className={styles.pair}>
          {[help, administrator].map((project) => (
            <ProductCard
              key={project.href}
              lang={lang}
              {...project}
              fill
              headingLevel="h2"
              media={
                <div className={styles.pairMedia}>
                  <Image
                    src={project.mediaSrc}
                    alt={project.mediaAlt}
                    fill
                    sizes="(min-width: 1800px) 740px, (min-width: 1440px) 540px, (min-width: 1200px) 450px, (min-width: 900px) 350px, 90vw"
                    className={project === help ? styles.cutOut : styles.screen}
                  />
                </div>
              }
            />
          ))}
        </div>
        <div data-reveal className={styles.row}>
          <ProductCard
            {...fotoreis}
            lang={lang}
            fill
            wide
            glow
            headingLevel="h2"
            media={
              <Image
                src={fotoreis.mediaSrc}
                alt={fotoreis.mediaAlt}
                width={1454}
                height={1150}
                sizes="(min-width: 1800px) 560px, (min-width: 1200px) 430px, (min-width: 900px) 300px, 90vw"
                className={styles.photo}
              />
            }
          />
        </div>
        <div data-reveal className={styles.row}>
          <ProductCard
            {...sticky}
            lang={lang}
            fill
            wide
            glow
            headingLevel="h2"
            media={
              <div className={styles.phone}>
                <Image
                  src={sticky.mediaSrc}
                  alt={sticky.mediaAlt}
                  width={951}
                  height={1453}
                  sizes="(min-width: 1800px) 480px, (min-width: 1200px) 370px, (min-width: 900px) 260px, 78vw"
                />
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}

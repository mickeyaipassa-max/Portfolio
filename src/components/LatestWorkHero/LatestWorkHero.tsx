import { Fragment } from "react";
import Image from "next/image";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ProductCardGroup } from "@/components/ProductCardGroup/ProductCardGroup";
import {
  ADMINISTRATOR_PROJECT,
  AI_PROJECT,
  HELP_PROJECT,
  PROJECTS,
} from "@/components/ProductCardGroup/projects";
import styles from "./LatestWorkHero.module.css";

export function LatestWorkHero() {
  return (
    <div className={`grid-container ${styles.hero}`}>
      <Halo left="30%" top="0px" width="70%" height="900px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <Halo left="18%" top="600px" width="70%" height="900px" strength={0.32} />
      <Headline
        lines={[
          <Fragment key="title">
            Latest <Accent>work</Accent>
          </Fragment>,
        ]}
      />
      <div className={styles.projects}>
        <ProductCardGroup projects={PROJECTS} headingLevel="h2" />
        {/* The 4th project has a row of its own from 900px up. */}
        <div data-reveal className={styles.row}>
          <ProductCard
            {...AI_PROJECT}
            fill
            wide
            glow
            headingLevel="h2"
            media={
              <Image
                src={AI_PROJECT.mediaSrc}
                alt={AI_PROJECT.mediaAlt}
                width={969}
                height={767}
                sizes="(min-width: 1800px) 560px, (min-width: 1200px) 430px, (min-width: 900px) 300px, 90vw"
                className={styles.sketch}
              />
            }
          />
        </div>
        <div data-reveal-children className={styles.pair}>
          {[HELP_PROJECT, ADMINISTRATOR_PROJECT].map((project) => (
            <ProductCard
              key={project.href}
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
                    className={project === HELP_PROJECT ? styles.cutOut : styles.screen}
                  />
                </div>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

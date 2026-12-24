import { Halo } from "@/components/Glass/Glass";
import { Relief } from "@/components/Glass/Relief";
import { LoopDrawing } from "@/components/LoopDrawing/LoopDrawing";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ProductCardGroup } from "@/components/ProductCardGroup/ProductCardGroup";
import { AI_PROJECT, PROJECTS } from "@/components/ProductCardGroup/projects";
import styles from "./LatestWorkHero.module.css";

export function LatestWorkHero() {
  return (
    <div className={`grid-container ${styles.hero}`}>
      <Halo left="30%" top="0px" width="70%" height="900px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <Halo left="18%" top="600px" width="70%" height="900px" strength={0.32} />
      <h1>
        <Relief name="latest-work" alt="Latest work" eager />
      </h1>
      <div className={styles.projects}>
        <ProductCardGroup projects={PROJECTS} headingLevel="h2" />
        {/* The 4th project has a row of its own from 900px up. */}
        <div data-reveal className={styles.row}>
          <ProductCard {...AI_PROJECT} fill wide glow headingLevel="h2" media={<LoopDrawing />} />
        </div>
      </div>
    </div>
  );
}

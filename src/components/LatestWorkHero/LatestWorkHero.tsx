import { Fragment } from "react";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { allProjects } from "@/components/ProductCardGroup/projects";
import type { Lang } from "@/lib/i18n";
import styles from "./LatestWorkHero.module.css";

export function LatestWorkHero({ lang }: { lang: Lang }) {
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
      {/* All cases have the same standing card, whatever their number. */}
      <div data-reveal-children className={styles.projects}>
        {allProjects(lang).map((project) => (
          <ProductCard key={project.href} lang={lang} {...project} fill compact headingLevel="h2" />
        ))}
      </div>
    </div>
  );
}

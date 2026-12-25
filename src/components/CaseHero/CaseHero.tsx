import { Fragment } from "react";
import Image from "next/image";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseHero.module.css";

const texts = translator(NL);

export function CaseHero({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <header className={styles.hero}>
      <Halo left="35%" top="-40px" width="70%" height="800px" strength={0.34} />
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.text}>
        <p className={styles.eyebrow}>{lang === "nl" ? "Ontwerp van een" : "Design a generic"}</p>
        <Headline
          size="case"
          lines={
            lang === "nl"
              ? ["Generieke", <Accent key="flow">aankoopflow</Accent>]
              : [
                  "Insurance",
                  <Fragment key="flow">
                    <Accent>Purchase</Accent> Flow
                  </Fragment>,
                ]
          }
        />
        <p className={styles.subtitle}>
          {t("How I redesigned our application flow into a scalable, reusable experience, balancing user needs, business requirements and design system standards.")}
        </p>
      </div>

      <div className={styles.media}>
        <Image
          src="/case-asr/hero-main.webp"
          alt={t("The redesigned application process for an insurance")}
          width={924}
          height={724}
          sizes="(min-width: 1800px) 600px, (min-width: 1440px) 460px, 400px"
          className={styles.main}
          preload
        />
        <Image
          src="/case-asr/hero-secondary.webp"
          alt={t("Detail of the redesigned application process")}
          width={924}
          height={724}
          sizes="(min-width: 1800px) 320px, 240px"
          className={styles.secondary}
          preload
        />
      </div>
    </header>
  );
}

import { Eyebrow, Halo } from "@/components/Glass/Glass";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/caseasr";
import styles from "./CaseConclusion.module.css";

const texts = translator(NL);

export function CaseConclusion({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <div data-reveal className={styles.conclusion}>
      <Halo left="10%" top="-60px" width="80%" height="420px" strength={0.32} />
      <Eyebrow as="h2">{t("What we concluded")}</Eyebrow>
      <p className={styles.quote}>
        {t("“These weren’t isolated UX issues. Together, they pointed to a bigger problem: we needed to")}{" "}
        <span className={styles.accent}>{t("rethink the application journey as a system.")}</span>&rdquo;
      </p>
    </div>
  );
}

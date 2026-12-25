import { Halo } from "@/components/Glass/Glass";
import type { Lang } from "@/lib/i18n";
import styles from "./Quote.module.css";

const TEXT: Record<Lang, { quote: string; eyebrow: string }> = {
  en: {
    quote: "“I believe the best solutions emerge when different perspectives come together.”",
    eyebrow: "Better together",
  },
  nl: {
    quote: "“Ik geloof dat de beste oplossingen ontstaan als verschillende perspectieven samenkomen.”",
    eyebrow: "Samen beter",
  },
};

export function Quote({ lang }: { lang: Lang }) {
  return (
    <div data-reveal className={styles.quote}>
      <Halo left="10%" top="-80px" width="80%" height="340px" strength={0.36} />
      <p className={styles.text}>{TEXT[lang].quote}</p>
      <p className={styles.eyebrow}>{TEXT[lang].eyebrow}</p>
    </div>
  );
}

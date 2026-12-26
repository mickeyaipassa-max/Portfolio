import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Relief } from "@/components/Glass/Relief";
import { PORTRAIT_ALT } from "@/components/SeatedPortrait/SeatedPortrait";
import { pathTo, type Lang } from "@/lib/i18n";
import styles from "./AboutIntro.module.css";

const TEXT: Record<Lang, { lede: string; body: string; work: string; contact: string }> = {
  en: {
    lede: "I’m a Senior Product Designer who loves turning complex challenges into simple, meaningful experiences.",
    body: "I work across the full design process, from understanding journeys and shaping ideas to prototyping, validating and creating polished digital products. I enjoy working closely with others, challenging assumptions and using data and AI to explore better solutions.",
    work: "View my latest work",
    contact: "Contact me",
  },
  nl: {
    lede: "Ik ben Senior Product Designer. Het liefst maak ik van complexe vraagstukken eenvoudige ervaringen die ertoe doen.",
    body: "Ik ben betrokken bij het hele ontwerpproces: ik breng klantreizen in kaart, geef ideeën vorm, maak en valideer prototypes en werk digitale producten tot in de details uit. Daarbij werk ik graag nauw samen met anderen, stel ik aannames ter discussie en gebruik ik data en AI om betere oplossingen te vinden.",
    work: "Bekijk mijn werk",
    contact: "Neem contact op",
  },
};

export function AboutIntro({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <div data-reveal-children className={styles.intro}>
      <div className={styles.head}>
        <Relief
          name={lang === "nl" ? "ik-ben" : "hi"}
          alt={lang === "nl" ? "Ik ben Mickey" : "Hi, I’m Mickey"}
          fluid
          className={styles.word}
        />
        <div className={styles.photo}>
          <Image
            src="/glass/portrait.webp"
            alt={PORTRAIT_ALT[lang]}
            fill
            sizes="170px"
            className={styles.photoImage}
          />
        </div>
      </div>
      <div>
        <p className={styles.lede}>{text.lede}</p>
        <p className={styles.body}>{text.body}</p>
        <div className={styles.buttons}>
          <Button type="primary" size="m" href={pathTo("latest-work", lang)}>
            {text.work}
          </Button>
          <Button type="secondary" size="m" href={pathTo("contact", lang)}>
            {text.contact}
          </Button>
        </div>
      </div>
    </div>
  );
}

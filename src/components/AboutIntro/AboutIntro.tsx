import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { Relief } from "@/components/Glass/Relief";
import styles from "./AboutIntro.module.css";

const LEDE =
  "I’m a Senior Product Designer who loves turning complex challenges into simple, meaningful experiences.";
const BODY =
  "I work across the full design process, from understanding journeys and shaping ideas to prototyping, validating and creating polished digital products. I enjoy working closely with others, challenging assumptions and using data and AI to explore better solutions.";

export function AboutIntro() {
  return (
    <div data-reveal-children className={styles.intro}>
      <div className={styles.head}>
        <Relief name="hi" alt="Hi, I’m Mickey" fluid className={styles.word} />
        <div className={styles.photo}>
          <Image
            src="/glass/portrait.webp"
            alt="Portrait of Mickey Aipassa"
            fill
            sizes="170px"
            className={styles.photoImage}
          />
        </div>
      </div>
      <div>
        <p className={styles.lede}>{LEDE}</p>
        <p className={styles.body}>{BODY}</p>
        <div className={styles.buttons}>
          <Button type="primary" size="m" href="/latest-work">
            View my latest work
          </Button>
          <Button type="secondary" size="m" href="/contact">
            Contact me
          </Button>
        </div>
      </div>
    </div>
  );
}

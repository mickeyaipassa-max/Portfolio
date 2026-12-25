import { CONTACT_LABELS } from "@/components/Contact/Contact";
import { LOOKING_FOR } from "@/components/Contact/lookingFor";
import { Eyebrow, Glass, Halo, Icon, PillLayers } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
import type { Lang } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import styles from "./ContactHero.module.css";

const EMAIL = "Mickeyaipassa@hotmail.com";
const PHONE = "+31(0) 61 56 85 638";

// The Contact design shows the number in this notation; the link keeps the
// plain international number.
const PHONE_HREF = "tel:+31615685638";

function DetailRow({
  pill,
  icon,
  href,
  text,
}: {
  pill: string;
  icon: string;
  href: string;
  text: string;
}) {
  return (
    <a href={href} className={styles.detail}>
      <span className={styles.pill}>
        <PillLayers tone="primary" />
        {pill}
      </span>
      <span className={styles.detailItem}>
        <Icon src={`/contact/${icon}.svg`} size={22} className={styles.detailIcon} />
        {text}
      </span>
    </a>
  );
}

export function ContactHero({ lang }: { lang: Lang }) {
  const text = LOOKING_FOR[lang];
  return (
    <div className={`grid-container ${styles.hero}`}>
      <div className={styles.stage}>
        <Halo left="30%" top="0px" width="70%" height="800px" strength={0.38} />
        <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
        <Headline lines={[<Accent key="title">Contact</Accent>]} className={styles.word} />

        <div className={styles.photo}>
          <SeatedPortrait lang={lang} className={styles.person} />
        </div>

        <div className={styles.cols}>
          <div data-reveal-children className={styles.left}>
            <Glass className={styles.card}>
              <Eyebrow>{text.eyebrow}</Eyebrow>
              <h2 className={styles.title}>
                {text.title}{" "}
                <span className={styles.accent}>{text.accent}</span>
              </h2>
              <p className="body-text">{text.body}</p>
            </Glass>

            <Glass className={styles.card}>
              <Eyebrow as="h2">{lang === "nl" ? "Contactgegevens" : "Contact details"}</Eyebrow>
              <div className={styles.details}>
                <DetailRow pill={CONTACT_LABELS[lang].mail} icon="mail" href={`mailto:${EMAIL}`} text={EMAIL} />
                <DetailRow pill={CONTACT_LABELS[lang].call} icon="phone" href={PHONE_HREF} text={PHONE} />
              </div>
            </Glass>
          </div>

          <Glass reveal className={`${styles.card} ${styles.message}`}>
            <Eyebrow as="h2">{lang === "nl" ? "Stuur een bericht" : "Send a message"}</Eyebrow>
            <ContactForm lang={lang} />
          </Glass>
        </div>
      </div>
    </div>
  );
}

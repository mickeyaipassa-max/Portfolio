import { Eyebrow, Glass, Halo, Icon, PillLayers } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { SeatedPortrait } from "@/components/SeatedPortrait/SeatedPortrait";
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

export function ContactHero() {
  return (
    <div className={`grid-container ${styles.hero}`}>
      <div className={styles.stage}>
        <Halo left="30%" top="0px" width="70%" height="800px" strength={0.38} />
        <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
        <Headline lines={[<Accent key="title">Contact</Accent>]} className={styles.word} />

        <div className={styles.photo}>
          <SeatedPortrait className={styles.person} />
        </div>

        <div className={styles.cols}>
          <div data-reveal-children className={styles.left}>
            <Glass className={styles.card}>
              <Eyebrow>Let&rsquo;s work together</Eyebrow>
              <h2 className={styles.title}>
                Looking for a product designer who turns ideas into{" "}
                <span className={styles.accent}>impact?</span>
              </h2>
              <p className="body-text">
                I&apos;m open to new opportunities, from full-time roles to freelance projects.
                Let&apos;s connect and explore how I can help your team.
              </p>
            </Glass>

            <Glass className={styles.card}>
              <Eyebrow as="h2">Contact details</Eyebrow>
              <div className={styles.details}>
                <DetailRow pill="Mail me" icon="mail" href={`mailto:${EMAIL}`} text={EMAIL} />
                <DetailRow pill="Call me" icon="phone" href={PHONE_HREF} text={PHONE} />
              </div>
            </Glass>
          </div>

          <Glass reveal className={`${styles.card} ${styles.message}`}>
            <Eyebrow as="h2">Send a message</Eyebrow>
            <ContactForm />
          </Glass>
        </div>
      </div>
    </div>
  );
}

import { Glass, Halo, Icon, PillLayers } from "@/components/Glass/Glass";
import styles from "./Contact.module.css";

function Row({ href, label, icon, text }: { href: string; label: string; icon: string; text: string }) {
  return (
    <Glass as="a" href={href} layers={2} radius={19} className={styles.item}>
      <span className={styles.pill}>
        <PillLayers tone="primary" />
        {label}
      </span>
      <span className={styles.content}>
        <Icon src={icon} className={styles.icon} />
        {text}
      </span>
    </Glass>
  );
}

export function Contact({ phoneText = "+316 15 68 56 38" }: { phoneText?: string }) {
  return (
    <div className={styles.section}>
      <Halo left="0%" top="-50px" width="100%" height="420px" strength={0.4} />
      <div data-reveal>
        <Glass layers={2} radius={28} glow className={styles.panel}>
          <Row
            href="mailto:mickeyaipassa@hotmail.com"
            label="Mail me"
            icon="/contact/mail.svg"
            text="Mickeyaipassa@hotmail.com"
          />
          <Row href="tel:+31615685638" label="Call me" icon="/contact/phone.svg" text={phoneText} />
        </Glass>
      </div>
    </div>
  );
}

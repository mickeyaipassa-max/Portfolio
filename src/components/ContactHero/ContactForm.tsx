"use client";

import { Button } from "@/components/Button/Button";
import type { Lang } from "@/lib/i18n";
import styles from "./ContactHero.module.css";

const CONTACT_EMAIL = "mickeyaipassa@hotmail.com";

const TEXT = {
  en: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "Your email address",
    message: "Message",
    messagePlaceholder: "How can I help you?",
    send: "Send message",
    subjectFrom: "Message from",
    subject: "Message via your portfolio",
  },
  nl: {
    name: "Naam",
    namePlaceholder: "Je naam",
    email: "E-mail",
    emailPlaceholder: "Je e-mailadres",
    message: "Bericht",
    messagePlaceholder: "Waar kan ik je mee helpen?",
    send: "Verstuur bericht",
    subjectFrom: "Bericht van",
    subject: "Bericht via je portfolio",
  },
} satisfies Record<Lang, Record<string, string>>;

// There is no backend: sending opens the visitor's mail app with the message
// filled in.
export function ContactForm({ lang }: { lang: Lang }) {
  const text = TEXT[lang];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = name ? `${text.subjectFrom} ${name}` : text.subject;
    const body = `${message}\n\n${name}\n${email}`.trim();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{text.name}</span>
        <span className={styles.box}>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder={text.namePlaceholder}
            className={styles.input}
          />
        </span>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{text.email}</span>
        <span className={styles.box}>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={text.emailPlaceholder}
            className={styles.input}
          />
        </span>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{text.message}</span>
        <span className={styles.box}>
          <textarea
            name="message"
            placeholder={text.messagePlaceholder}
            className={`${styles.input} ${styles.textarea}`}
          />
        </span>
      </label>
      <div className={styles.submit}>
        <Button type="primary" size="s" submit>
          {text.send}
        </Button>
      </div>
    </form>
  );
}

"use client";

import { Button } from "@/components/Button/Button";
import styles from "./ContactHero.module.css";

const CONTACT_EMAIL = "mickeyaipassa@hotmail.com";

// There is no backend: sending opens the visitor's mail app with the message
// filled in.
export function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = name ? `Message from ${name}` : "Message via your portfolio";
    const body = `${message}\n\n${name}\n${email}`.trim();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Name</span>
        <span className={styles.box}>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={styles.input}
          />
        </span>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Email</span>
        <span className={styles.box}>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Your email address"
            className={styles.input}
          />
        </span>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Message</span>
        <span className={styles.box}>
          <textarea
            name="message"
            placeholder="How can I help you?"
            className={`${styles.input} ${styles.textarea}`}
          />
        </span>
      </label>
      <div className={styles.submit}>
        <Button type="primary" size="s" submit>
          Send message
        </Button>
      </div>
    </form>
  );
}

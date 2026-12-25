import Image from "next/image";
import type { ReactNode } from "react";
import { MotionArea } from "@/components/AiWorkflow/Motion";
import { Footer } from "@/components/Footer/Footer";
import { Eyebrow, Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Navigation } from "@/components/Navigation/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CaseKit.module.css";

/* The parts that the cases Contextual Help and Acting for Others share. */

const NAV_HREFS = {
  "latest-work": "/latest-work",
  "about-me": "/about",
  expertises: "/expertises",
  contact: "/contact",
};

/** The page around a case: navigation, hero, facts, sections and footer. */
export function CasePage({
  hero,
  facts,
  children,
}: {
  hero: ReactNode;
  facts: ReactNode;
  children: ReactNode;
}) {
  return (
    <MotionArea className={styles.page}>
      <ScrollReveal>
        <Navigation hrefs={NAV_HREFS} />
        <div className={`grid-container ${styles.hero}`}>{hero}</div>
        <div className={`grid-container ${styles.factsRow}`}>{facts}</div>
        {children}
        <Footer hrefs={NAV_HREFS} />
      </ScrollReveal>
    </MotionArea>
  );
}

export function CaseSection({ children }: { children: ReactNode }) {
  return <section className="grid-container section">{children}</section>;
}

/** Text on the left, image on the right; below each other on small screens. */
export function CaseIntro({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  children: ReactNode;
}) {
  return (
    <header className={styles.intro}>
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.introText}>
        <p className={styles.introEyebrow}>{eyebrow}</p>
        {title}
        <p className={styles.introLine}>{text}</p>
      </div>
      {children}
    </header>
  );
}

export type CaseFact = { label: string; value: ReactNode };

export function CaseFactCards({ facts }: { facts: CaseFact[] }) {
  return (
    <ul aria-label="Facts" data-reveal-children className={styles.facts}>
      {facts.map(({ label, value }) => (
        <Glass as="li" key={label} radius={18} className={styles.fact}>
          <p className={styles.factLabel}>{label}</p>
          <p className={styles.factValue}>{value}</p>
        </Glass>
      ))}
    </ul>
  );
}

/** The thought behind the design, in one line. */
export function CaseIdea({ children }: { children: ReactNode }) {
  return (
    <div data-reveal className={styles.idea}>
      <Halo left="10%" top="-80px" width="80%" height="340px" strength={0.36} />
      <Eyebrow>The idea</Eyebrow>
      <p className={styles.ideaText}>{children}</p>
    </div>
  );
}

export type CaseNote = { icon: string; title: string; text: ReactNode };

/** Icon with a title and a line of text; `column` puts them below each other. */
export function CaseNotes({ notes, column = false }: { notes: CaseNote[]; column?: boolean }) {
  return (
    <ul data-reveal-children className={`${styles.notes}${column ? ` ${styles.notesColumn}` : ""}`}>
      {notes.map(({ icon, title, text }) => (
        <li key={title} className={styles.note}>
          <Tile icon={icon} className={styles.noteTile} />
          <div>
            <h3 className={styles.noteTitle}>{title}</h3>
            <p className={styles.noteText}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export type CaseImage = { src: string; alt: string; width: number; height: number };

/** Glass card with a title, a line of text and a piece of the interface. */
export function CaseImageCard({
  as,
  chip,
  title,
  text,
  image,
  strong = false,
}: {
  as?: "li" | "div";
  chip?: string;
  title: string;
  text: ReactNode;
  image: CaseImage;
  strong?: boolean;
}) {
  return (
    <Glass as={as} layers={strong ? 2 : 1} glow={strong} className={styles.imageCard}>
      {chip && <p className={styles.chip}>{chip}</p>}
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{text}</p>
      <Image
        {...image}
        alt={image.alt}
        sizes="(min-width: 1800px) 710px, (min-width: 1440px) 520px, (min-width: 1200px) 430px, (min-width: 900px) 340px, 90vw"
        className={styles.cardImage}
      />
    </Glass>
  );
}

/** Two columns from 900px up. */
export const casePairClass = styles.pair;

/** Numbered caption below an image. */
export function CaseCaption({ number, children }: { number: string; children: ReactNode }) {
  return (
    <figcaption className={styles.caption}>
      <span className={styles.captionNumber}>{number}</span>
      <span>{children}</span>
    </figcaption>
  );
}

export function CasePhone({
  image,
  sizes,
  className,
}: {
  image: CaseImage;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`${styles.phone}${className ? ` ${className}` : ""}`}>
      <Image {...image} alt={image.alt} sizes={sizes} />
    </div>
  );
}

/** A line of text next to two phones. */
export function CasePhones({
  title,
  text,
  phones,
}: {
  title: string;
  text: string[];
  phones: [CaseImage, CaseImage];
}) {
  return (
    <div className={styles.mobile}>
      <Halo left="30%" top="0" width="80%" height="100%" strength={0.3} />
      <div data-reveal>
        <h2 className={styles.heading}>{title}</h2>
        {text.map((line) => (
          <p key={line} className={`body-text ${styles.paragraph}`}>
            {line}
          </p>
        ))}
      </div>
      <div data-reveal-children className={styles.phones}>
        {phones.map((image) => (
          <CasePhone
            key={image.src}
            image={image}
            sizes="(min-width: 1800px) 340px, (min-width: 1440px) 270px, (min-width: 1200px) 230px, (min-width: 900px) 180px, (min-width: 600px) 230px, 44vw"
          />
        ))}
      </div>
    </div>
  );
}

/** The open questions at the end of a case. */
export function CaseQuestions({
  as: Heading = "h2",
  questions,
}: {
  as?: "h2" | "h3";
  questions: string[];
}) {
  return (
    <div data-reveal className={styles.questions}>
      <Heading className={Heading === "h2" ? styles.heading : styles.cardTitle}>
        What we want to learn
      </Heading>
      <ol>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>
    </div>
  );
}

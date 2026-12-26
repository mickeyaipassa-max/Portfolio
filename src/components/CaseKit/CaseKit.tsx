import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/Footer/Footer";
import { Eyebrow, Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Navigation } from "@/components/Navigation/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Tag } from "@/components/Tag/Tag";
import type { Lang, PageKey } from "@/lib/i18n";
import styles from "./CaseKit.module.css";

const TEXT: Record<Lang, { facts: string; idea: string; questions: string }> = {
  en: { facts: "Facts", idea: "The idea", questions: "What we want to learn" },
  nl: { facts: "Feiten", idea: "Het idee", questions: "Wat we nog willen weten" },
};

/* The parts that the cases Contextual Help, Acting for Others, Sticky CTA and Fotoreisshop share. */

/** The page around a case: navigation, hero, facts, sections and footer. */
export function CasePage({
  lang,
  page,
  backdrop,
  hero,
  facts,
  children,
}: {
  lang: Lang;
  page: PageKey;
  /** A picture behind the navigation and the hero, over the full width. */
  backdrop?: ReactNode;
  hero: ReactNode;
  facts: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      {backdrop}
      <ScrollReveal>
        <Navigation lang={lang} page={page} />
        <div className={`grid-container ${styles.hero}`}>{hero}</div>
        <div className={`grid-container ${styles.factsRow}`}>{facts}</div>
        {children}
        <Footer lang={lang} page={page} />
      </ScrollReveal>
    </div>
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

/** For the image of a 3D object in the hero: a shadow and a quiet movement. */
export const caseFloatClass = styles.float;

export type CaseFact = { label: string; value: ReactNode };

export function CaseFactCards({ lang, facts }: { lang: Lang; facts: CaseFact[] }) {
  return (
    <ul aria-label={TEXT[lang].facts} data-reveal-children className={styles.facts}>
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
export function CaseIdea({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <div data-reveal className={styles.idea}>
      <Halo left="10%" top="-80px" width="80%" height="340px" strength={0.36} />
      <Eyebrow>{TEXT[lang].idea}</Eyebrow>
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
  imageClassName,
  strong = false,
}: {
  as?: "li" | "div";
  chip?: string;
  title: string;
  text: ReactNode;
  image: CaseImage;
  imageClassName?: string;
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
        className={`${styles.cardImage}${imageClassName ? ` ${imageClassName}` : ""}`}
      />
    </Glass>
  );
}

/** Three cards next to each other from 900px up. */
export function CaseCards({ children }: { children: ReactNode }) {
  return (
    <ul data-reveal-children className={styles.cards}>
      {children}
    </ul>
  );
}

/** One of three: a drawing or an icon, a title and a line of text. */
export function CaseCard({
  sketch,
  icon,
  title,
  text,
  tone = "normal",
  children,
}: {
  sketch?: ReactNode;
  icon?: string;
  title: string;
  text: string;
  /** "strong": the option that was chosen. "quiet": the ones that were not. */
  tone?: "normal" | "strong" | "quiet";
  children?: ReactNode;
}) {
  const strong = tone === "strong";
  return (
    <Glass
      as="li"
      layers={strong ? 2 : 1}
      glow={strong}
      className={`${styles.card}${tone === "quiet" ? ` ${styles.quiet}` : ""}`}
    >
      {sketch}
      {icon && <Tile icon={icon} className={styles.cardTile} />}
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardLine}>{text}</p>
      {children}
    </Glass>
  );
}

/** A number on an image, or in front of its explanation. */
export function CaseMarker({ number, className, style }: { number: number; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden="true" className={`${styles.marker}${className ? ` ${className}` : ""}`} style={style}>
      {number}
    </span>
  );
}

/** What the numbers on an image stand for. */
export function CaseParts({ parts, className }: { parts: { title: string; text: string }[]; className?: string }) {
  return (
    <ol data-reveal-children className={`${styles.parts}${className ? ` ${className}` : ""}`}>
      {parts.map(({ title, text }, i) => (
        <li key={title}>
          <CaseMarker number={i + 1} />
          <div>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardLine}>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type CasePart = {
  title: string;
  text: string;
  /** Where the number sits on the image: on an edge, or at a place of its own. */
  marker: { top: string; left?: string; edge?: "left" | "right" };
};

/** An image with numbers on it, and what they stand for beside it. */
export function CaseAnatomy({
  image,
  imageClassName,
  tag,
  title,
  parts,
}: {
  image: CaseImage;
  imageClassName?: string;
  tag: string;
  title: string;
  parts: CasePart[];
}) {
  return (
    <div className={styles.anatomy}>
      <div data-reveal className={styles.anatomyImage}>
        <Image
          {...image}
          alt={image.alt}
          sizes="(min-width: 1800px) 560px, (min-width: 1440px) 430px, (min-width: 1200px) 370px, (min-width: 900px) 290px, (min-width: 600px) 420px, 82vw"
          className={imageClassName}
        />
        {parts.map(({ title: part, marker: { top, left, edge } }, i) => (
          <CaseMarker
            key={part}
            number={i + 1}
            className={edge === "right" ? styles.onRight : undefined}
            style={{ top, left }}
          />
        ))}
      </div>
      <div>
        <Tag type="primary" size="m">
          {tag}
        </Tag>
        <h2 className={`${styles.heading} ${styles.anatomyHeading}`}>{title}</h2>
        <CaseParts parts={parts} />
      </div>
    </div>
  );
}

/** The title of a section, where it is not centred. */
export const caseHeadingClass = styles.heading;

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
  lang,
  as: Heading = "h2",
  questions,
}: {
  lang: Lang;
  as?: "h2" | "h3";
  questions: string[];
}) {
  return (
    <div data-reveal className={styles.questions}>
      <Heading className={Heading === "h2" ? styles.heading : styles.cardTitle}>
        {TEXT[lang].questions}
      </Heading>
      <ol>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>
    </div>
  );
}

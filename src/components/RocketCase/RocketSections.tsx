import type { ReactNode } from "react";
import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { CasePanel } from "@/components/CasePanel/CasePanel";
import { Glass, Halo, Tile } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { pathTo, translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/rocketsourcers";
import styles from "./RocketSections.module.css";

const texts = translator(NL);

/** Both texts of every item of a list, in the language of the page. */
function translated(
  lang: Lang,
  items: readonly { title: keyof typeof NL; text: keyof typeof NL }[],
): Text[] {
  const t = texts(lang);
  return items.map(({ title, text }) => ({ title: t(title), text: t(text) }));
}

/* ───────── Shared ───────── */

const ICONS = "/rocketsourcers/icons";

type Text = { title: string; text: string };

/** Title with a line of text, used in every list on this page. */
function Item({ title, text }: Text) {
  return (
    <>
      <h3 className={styles.itemTitle}>{title}</h3>
      <p className={styles.itemText}>{text}</p>
    </>
  );
}

function SectionHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div data-reveal className={styles.sectionHead}>
      <h2 className={styles.heading}>{title}</h2>
      <p className="body-text">{children}</p>
    </div>
  );
}

/** List with a line above every item. */
function Lines({ items, className }: { items: Text[]; className?: string }) {
  return (
    <ul className={`${styles.lines}${className ? ` ${className}` : ""}`}>
      {items.map((item) => (
        <li key={item.title}>
          <Item {...item} />
        </li>
      ))}
    </ul>
  );
}

/** Glass card with an icon. `row`: icon next to the text until the cards sit side by side. */
function IconBox({ icon, title, text, row = false }: Text & { icon: string; row?: boolean }) {
  return (
    <Glass className={`${styles.box}${row ? ` ${styles.boxRow}` : ""}`}>
      <Tile icon={`${ICONS}/${icon}.svg`} />
      <div className={styles.boxText}>
        <Item title={title} text={text} />
      </div>
    </Glass>
  );
}

/** One screen of the page in a phone. */
function Phone({
  screen,
  alt,
  sizes,
  eager = false,
}: {
  screen: string;
  alt: string;
  sizes: string;
  /** Above the fold: load right away. */
  eager?: boolean;
}) {
  return (
    <div className={styles.phone}>
      <Image
        src={`/rocketsourcers/${screen}.webp`}
        alt={alt}
        width={620}
        height={1342}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}

/** One page of the LinkedIn document. */
function Slide({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return (
    <Image
      src={`/rocketsourcers/${name}.webp`}
      alt={alt}
      width={720}
      height={900}
      sizes={sizes}
      className={styles.slide}
    />
  );
}

/* ───────── Hero ───────── */

export function RocketHero({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <header className={styles.hero}>
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.heroText}>
        <p className={styles.heroEyebrow}>{t("Full campaign for")}</p>
        {/* One name, over two lines. */}
        <Headline lines={["Rocket", <Accent key="sourcers">Sourcers</Accent>]} />
        <div className={styles.heroSubtitle}>
          <p className={styles.heroLead}>{t("From LinkedIn feed to filled-in form")}</p>
          <p>
            {t("A landing page, two forms, SEO and GEO, and a LinkedIn ad. One story for recruiters in the Dutch public sector.")}
          </p>
        </div>
      </div>
      <div className={styles.heroMedia}>
        <Halo left="-10%" top="-10%" width="120%" height="120%" strength={0.3} tone="orange" />
        <div className={styles.browser}>
          <div aria-hidden="true" className={styles.browserBar}>
            <span />
            <span />
            <span />
          </div>
          <Image
            src="/rocketsourcers/page-desktop.webp"
            alt={t("Desktop page in white and orange. The headline says: your next vacancy does not have to start from zero. Seven people look and point at each other.")}
            width={1700}
            height={1062}
            sizes="(min-width: 1800px) 820px, (min-width: 1440px) 640px, (min-width: 1200px) 520px, (min-width: 900px) 366px, 92vw"
            preload
          />
        </div>
        <div className={styles.heroPhone}>
          <Phone
            screen="phone-hero"
            alt={t("The same page on a phone")}
            sizes="(min-width: 1800px) 176px, (min-width: 1440px) 138px, 116px"
            eager
          />
        </div>
      </div>
    </header>
  );
}

/* ───────── Facts ───────── */

const FACTS = [
  { label: "Role", value: "UX, UI & Campaign Design" },
  { label: "Client", value: "RocketSourcers" },
  { label: "Audience", value: "Public sector recruiters" },
  { label: "Period", value: "December 2026" },
] as const;

export function RocketFacts({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <section aria-label={t("Facts")} className={styles.facts}>
      <Glass reveal className={styles.factsCard}>
        <dl className={styles.factsList}>
          {FACTS.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt>{t(label)}</dt>
              <dd>{t(value)}</dd>
            </div>
          ))}
        </dl>
      </Glass>
    </section>
  );
}

/* ───────── Challenge ───────── */

const WAYS_IN = [
  {
    title: "Start on your own",
    text: "Get a free worksheet by email to map one group of roles.",
  },
  {
    title: "Talk to a sourcer",
    text: "Plan a call about the roles that are hard to fill.",
  },
] as const;

export function RocketChallenge({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="30%" top="-20px" width="70%" height="520px" strength={0.32} />
      <CasePanel>
        <div className={styles.challenge}>
          <div data-reveal>
            <h2 className={styles.heading}>{t("Every vacancy started from zero")}</h2>
            <p className={styles.challengeLead}>
              {t("Recruiters in government look for the same few specialists again and again. When a vacancy closes, the contacts they made often fade.")}
            </p>
            <p className="body-text">
              {t("RocketSourcers builds a talent pool that stays. That is hard to explain in one line, and the audience is small and busy.")}
            </p>
            <p className="body-text">
              {t("So the campaign had to do two things: name their problem in seconds, and make the next step feel small.")}
            </p>
          </div>
          <div className={styles.waysIn}>
            <Glass reveal className={styles.box}>
              <Item
                title={t("Two ways in")}
                text={t("Not everyone is ready to talk. That is why there are two next steps.")}
              />
              <Lines items={translated(lang, WAYS_IN)} className={styles.waysInList} />
            </Glass>
          </div>
        </div>
      </CasePanel>
    </>
  );
}

/* ───────── Route ───────── */

const ROUTE = [
  {
    icon: "document",
    title: "LinkedIn ad",
    text: "A document of six pages that people swipe through in their feed.",
  },
  {
    icon: "page",
    title: "Landing page",
    text: "The same words and pictures, so people know they are in the right place.",
  },
  {
    icon: "form",
    title: "Form",
    text: "Name, work email and organisation. The same three fields for both steps.",
  },
  {
    icon: "mail",
    title: "Follow-up",
    text: "The worksheet by email, or a call within two working days.",
  },
] as const;

export function RocketRoute({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="10%" top="60px" width="80%" height="460px" strength={0.32} />
      <SectionHead title={t("One story, from feed to form")}>
        {t("Every step picks up where the last one stopped. The headline in the ad is the headline on the page.")}
      </SectionHead>
      <ol data-reveal-children className={styles.route}>
        {ROUTE.map(({ icon, title, text }) => (
          <li key={title}>
            <IconBox icon={icon} title={t(title)} text={t(text)} row />
          </li>
        ))}
      </ol>
    </>
  );
}

/* ───────── Page ───────── */

const QUESTIONS = [
  {
    screen: "phone-segments",
    alt: "Phone with a card for central government, with four example roles",
    title: "Is this about us?",
    text: "Three cards: central government, municipalities and water boards.",
  },
  {
    screen: "phone-results",
    alt: "Phone with client results in white and orange on black",
    title: "Does it work?",
    text: "Client results, with the client named next to every figure.",
  },
  {
    screen: "phone-steps",
    alt: "Phone with step one and two of the way of working",
    title: "What do you do?",
    text: "The work in clear steps: what the sourcers do, what the team keeps doing.",
  },
  {
    screen: "phone-questions",
    alt: "Phone with a list of questions about talent sourcing",
    title: "What if…?",
    text: "Ten questions recruiters ask, answered in plain words.",
  },
  {
    screen: "phone-form",
    alt: "Phone with the worksheet form: name, work email and organisation",
    title: "What now?",
    text: "Two forms side by side on desktop, one after the other on a phone.",
  },
] as const;

export function RocketPage({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="5%" top="60px" width="90%" height="90%" strength={0.32} />
      <Halo left="0" top="200px" width="70%" height="600px" strength={0.14} tone="orange" />
      <SectionHead title={t("One page that answers one question at a time")}>
        {t("A visitor from LinkedIn does not know the company yet. The order of the page follows the questions in their head.")}
      </SectionHead>
      {/* Scrolls sideways below 1200px, so it can be reached with the keyboard. */}
      <div data-reveal role="group" aria-label={t("Five screens of the page")} tabIndex={0} className={styles.scroller}>
        <ul className={styles.screens}>
          {QUESTIONS.map(({ screen, alt, title, text }) => (
            <li key={screen}>
              <Phone
                screen={screen}
                alt={t(alt)}
                sizes="(min-width: 1800px) 272px, (min-width: 1440px) 211px, (min-width: 1200px) 172px, 220px"
              />
              <Item title={t(title)} text={t(text)} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ───────── Visual style ───────── */

const COLORS = [
  { name: "Orange", className: styles.orange },
  { name: "Deep orange", className: styles.deepOrange },
  { name: "Ink", className: styles.ink },
  { name: "Peach", className: styles.peach },
] as const;

const CHOICES = [
  {
    title: "Two-tone headlines",
    text: "Black names the problem, orange gives the answer. You get the story by reading only the headlines.",
  },
  {
    title: "A row of people",
    text: "The labels in the hero show how contact grows: from starting over to back in the picture.",
  },
  {
    title: "A rocket that takes off",
    text: "It picks up the name and points to the cards below.",
  },
  {
    title: "Readable buttons",
    text: "White on bright orange had a contrast of 2.98 to 1. A deeper orange brought it to at least 4.59.",
  },
] as const;

export function RocketStyle({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="-5%" top="40px" width="70%" height="700px" strength={0.16} tone="orange" />
      <Halo left="30%" top="-40px" width="75%" height="760px" strength={0.32} />
      <CasePanel>
        <div className={styles.style}>
          <div data-reveal>
            <Image
              src="/rocketsourcers/page-segments.webp"
              alt={t("Part of the page with three cards, a rocket that takes off and soft clouds")}
              width={1400}
              height={906}
              sizes="(min-width: 1800px) 760px, (min-width: 1440px) 560px, (min-width: 1200px) 460px, 90vw"
              className={styles.styleImage}
            />
            <ul aria-label={t("Colours")} className={styles.colors}>
              {COLORS.map(({ name, className }) => (
                <li key={name} className={className}>
                  {t(name)}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className={`${styles.heading} ${styles.panelHeading}`}>{t("Loud headlines, calm answers")}</h2>
            <Lines items={translated(lang, CHOICES)} />
          </div>
        </div>
      </CasePanel>
    </>
  );
}

/* ───────── Forms ───────── */

const FORMS = [
  {
    src: "/rocketsourcers/forms-first.webp",
    alt: "First version of the two forms. The worksheet form has an optional third question.",
    width: 1300,
    height: 952,
    title: "First version",
    text: "The two forms asked for different things, and one field was optional.",
  },
  {
    src: "/rocketsourcers/forms-live.webp",
    alt: "New version of the two forms, both with name, work email and organisation",
    width: 1300,
    height: 916,
    title: "Live version",
    text: "Both ask for the same three things, and the text says what you get.",
  },
] as const;

export function RocketForms({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="20%" top="120px" width="80%" height="760px" strength={0.32} />
      <Halo left="-7%" top="60px" width="60%" height="600px" strength={0.14} tone="orange" />
      <SectionHead title={t("Two forms that ask for less thinking")}>
        {t("I looked at every field and every line of text, and kept what helps someone decide.")}
      </SectionHead>
      <div data-reveal-children className={styles.forms}>
        {FORMS.map(({ title, text, alt, ...image }) => (
          <figure key={title}>
            <Image
              {...image}
              alt={t(alt)}
              sizes="(min-width: 1800px) 772px, (min-width: 1440px) 574px, (min-width: 1200px) 478px, (min-width: 900px) 45vw, 92vw"
              className={styles.formsImage}
            />
            <figcaption>
              <Item title={t(title)} text={t(text)} />
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.formError}>
        <Glass reveal className={styles.formErrorCard}>
          <div className={styles.formErrorImage}>
            <Image
              src="/rocketsourcers/form-error.webp"
              alt={t("Form with an incomplete email address. A red line below the field says: enter a valid email address.")}
              width={789}
              height={716}
              sizes="(min-width: 1800px) 510px, (min-width: 1440px) 390px, (min-width: 900px) 320px, 84vw"
            />
          </div>
          <div>
            <h3 className={styles.subheading}>{t("Help at the field, not at the end")}</h3>
            <p className="body-text">
              {t("The form checks a field when you leave it and says what to do. While sending, the button shows it is busy. After that, a message says what happens next.")}
            </p>
            <p className="body-text">
              {t("The worksheet is sent by email only. That way a request is a real lead, and the visitor always has the file at hand.")}
            </p>
          </div>
        </Glass>
      </div>
    </>
  );
}

/* ───────── SEO and GEO ───────── */

const SEO = [
  {
    title: "The topic comes first",
    text: "The address, the title and the main headline all say: sourcing for the public sector.",
  },
  {
    title: "One page, one address",
    text: "The campaign page can be found in Google. It is not hidden behind the ad.",
  },
  {
    title: "Light on a phone",
    text: "Photos are sent in the size the screen needs.",
  },
] as const;

const GEO = [
  {
    title: "Questions as people ask them",
    text: "Ten questions, each with an answer that makes sense on its own.",
  },
  {
    title: "The same answer for people and machines",
    text: "The marked-up text matches the visible text, word for word.",
  },
  {
    title: "Who, what and for whom",
    text: "Organisation, service and page are described and linked to each other.",
  },
] as const;

const SCHEMA = `"@type": "Question",
"name": "Wat is talent sourcing?",
"acceptedAnswer": {
  "@type": "Answer",
  "text": "Talent sourcing is het
    actief zoeken naar en benaderen
    van professionals die passen
    bij jullie organisatie. …"
}`;

export function RocketSearch({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="10%" top="80px" width="90%" height="900px" strength={0.32} />
      <SectionHead title={t("Found by people, understood by AI")}>
        {t("An ad stops when the budget stops. The page keeps working, in search results and in AI answers.")}
      </SectionHead>
      <div data-reveal-children className={styles.search}>
        <Glass className={styles.searchCard}>
          <div className={styles.searchTitle}>
            <Tile icon={`${ICONS}/search.svg`} />
            <h3 className={styles.subheading}>{t("SEO: found in search")}</h3>
          </div>
          <p className="body-text">{t("People who search get a page about exactly their question.")}</p>
          <div lang="nl" className={styles.snippet}>
            <p>rocketsourcers.nl › sourcing-publieke-sector</p>
            <p>Sourcing voor de publieke sector | RocketSourcers</p>
            <p>
              Versterk jullie recruitment in de publieke sector met actieve sourcing. Bouw een
              talentpool van schaarse specialisten op met RocketSourcers.
            </p>
          </div>
          <Lines items={translated(lang, SEO)} />
        </Glass>
        <Glass className={styles.searchCard}>
          <div className={styles.searchTitle}>
            <Tile icon={`${ICONS}/spark.svg`} />
            <h3 className={styles.subheading}>{t("GEO: clear to AI search")}</h3>
          </div>
          <p className="body-text">
            {t("Tools like ChatGPT and Google’s AI answers look for text they can quote.")}
          </p>
          <pre className={styles.code}>
            <code>{SCHEMA}</code>
          </pre>
          <Lines items={translated(lang, GEO)} />
        </Glass>
      </div>
    </>
  );
}

/* ───────── LinkedIn document ───────── */

const SLIDES = [
  "Cover: your next vacancy does not have to start from zero, with a man in a red polo pointing up",
  "The same roles, the same search, with three types of government organisation",
  "We build the network, you build on it, in three steps",
  "Case Ministry of the Interior: one hiring round, six weeks, three hires",
  "Case Public Prosecution Service: part of the recruitment team, with a quote",
  "Last page: see if it fits, with a button and a rocket taking off",
] as const;

export function RocketSlides({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="5%" top="100px" width="90%" height="800px" strength={0.18} tone="orange" />
      <Halo left="30%" top="300px" width="80%" height="800px" strength={0.32} />
      <SectionHead title={t("The page, told in six swipes")}>
        {t("The ad uses the same headlines, colours and people. Light and dark take turns, so every swipe feels like a step.")}
      </SectionHead>
      {/* Scrolls sideways below 900px, so it can be reached with the keyboard. */}
      <div data-reveal role="group" aria-label={t("Six pages of the LinkedIn ad")} tabIndex={0} className={`${styles.scroller} ${styles.scrollerS}`}>
        <ol className={styles.slides}>
          {SLIDES.map((alt, i) => (
            <li key={alt}>
              <Slide
                name={`slide-${i + 1}`}
                alt={t(alt)}
                sizes="(min-width: 1800px) 507px, (min-width: 1440px) 379px, (min-width: 1200px) 315px, 300px"
              />
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

const CHANGES = [
  {
    page: 3,
    title: "A clearer promise",
    text: "“You do the interviews” became “you build on it”. That says what the client keeps.",
  },
  {
    page: 4,
    title: "One case, not four figures",
    text: "Four loose numbers from three clients became one story from one ministry.",
  },
  {
    page: 6,
    title: "A button where people look",
    text: "“The link is in the first comment” works for a post. An ad needs a button.",
  },
] as const;

export function RocketChanges({ lang }: { lang: Lang }) {
  const t = texts(lang);
  const sizes = "(min-width: 1800px) 220px, (min-width: 900px) 165px, 45vw";
  return (
    <>
      <Halo left="30%" top="-40px" width="75%" height="600px" strength={0.32} />
      <CasePanel>
        <div data-reveal>
          <h2 className={`${styles.heading} ${styles.panelHeading}`}>
            {t("What changed before it became an ad")}
          </h2>
          <p className={`body-text ${styles.changesIntro}`}>
            {t("The first version was made as a normal post. Feedback and the switch to an ad led to three changes.")}
          </p>
        </div>
        <ul data-reveal-children className={styles.changes}>
          {CHANGES.map(({ page, title, text }) => (
            <li key={page}>
              <div className={styles.pair}>
                <figure>
                  <figcaption>{t("First")}</figcaption>
                  <Slide name={`first-${page}`} alt={`${t("Page")} ${page} ${t("in the first version")}`} sizes={sizes} />
                </figure>
                <figure>
                  <figcaption>{t("Ad")}</figcaption>
                  <Slide name={`slide-${page}`} alt={`${t("Page")} ${page} ${t("in the ad")}`} sizes={sizes} />
                </figure>
              </div>
              <div className={styles.pairText}>
                <Item title={t(title)} text={t(text)} />
              </div>
            </li>
          ))}
        </ul>
      </CasePanel>
    </>
  );
}

/* ───────── Campaign Manager ───────── */

const AUDIENCE = [
  {
    size: "3,700,000+",
    text: "The rules were joined with “or”. Anyone who matched one of them was in.",
  },
  { size: "23,000", text: "Only recruiters. Still every recruiter in the Netherlands." },
  { size: "2,600", text: "Recruiters and a government sector: both have to be true." },
  { size: "1,400", text: "Communication agencies taken out. The right people are left." },
] as const;

const SETUP = [
  {
    icon: "document",
    title: "A document, not loose pictures",
    text: "Six pages in portrait, just as designed, with a button below.",
  },
  {
    icon: "split",
    title: "Two texts, one design",
    text: "Version A asks a question. Version B makes a promise. The rest is the same.",
  },
  {
    icon: "lock",
    title: "Only on LinkedIn",
    text: "No partner apps and no “similar” people. A small group needs precise reach.",
  },
] as const;

export function RocketAudience({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="20%" top="60px" width="80%" height="760px" strength={0.32} />
      <SectionHead title={t("From 3.7 million to 1,400 people")}>
        {t("I set the campaign up in LinkedIn Campaign Manager. Most of the work was making the audience smaller.")}
      </SectionHead>
      <div className={styles.audience}>
        <CasePanel>
          <h3 className={styles.subheading}>{t("Estimated audience, step by step")}</h3>
          <ol data-reveal-children className={styles.audienceList}>
            {AUDIENCE.map(({ size, text }) => (
              <li key={size}>
                <span className={styles.audienceSize}>{t(size)}</span>
                <span className={styles.itemText}>{t(text)}</span>
              </li>
            ))}
          </ol>
        </CasePanel>
      </div>
      <ul data-reveal-children className={styles.setup}>
        {SETUP.map(({ icon, title, text }) => (
          <li key={title}>
            <IconBox icon={icon} title={t(title)} text={t(text)} row />
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────── Measurement ───────── */

const MEASURES = [
  {
    icon: "click",
    title: "Every button has a name",
    text: "We can see which part of the page leads to a form.",
  },
  {
    icon: "form",
    title: "Two forms, two counts",
    text: "Worksheet and call are measured apart, without names or email addresses.",
  },
  {
    icon: "link",
    title: "Links that tell the source",
    text: "Each ad text has its own tag, from the click to the request.",
  },
  {
    icon: "lock",
    title: "First yes, then measure",
    text: "The LinkedIn tag loads only after a visitor accepts marketing cookies.",
  },
] as const;

export function RocketMeasure({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="20%" top="60px" width="70%" height="460px" strength={0.32} />
      <SectionHead title={t("Measured, with permission")}>
        {t("The numbers show what to improve. They never show who filled in a form.")}
      </SectionHead>
      <ul data-reveal-children className={styles.measures}>
        {MEASURES.map(({ icon, title, text }) => (
          <li key={title}>
            <IconBox icon={icon} title={t(title)} text={t(text)} />
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────── Status ───────── */

const NEXT = [
  {
    title: "Which text brings the right people?",
    text: "The question or the promise, counted in requests and not only in clicks.",
  },
  {
    title: "Which step do they choose?",
    text: "The worksheet, the call, or first one and then the other.",
  },
  {
    title: "Do AI tools mention the page?",
    text: "By asking them the questions from the page.",
  },
] as const;

export function RocketStatus({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="-5%" top="0" width="60%" height="460px" strength={0.14} tone="orange" />
      <Halo left="30%" top="-20px" width="75%" height="520px" strength={0.32} />
      <CasePanel>
        <div className={styles.status}>
          <div data-reveal>
            <h2 className={`${styles.heading} ${styles.panelHeading}`}>{t("Where it stands")}</h2>
            <p className="body-text">
              {t("The page and both forms are live. The ad was set up for a short test before Christmas, with a restart planned in January, when recruiters are back at work.")}
            </p>
            <p className="body-text">{t("It is too early for results, so there are none here yet.")}</p>
          </div>
          <div data-reveal>
            <h3 className={styles.itemTitle}>{t("What I want to know next")}</h3>
            <Lines items={translated(lang, NEXT)} className={styles.next} />
          </div>
        </div>
      </CasePanel>
    </>
  );
}

/* ───────── Closing ───────── */

export function RocketClosing({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="15%" top="-60px" width="70%" height="420px" strength={0.36} />
      <div data-reveal className={styles.closing}>
        <p className={styles.closingLine}>
          {t("One small audience.")} <br />
          <span>{t("One story, all the way.")}</span>
        </p>
        <div className={styles.closingButtons}>
          <Button type="primary" size="s" href={pathTo("latest-work", lang)}>
            {t("View more work")}
          </Button>
          <Button type="secondary" size="s" href={pathTo("contact", lang)}>
            {t("Contact me")}
          </Button>
        </div>
      </div>
    </>
  );
}

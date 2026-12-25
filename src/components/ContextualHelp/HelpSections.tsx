import Image from "next/image";
import type { ReactNode } from "react";
import { MotionIconButton } from "@/components/AiWorkflow/Motion";
import {
  CaseCaption,
  CaseFactCards,
  CaseIdea,
  CaseImageCard,
  CaseIntro,
  CaseNotes,
  casePairClass,
  CasePhones,
  CaseQuestions,
} from "@/components/CaseKit/CaseKit";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { Glass, Halo, Icon, Tile } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { Tag } from "@/components/Tag/Tag";
import { FullPage, HelpInPlace, QuietPage } from "./Sketches";
import styles from "./HelpSections.module.css";

const ASSETS = "/contextual-help";

/** Words from the interface itself, which is in Dutch. */
function Dutch({ children }: { children: ReactNode }) {
  return <span lang="nl">{children}</span>;
}

/* ───────── Hero ───────── */

export function HelpHero() {
  return (
    <CaseIntro
      eyebrow="An AI chat as"
      title={
        <Headline
          size="case"
          lines={[
            <span key="title">
              <Accent>Contextual</Accent> <span className={styles.secondLine}>Help</span>
            </span>,
          ]}
        />
      }
      text="How we want to offer more information in the a.s.r. insurance funnel, without filling the funnel with content."
    >
      <div className={styles.heroMedia}>
        <Halo left="-14%" top="-12%" width="128%" height="124%" strength={0.72} />
        <Image
          src={`${ASSETS}/chat-3d.webp`}
          alt="The question “Hulp nodig met kiezen?” (need help choosing?) as a 3D tag on the edge of the AI chat it opens"
          width={1300}
          height={1153}
          sizes="(min-width: 1800px) 780px, (min-width: 1440px) 616px, (min-width: 1200px) 540px, (min-width: 900px) 420px, (min-width: 600px) 460px, 90vw"
          className={styles.heroImage}
          preload
        />
        <MotionIconButton className={styles.pause} />
      </div>
    </CaseIntro>
  );
}

export function HelpFacts() {
  return (
    <CaseFactCards
      facts={[
        {
          label: "Organisation & Role",
          value: (
            <>
              a.s.r. Nederland
              <br />
              Senior Product Designer
            </>
          ),
        },
        { label: "Scope", value: "UX · UI · AI · Conversation design" },
        { label: "Place in the funnel", value: "Car insurance, step 2 of 5: choosing your cover" },
        { label: "Status", value: "Working prototype" },
      ]}
    />
  );
}

/* ───────── The problem ───────── */

const OPTIONS = [
  {
    sketch: <FullPage />,
    title: "Everything on the page",
    text: "Complete, but the choice itself disappears between the explanations.",
  },
  {
    sketch: <QuietPage />,
    title: "Only the choice",
    text: "Calm, but people with a question have to look for the answer elsewhere.",
  },
  {
    sketch: <HelpInPlace />,
    title: "Help where the question comes up",
    text: "The page stays calm. Extra information is there for whoever asks for it.",
    chosen: true,
  },
];

export function HelpProblem() {
  return (
    <>
      <Halo left="-10%" top="10%" width="90%" height="100%" strength={0.3} />
      <CaseHeader
        title="More information, without a fuller page"
        intro="Choosing insurance raises questions, and not everyone has the same ones. Answer them all on the page and it gets longer for everybody. Leave them out and some people get stuck."
      />
      <ul data-reveal-children className={styles.cards}>
        {OPTIONS.map(({ sketch, title, text, chosen }) => (
          <Glass
            as="li"
            key={title}
            layers={chosen ? 2 : 1}
            glow={chosen}
            className={`${styles.card}${chosen ? "" : ` ${styles.quiet}`}`}
          >
            {sketch}
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardText}>{text}</p>
          </Glass>
        ))}
      </ul>
    </>
  );
}

export function HelpIdea() {
  return (
    <CaseIdea>
      &ldquo;Don&rsquo;t add the answer to the page. Add <b>a way to ask for it</b>.&rdquo;
    </CaseIdea>
  );
}

/* ───────── In the page ───────── */

/** The cover step of the funnel, with the link marked or the chat open. */
function FunnelPage({ chat = false }: { chat?: boolean }) {
  return (
    <div className={styles.funnel}>
      <Image
        src={`${ASSETS}/page.webp`}
        alt={
          chat
            ? "The same page with the chat open on the right, over part of the choice"
            : "The step where customers choose their cover, with the link “Hulp nodig met kiezen?” (need help choosing?) next to the question"
        }
        width={1500}
        height={1125}
        sizes="(min-width: 1800px) 720px, (min-width: 1440px) 530px, (min-width: 1200px) 440px, (min-width: 900px) 340px, 86vw"
      />
      {chat ? (
        <Image
          src={`${ASSETS}/chat.webp`}
          alt=""
          width={956}
          height={1300}
          sizes="(min-width: 1800px) 290px, (min-width: 1440px) 220px, 35vw"
          className={styles.funnelChat}
        />
      ) : (
        <span aria-hidden="true" className={styles.funnelMark} />
      )}
    </div>
  );
}

export function HelpInPage() {
  return (
    <CasePanel>
      <CaseHeader
        title="In the page, next to the question"
        intro="A chat button usually sits in a corner of the screen, far away from what someone is looking at. This one sits behind the question it helps with."
      />
      <div data-reveal-children className={casePairClass}>
        <figure>
          <FunnelPage />
          <CaseCaption number="01">At rest it takes up one short line</CaseCaption>
        </figure>
        <figure>
          <FunnelPage chat />
          <CaseCaption number="02">One tap opens the chat over the same page</CaseCaption>
        </figure>
      </div>
      <CaseNotes
        notes={[
          {
            icon: `${ASSETS}/icons/pin.svg`,
            title: "Placed in context",
            text: (
              <>
                Right behind &ldquo;<Dutch>Kies je basisdekking</Dutch>&rdquo; (choose your basic
                cover), the moment people start to compare.
              </>
            ),
          },
          {
            icon: `${ASSETS}/icons/type.svg`,
            title: "Named after the need",
            text: (
              <>
                &ldquo;<Dutch>Hulp nodig met kiezen?</Dutch>&rdquo; (need help choosing?) says what
                you get. The general chat link stays at the top of the page.
              </>
            ),
          },
          {
            icon: `${ASSETS}/icons/layers.svg`,
            title: "Never out of the funnel",
            text: "No new page and no lost answers. Part of the choice stays visible next to the chat.",
          },
        ]}
      />
    </CasePanel>
  );
}

/* ───────── Four answers ───────── */

const ANSWERS = [
  {
    title: "“Mainly a low premium”",
    text: "Points to WA (third-party cover) as often the cheapest choice, and checks whether theft and broken windows should be covered too.",
  },
  {
    title: "“Insure my own car as well”",
    text: "Goes from three levels of cover to two, and asks how old the car is.",
  },
  {
    title: "“I don’t know yet”",
    text: "No problem. The assistant works it out together, starting with the age of the car.",
  },
  {
    title: "“I have another question”",
    text: "The conversation opens up. Customers type what they want to know.",
  },
];

export function HelpAnswers() {
  return (
    <>
      <Halo left="10%" top="0" width="90%" height="100%" strength={0.3} />
      <CaseHeader
        title="One question, four ways in"
        intro="“What matters most to you in your car insurance?” Every answer leads to its own next step, so customers only read what applies to them."
      />
      <ul data-reveal-children className={`${casePairClass} ${styles.plates}`}>
        {ANSWERS.map(({ title, text }, i) => (
          <CaseImageCard
            as="li"
            key={title}
            title={title}
            text={text}
            image={{
              src: `${ASSETS}/answer-${i + 1}.webp`,
              alt: "The reply of the assistant in the chat, in Dutch",
              width: 956,
              height: 456,
            }}
          />
        ))}
      </ul>
    </>
  );
}

/* ───────── The chat itself ───────── */

const PARTS = [
  {
    title: "Recognisably a.s.r.",
    text: "The logo, typeface and cream colour of the funnel. The chat feels like part of the page, not like a separate tool.",
  },
  {
    title: "A question to start with",
    text: "The assistant already knows which choice is on the screen, and asks what matters most.",
  },
  {
    title: "Answers to tap",
    text: "Four short replies in plain words. No need to think of the right question first.",
  },
  {
    title: "Always room to type",
    text: "The input field stays in place, for everything the suggestions don’t cover.",
  },
];

export function HelpAnatomy() {
  return (
    <CasePanel>
      <div className={styles.anatomy}>
        <div data-reveal className={styles.chat}>
          <Image
            src={`${ASSETS}/chat.webp`}
            alt="The new chat design with a question and four suggested answers"
            width={956}
            height={1300}
            sizes="(min-width: 1800px) 560px, (min-width: 1440px) 430px, (min-width: 1200px) 370px, (min-width: 900px) 290px, (min-width: 600px) 420px, 82vw"
          />
          {PARTS.map(({ title }, i) => (
            <span
              key={title}
              aria-hidden="true"
              className={`${styles.marker} ${styles[`marker${i + 1}`]}`}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div>
          <Tag type="primary" size="m">
            The new chat
          </Tag>
          <h2 className={styles.heading}>A conversation that feels like a.s.r.</h2>
          <ol data-reveal-children className={styles.parts}>
            {PARTS.map(({ title, text }, i) => (
              <li key={title}>
                <span aria-hidden="true" className={styles.marker}>
                  {i + 1}
                </span>
                <div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardText}>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </CasePanel>
  );
}

export function HelpMobile() {
  return (
    <CasePhones
      title="The same help on a small screen"
      text={[
        "A phone has even less room for explanations, so here it matters most. The link stays with the question, and the chat gets almost the whole screen.",
        "A strip of the page remains visible around it. That way it’s clear that the application is still there, right behind the conversation.",
      ]}
      phones={[
        {
          src: `${ASSETS}/phone-page.webp`,
          alt: "The cover step on a phone, with the help link next to the question",
          width: 640,
          height: 1385,
        },
        {
          src: `${ASSETS}/phone-chat.webp`,
          alt: "The chat on a phone, open over the same page",
          width: 640,
          height: 1385,
        },
      ]}
    />
  );
}

/* ───────── What comes next ───────── */

const MOMENTS = [
  {
    icon: "euro",
    title: "Excess",
    text: "“How much do I want to pay myself when there’s damage?”",
    link: "Welk eigen risico past bij mij?",
  },
  {
    icon: "plus",
    title: "Extra cover",
    text: "“Which additions make sense in my situation?”",
    link: "Heb ik dit nodig?",
  },
  {
    icon: "calendar",
    title: "Purchase value",
    text: "“What does this arrangement mean for my car?”",
    link: "Hoe werkt dit?",
  },
];

export function HelpNext() {
  return (
    <CasePanel>
      <CaseHeader
        title="One pattern, more moments"
        intro="The link and the chat work the same way everywhere. That makes it possible to offer help at other difficult questions, each with its own opening."
      />
      <ul data-reveal-children className={styles.cards}>
        {MOMENTS.map(({ icon, title, text, link }) => (
          <Glass as="li" key={title} className={styles.card}>
            <Tile icon={`${ASSETS}/icons/${icon}.svg`} className={styles.cardTile} />
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardText}>{text}</p>
            {/* An example of the link in the funnel, not a link on this page. */}
            <p lang="nl" className={styles.suggestion}>
              <Icon src={`${ASSETS}/icons/star.svg`} size={14} />
              <span>{link}</span>
            </p>
          </Glass>
        ))}
      </ul>
      <div className={styles.learn}>
        <CaseQuestions
          as="h3"
          questions={[
            "Do people find the link at the moment they have a question?",
            "Do they go on with their application after the chat?",
            "Which questions come back so often that the page itself should be clearer?",
          ]}
        />
      </div>
    </CasePanel>
  );
}

import Image from "next/image";
import { MotionIconButton } from "@/components/AiWorkflow/Motion";
import {
  CaseCaption,
  CaseFactCards,
  CaseIdea,
  CaseImageCard,
  CaseIntro,
  CaseNotes,
  casePairClass,
  CasePhone,
  CasePhones,
  CaseQuestions,
  type CaseImage,
} from "@/components/CaseKit/CaseKit";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { Glass, Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import styles from "./ActingSections.module.css";

const ASSETS = "/acting-for-others";

const PHONE_FORM: CaseImage = {
  src: `${ASSETS}/phone-form.webp`,
  alt: "Step 3 of the form on a phone",
  width: 640,
  height: 1385,
};

/* ───────── Hero ───────── */

export function ActingHero() {
  return (
    <CaseIntro
      eyebrow="A sign-up flow for people"
      title={<Headline size="case" lines={["Acting for", <Accent key="others">Others</Accent>]} />}
      text="How administrators let a.s.r. know that they look after the finances of a customer who can’t do that alone."
    >
      <div className={styles.heroMedia}>
        <Halo left="-10%" top="-20%" width="120%" height="140%" strength={0.4} />
        {/* Five screens that follow each other. */}
        <div
          role="img"
          aria-label="The form in four steps: the administrator, the case details, the client and a final check, followed by the confirmation"
          className={styles.screens}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <Image
              key={n}
              src={`${ASSETS}/hero-${n}.webp`}
              alt=""
              width={1500}
              height={889}
              sizes="(min-width: 1800px) 920px, (min-width: 1440px) 696px, (min-width: 1200px) 572px, (min-width: 900px) 424px, 90vw"
              loading={n === 1 ? "eager" : "lazy"}
              fetchPriority={n === 1 ? "high" : undefined}
            />
          ))}
        </div>
        <CasePhone image={PHONE_FORM} sizes="200px" className={styles.heroPhone} />
        <MotionIconButton className={styles.pause} />
      </div>
    </CaseIntro>
  );
}

export function ActingFacts() {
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
        { label: "Scope", value: "UX · UI · Form design · UX writing" },
        { label: "For", value: "Private and professional administrators" },
        { label: "Status", value: "Working prototype" },
      ]}
    />
  );
}

/* ───────── Two kinds of administrators ───────── */

export function ActingAudience() {
  return (
    <>
      <Halo left="-10%" top="10%" width="100%" height="100%" strength={0.3} />
      <CaseHeader
        title="One form, two very different people"
        intro="Some administrators do this once, for a relative or someone they know. Others do it for a living, for several clients at once. The form starts with that difference and only shows the questions that fit."
      />
      <div data-reveal-children className={`${casePairClass} ${styles.deepPlates}`}>
        <CaseImageCard
          strong
          chip="Private"
          title="For a relative or acquaintance"
          text="Asks for name and date of birth, as shown on an ID."
          image={{
            src: `${ASSETS}/private.webp`,
            alt: "The questions for a private administrator",
            width: 1200,
            height: 1322,
          }}
        />
        <CaseImageCard
          strong
          chip="Professional"
          title="For a company or organisation"
          text="Asks for the registered name and Chamber of Commerce number, and offers a separate email address per client."
          image={{
            src: `${ASSETS}/professional.webp`,
            alt: "The questions for a professional administrator",
            width: 1200,
            height: 1322,
          }}
        />
      </div>
    </>
  );
}

export function ActingIdea() {
  return (
    <CaseIdea>
      &ldquo;One subject at a time, and always clear <b>what happens next</b>.&rdquo;
    </CaseIdea>
  );
}

/* ───────── Four steps ───────── */

const STEPS = [
  { title: "Administrator", text: "Who are you, and how can a.s.r. reach you?" },
  { title: "Case details", text: "The court case number, the dates and the court order." },
  { title: "Client", text: "Who are you acting for?" },
  { title: "Check and send", text: "All answers together, before anything is sent." },
];

export function ActingSteps() {
  return (
    <CasePanel>
      <CaseHeader
        title="Four steps, four subjects"
        intro="Yourself, the case, your client, and a final check. Each step is about one thing, so there’s never more to think about than that."
      />
      <ol data-reveal className={styles.steps}>
        {STEPS.map(({ title, text }, i) => (
          <Glass as="li" key={title} radius={20} className={styles.step}>
            <span aria-hidden="true" className={styles.stepNumber}>
              0{i + 1}
            </span>
            <h3 className={styles.stepTitle}>{title}</h3>
            <p className={styles.stepText}>{text}</p>
            <div className={styles.stepScreen}>
              <Image
                src={`${ASSETS}/step-${i + 1}.webp`}
                alt={`Step ${i + 1} of the form on a phone`}
                width={700}
                height={1167}
                sizes="(min-width: 1800px) 330px, (min-width: 900px) 300px, 220px"
              />
            </div>
          </Glass>
        ))}
      </ol>
      <CaseNotes
        notes={[
          {
            icon: `${ASSETS}/icons/branch.svg`,
            title: "The first answer shapes the rest",
            text: "Private or professional is the very first question. It decides which fields appear.",
          },
          {
            icon: `${ASSETS}/icons/form.svg`,
            title: "Clear how far along you are",
            text: "Every step opens with a progress bar: what is done and what is still to come.",
          },
          {
            icon: `${ASSETS}/icons/arrow.svg`,
            title: "Buttons that say where they go",
            text: (
              <>
                &ldquo;<span lang="nl">Naar klant</span>&rdquo; (to client) instead of just
                &ldquo;next&rdquo;. The way back has a name as well.
              </>
            ),
          },
        ]}
      />
    </CasePanel>
  );
}

/* ───────── Help inside the form ───────── */

const DETAILS = [
  {
    image: "upload",
    title: "Say it before it goes wrong",
    text: "File types and maximum size are stated above the upload button, not in an error afterwards.",
  },
  {
    image: "error",
    title: "Errors that help you on",
    text: "“You haven’t entered anything. Enter your client’s first name.” What’s wrong, and what to do about it.",
  },
  {
    image: "address",
    title: "Less to type",
    text: "A postcode and house number are enough. Street and town are looked up automatically.",
  },
  {
    image: "information",
    title: "One request less",
    text: "After registering, administrators automatically receive information about the client’s insurance and any overdue payments.",
  },
];

export function ActingDetails() {
  return (
    <>
      <Halo left="10%" top="0" width="90%" height="100%" strength={0.3} />
      <CaseHeader
        title="Help inside the form"
        intro="A court order, a case number, a client’s details: there is a lot to get right. These details prevent mistakes, or help to solve them."
      />
      <ul data-reveal-children className={`${casePairClass} ${styles.plates}`}>
        {DETAILS.map(({ image, title, text }) => (
          <CaseImageCard
            as="li"
            key={title}
            title={title}
            text={text}
            image={{
              src: `${ASSETS}/${image}.webp`,
              alt: "Part of the form, in Dutch",
              width: 1200,
              height: 569,
            }}
          />
        ))}
      </ul>
    </>
  );
}

/* ───────── Before and after sending ───────── */

const FIGURE_SIZES =
  "(min-width: 1800px) 720px, (min-width: 1440px) 530px, (min-width: 1200px) 440px, (min-width: 900px) 340px, 86vw";

export function ActingCertainty() {
  return (
    <CasePanel>
      <CaseHeader
        title="Certainty before and after sending"
        intro="Registering has consequences for someone else. So there’s a moment to check everything first, and a clear explanation afterwards."
      />
      <div className={`${casePairClass} ${styles.certainty}`}>
        <figure data-reveal>
          <Image
            src={`${ASSETS}/summary.webp`}
            alt="Overview of all answers, with a change link for each part"
            width={1200}
            height={1224}
            sizes={FIGURE_SIZES}
            className={styles.sheet}
          />
          <CaseCaption number="01">
            Before: every part has its own &ldquo;<span lang="nl">Wijzig</span>&rdquo; (change) link
          </CaseCaption>
        </figure>
        <div>
          <figure data-reveal>
            <Image
              src={`${ASSETS}/confirmation.webp`}
              alt="Confirmation with an explanation of what happens next"
              width={1200}
              height={655}
              sizes={FIGURE_SIZES}
              className={styles.sheet}
            />
            <CaseCaption number="02">After: what a.s.r. does with it</CaseCaption>
          </figure>
          <CaseNotes
            column
            notes={[
              {
                icon: `${ASSETS}/icons/search.svg`,
                title: "Finding the client",
                text: "a.s.r. looks up the client in its records.",
              },
              {
                icon: `${ASSETS}/icons/scales.svg`,
                title: "Checking the court order",
                text: "The details are compared with the order from the court.",
              },
              {
                icon: `${ASSETS}/icons/check.svg`,
                title: "Recording it",
                text: "Is something not right? Then a.s.r. gets in touch.",
              },
            ]}
          />
        </div>
      </div>
    </CasePanel>
  );
}

/* ───────── More than a form ───────── */

export function ActingMore() {
  return (
    <div className={styles.more}>
      <div data-reveal>
        <h2 className={styles.heading}>More than a form</h2>
        <p className="body-text">
          Registering is only the beginning. A page for administrators brings everything together
          that they may need to arrange for a client: from requesting a policy to ending the
          administration.
        </p>
        <p className="body-text">
          Next to that, it answers four common situations, such as an overdue payment or taking over
          a client. The explanation opens on the same page, in plain language.
        </p>
      </div>
      <div data-reveal className={styles.stack}>
        <Image
          src={`${ASSETS}/situations.webp`}
          alt="Four common situations for administrators"
          width={1200}
          height={745}
          sizes="(min-width: 1800px) 900px, (min-width: 1440px) 700px, (min-width: 1200px) 560px, (min-width: 900px) 430px, 90vw"
          className={styles.sheet}
        />
        <Image
          src={`${ASSETS}/explanation.webp`}
          alt="Explanation about an overdue payment"
          width={1200}
          height={724}
          sizes="(min-width: 1800px) 650px, (min-width: 1440px) 504px, (min-width: 1200px) 400px, (min-width: 900px) 310px, 65vw"
          className={`${styles.sheet} ${styles.onTop}`}
        />
      </div>
    </div>
  );
}

export function ActingMobile() {
  return (
    <CasePhones
      title="Just as clear on a phone"
      text={[
        "The same steps and the same explanations, in one column. The progress bar keeps only the numbers, so the question gets the space.",
      ]}
      phones={[
        {
          src: `${ASSETS}/phone-situations.webp`,
          alt: "Common situations on a phone",
          width: 640,
          height: 1385,
        },
        PHONE_FORM,
      ]}
    />
  );
}

export function ActingLearn() {
  return (
    <div className={styles.plates}>
      <Glass radius={26} className={styles.learn}>
        <CaseQuestions
          questions={[
            "Can administrators finish the form in one go, without calling?",
            "Do they immediately know whether they are private or professional?",
            "Is it clear after sending what a.s.r. does, and what they still have to do themselves?",
          ]}
        />
      </Glass>
    </div>
  );
}

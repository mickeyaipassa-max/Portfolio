import Image from "next/image";
import {
  CaseAnatomy,
  CaseCaption,
  CaseCard,
  CaseCards,
  CaseFactCards,
  caseFloatClass,
  CaseIdea,
  CaseImageCard,
  CaseIntro,
  CaseNotes,
  casePairClass,
  CasePhone,
  CasePhones,
} from "@/components/CaseKit/CaseKit";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { ResultCard, ResultsSection } from "@/components/CaseResults/CaseResults";
import { Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/sticky-cta";
import { BarWhenNeeded, ButtonAtTop, ButtonTwice } from "./Sketches";
import styles from "./StickySections.module.css";

const texts = translator(NL);

const ASSETS = "/sticky-cta";

/* ───────── Hero ───────── */

export function StickyHero({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CaseIntro
      eyebrow={t("A sticky call to action that’s")}
      title={<Headline size="case" lines={[t("Always"), <Accent key="reach">{t("in Reach")}</Accent>]} />}
      text={t("How visitors of the a.s.r. car insurance page can start their application at any moment, without scrolling all the way back up.")}
    >
      <div className={styles.heroMedia}>
        <Halo left="-34%" top="-6%" width="168%" height="112%" strength={0.72} />
        <Image
          src={`${ASSETS}/phone-3d.webp`}
          alt={t("A phone in 3D with the car insurance page. The sticky bar, with a number plate field and the button “Berekenen” (calculate), comes forward from the screen")}
          width={951}
          height={1453}
          sizes="(min-width: 1800px) 560px, (min-width: 1440px) 462px, (min-width: 1200px) 410px, (min-width: 600px) 350px, 286px"
          className={caseFloatClass}
          preload
        />
      </div>
    </CaseIntro>
  );
}

export function StickyFacts({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CaseFactCards
      lang={lang}
      facts={[
        {
          label: t("Organisation & Role"),
          value: (
            <>
              a.s.r. Nederland
              <br />
              Senior Product Designer
            </>
          ),
        },
        { label: t("Scope"), value: t("UX · UI · Interaction design") },
        { label: t("Place in the journey"), value: t("Car insurance, product page on a phone") },
        { label: t("Status"), value: t("Tested on the health insurance page") },
      ]}
    />
  );
}

/* ───────── The problem ───────── */

const OPTIONS = [
  {
    sketch: <ButtonAtTop />,
    title: "Only at the top",
    text: "Calm, but whoever is ready to start has to go looking for the button again.",
    chosen: false,
  },
  {
    sketch: <ButtonTwice />,
    title: "Always on the screen",
    text: "Never far away, but often there twice, and it takes space from the content.",
    chosen: false,
  },
  {
    sketch: <BarWhenNeeded />,
    title: "Only when it’s missing",
    text: "The bar appears once there’s no other button in view. And makes way again when there is.",
    chosen: true,
  },
] as const;

export function StickyProblem({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="-10%" top="10%" width="90%" height="100%" strength={0.3} />
      <CaseHeader
        title={t("The longer the page, the further the button")}
        intro={t("On a phone, the page about car insurance is about ten screens long. People read about cover, extras and discounts. And right when they’re convinced, the place to start is far behind them.")}
      />
      <CaseCards>
        {OPTIONS.map(({ sketch, title, text, chosen }) => (
          <CaseCard key={title} sketch={sketch} title={t(title)} text={t(text)} tone={chosen ? "strong" : "quiet"} />
        ))}
      </CaseCards>
    </>
  );
}

export function StickyIdea({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CaseIdea lang={lang}>
      &ldquo;{t("Don’t send people back to the start. Let")} <b>{t("the start travel with them")}</b>.&rdquo;
    </CaseIdea>
  );
}

/* ───────── When the bar is there ───────── */

const MOMENTS = [
  {
    image: "moment-top",
    title: "At the top",
    text: "The number plate field is right there. No bar.",
    alt: "The top of the page with the number plate field and the button “Bereken je premie” (calculate your premium)",
  },
  {
    image: "moment-cover",
    title: "At the choice of cover",
    text: "Every cover has its own button. Still no bar.",
    alt: "The choice of cover, with a button for each cover",
  },
  {
    image: "moment-bar",
    title: "Everywhere after that",
    text: "No button left in view, so the bar slides in.",
    alt: "Further down the page, with the sticky bar at the bottom of the screen",
  },
] as const;

export function StickyMoments({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePanel>
      <CaseHeader
        title={t("It knows when to step in")}
        intro={t("The page already has good places to start. The bar doesn’t compete with them, it fills the gap in between.")}
      />
      <ol data-reveal className={styles.moments}>
        {MOMENTS.map(({ image, title, text, alt }, i) => (
          <li key={image}>
            <figure>
              <CasePhone
                image={{ src: `${ASSETS}/${image}.webp`, alt: t(alt), width: 640, height: 1391 }}
                sizes="(min-width: 1800px) 330px, (min-width: 1200px) 280px, 230px"
                className={styles.momentPhone}
              />
              <CaseCaption number={`0${i + 1}`}>{t(title)}</CaseCaption>
            </figure>
            <p className={styles.momentText}>{t(text)}</p>
          </li>
        ))}
      </ol>
      <CaseNotes
        notes={[
          {
            icon: `${ASSETS}/icons/sync.svg`,
            title: t("One number plate"),
            text: t("What you type in the bar is also in the field at the top. Nobody has to enter it twice."),
          },
          {
            icon: `${ASSETS}/icons/down.svg`,
            title: t("Leaves as quietly as it came"),
            text: t("Scroll back up and the bar slides away. For people who prefer less motion, it does so without the animation."),
          },
          {
            icon: `${ASSETS}/icons/eye.svg`,
            title: t("Nothing hidden behind it"),
            text: t("The page has extra space at the end, so the last links stay readable above the bar."),
          },
        ]}
      />
    </CasePanel>
  );
}

/* ───────── The bar itself ───────── */

const PARTS = [
  {
    title: "Recognised at a glance",
    text: "The yellow and blue of a Dutch number plate. No label is needed to see what goes in; screen readers do get one.",
    marker: { top: "64.5%" },
  },
  {
    title: "One button, one job",
    text: "Together with the plate this is the whole first step. Tapping it starts the application.",
    marker: { top: "64.5%", edge: "right" },
  },
  {
    title: "The reason to start now",
    text: "“Calculate your premium within 2 minutes.” One line that answers a fair question: how long will this take?",
    marker: { top: "79%", left: "12%" },
  },
  {
    title: "Room for the corners",
    text: "Extra space at the bottom keeps everything clear of the rounded corners and the home indicator.",
    marker: { top: "88%", left: "86%" },
  },
] as const;

export function StickyAnatomy({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePanel>
      <CaseAnatomy
        image={{
          src: `${ASSETS}/bar.webp`,
          alt: t("The bottom of the screen with the sticky bar and a number plate filled in"),
          width: 1206,
          height: 990,
        }}
        imageClassName={styles.screenBottom}
        tag={t("The bar")}
        title={t("A whole first step, in one row")}
        parts={PARTS.map(({ title, text, marker }) => ({ title: t(title), text: t(text), marker }))}
      />
    </CasePanel>
  );
}

export function StickyCorners({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="10%" top="0" width="90%" height="100%" strength={0.3} />
      <CaseHeader
        title={t("Clear of the corners")}
        intro={t("The corners of a screen take away more than you’d think. The space at the bottom adapts to the phone, so the bar is never higher than it has to be.")}
      />
      <div data-reveal-children className={`${casePairClass} ${styles.plates}`}>
        <CaseImageCard
          chip={t("Rounded corners")}
          title={t("42 px of space")}
          text={t("The field and the button stay above the point where the curve begins.")}
          image={{
            src: `${ASSETS}/corners-rounded.webp`,
            alt: t("The bar on an iPhone with rounded corners"),
            width: 804,
            height: 560,
          }}
          imageClassName={styles.roundedCorners}
        />
        <CaseImageCard
          chip={t("Straight corners")}
          title={t("16 px of space")}
          text={t("No curve and no home indicator, so more of the page stays visible.")}
          image={{
            src: `${ASSETS}/corners-straight.webp`,
            alt: t("The bar on an iPhone without rounded corners"),
            width: 750,
            height: 500,
          }}
          imageClassName={styles.straightCorners}
        />
      </div>
    </>
  );
}

/* ───────── After the tap ───────── */

export function StickyNextPage({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <CaseHeader
        title={t("No dead ends after the tap")}
        intro={t("A quick start only helps if the next page takes over well. So these moments were part of the design too.")}
      />
      <div data-reveal-children className={`${casePairClass} ${styles.plates}`}>
        <CaseImageCard
          chip={t("Plate not found")}
          title={t("Says what’s wrong, and offers a way on")}
          text={t("“We couldn’t find a vehicle with this number plate.” Continuing without one is right below it.")}
          image={{
            src: `${ASSETS}/plate-not-found.webp`,
            alt: t("The number plate field with an error message, and a link to continue without a number plate"),
            width: 804,
            height: 600,
          }}
        />
        <CaseImageCard
          chip={t("Nothing filled in")}
          title={t("Still on to step one")}
          text={t("An empty field isn’t an error here. The question is simply asked again on the next page.")}
          image={{
            src: `${ASSETS}/plate-empty.webp`,
            alt: t("The same field, empty, at the start of the application"),
            width: 804,
            height: 600,
          }}
        />
      </div>
    </>
  );
}

export function StickyContent({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePhones
      title={t("Something worth scrolling for")}
      text={[
        t("The bar gives the page room to inform. Extra cover got calm cards: a pictogram, a title and one sentence on what it does for you."),
        t("Whoever wants to know more, taps through. Whoever has seen enough, starts right away."),
      ]}
      phones={[
        {
          src: `${ASSETS}/cards-1.webp`,
          alt: t("Cards for roadside assistance and passenger injury cover"),
          width: 640,
          height: 1091,
        },
        {
          src: `${ASSETS}/cards-2.webp`,
          alt: t("Cards for passenger injury cover and legal assistance"),
          width: 640,
          height: 1035,
        },
      ]}
    />
  );
}

/* ───────── Results of the A/B test ───────── */

export function StickyResults({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <ResultsSection
        tag={t("RESULTS")}
        title={t("More people calculate their premium")}
        intro={t("We tested the sticky bar on the a.s.r. health insurance page: some visitors saw it, the others didn’t. The effect was strongest on phones.")}
      >
        <ResultCard
          icon="/icon-card/pie-chart.svg"
          title={t("On phones")}
          figure={t("+21.8%")}
          label={t("premiums calculated")}
          description={t("More visitors went all the way to their premium.")}
          detailStrong={t("7.8% of visits")}
          detail={t("(vs. 6.4% without the bar)")}
        />
        <ResultCard
          icon="/icon-card/users.svg"
          title={t("On phones")}
          figure={t("+11.3%")}
          label={t("applications started")}
          description={t("More visitors went from the page to the first step.")}
          detailStrong={t("25.4% of visits")}
          detail={t("(vs. 22.8% without the bar)")}
        />
      </ResultsSection>
      <div className={styles.resultNotes}>
        <CaseNotes
          notes={[
            {
              icon: `${ASSETS}/icons/eye.svg`,
              title: t("Across all devices too"),
              text: t("With desktop and tablet included, 8.1% more visitors started and 9.1% more calculated their premium."),
            },
            {
              icon: `${ASSETS}/icons/sync.svg`,
              title: t("An extra way in"),
              text: t("On phones, about 1 in 6 visitors who tapped a button used the bar. The regular buttons were used just as often as before."),
            },
            {
              icon: "/icon-card/search.svg",
              title: t("What the test doesn’t say"),
              text: t("It ran for a week, which is too short to say anything about sales. The tested bar had a button, but no number plate field yet."),
            },
          ]}
        />
      </div>
    </>
  );
}

import Image from "next/image";
import { Hanken_Grotesk } from "next/font/google";
import {
  CaseCaption,
  CaseFactCards,
  caseHeadingClass,
  CaseIntro,
  CaseMarker,
  CaseNotes,
  CaseParts,
  CasePhone,
  CasePhones,
  type CaseImage,
} from "@/components/CaseKit/CaseKit";
import { CaseHeader, CasePanel } from "@/components/CasePanel/CasePanel";
import { Eyebrow, Halo } from "@/components/Glass/Glass";
import { Accent, Headline } from "@/components/Headline/Headline";
import { Tag } from "@/components/Tag/Tag";
import { translator, type Lang } from "@/lib/i18n";
import { NL } from "@/texts/nl/fotoreisshop";
import styles from "./FotoreisSections.module.css";
import { Viewfinder } from "./Viewfinder";

const texts = translator(NL);

const ASSETS = "/fotoreisshop";

/** The typeface of the brand, for one card below the fold. */
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], preload: false });

const desktopScreen = (name: string, alt: string): CaseImage => ({
  src: `${ASSETS}/${name}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

const phoneScreen = (name: string, alt: string): CaseImage => ({
  src: `${ASSETS}/m-${name}.webp`,
  alt,
  width: 780,
  height: 1688,
});

/* ───────── Hero ───────── */

/** The desert behind the hero. The viewfinder keeps its place on the balloon in the photo. */
export function FotoreisBackdrop() {
  return (
    <div aria-hidden="true" className={styles.backdrop}>
      <div className={styles.desert}>
        <Image src={`${ASSETS}/desert.webp`} alt="" fill sizes="(min-width: 900px) 165vw, 900px" preload />
        <Viewfinder className={styles.focus} />
      </div>
    </div>
  );
}

export function FotoreisHero({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <div className={styles.hero}>
      <CaseIntro
        eyebrow={t("A travel brand, seen")}
        title={<Headline size="case" lines={[t("Through"), <Accent key="lens">{t("the Lens")}</Accent>]} />}
        text={t("Brand identity and website for Fotoreisshop, which takes photographers to the most photogenic places in the world.")}
      >
        <div className={styles.heroMedia}>
          <CasePhone
            image={phoneScreen(
              "home",
              t("The homepage of Fotoreisshop on a phone: a desert landscape with the line “Ontdek de wereld. Ontwikkel je fotografie.” (discover the world, develop your photography)"),
            )}
            sizes="(min-width: 1800px) 350px, (min-width: 1200px) 290px, 240px"
          />
        </div>
      </CaseIntro>
    </div>
  );
}

export function FotoreisFacts({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CaseFactCards
      lang={lang}
      facts={[
        {
          label: t("Client & Role"),
          value: (
            <>
              Fotoreisshop
              <br />
              UX, UI & Brand Designer
            </>
          ),
        },
        { label: t("Scope"), value: t("UX · UI · Brand identity") },
        { label: t("Platform"), value: t("Website, on desktop and phone") },
        { label: t("Status"), value: t("Live") },
      ]}
    />
  );
}

/* ───────── The photos ───────── */

const PLACES = [
  { image: "morocco", name: "Morocco", alt: "The tanneries of Fez" },
  { image: "scotland", name: "Scotland", alt: "Rock needles above green hills on Skye" },
  { image: "uganda", name: "Uganda", alt: "A young gorilla looking into the lens" },
  { image: "italy", name: "Italy", alt: "Manarola at dusk" },
  { image: "jordan", name: "Jordan", alt: "The Treasury of Petra from above" },
  { image: "dolomites", name: "Dolomites", alt: "Clouds around the peaks of Seceda" },
  { image: "slovenia", name: "Slovenia", alt: "The island of Bled mirrored in the lake" },
  { image: "kenya", name: "Kenya", alt: "Two lions resting in the grass" },
] as const;

export function FotoreisPlaces({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <CaseHeader
        title={t("The photo is the reason to go")}
        intro={t("People book a photo trip for the image they hope to come home with. So the brand has one job: show the place at its best, and help people get there.")}
      />
      <div data-reveal className={styles.strip}>
        {/* Twice, so the strip can go round without a gap. */}
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className={styles.places}>
            {PLACES.map(({ image, name, alt }) => (
              <li key={image}>
                <figure className={styles.place}>
                  <Image
                    src={`${ASSETS}/${image}.webp`}
                    alt={copy ? "" : t(alt)}
                    fill
                    sizes="(min-width: 1800px) 480px, (min-width: 900px) 400px, 250px"
                  />
                  <figcaption>
                    <Viewfinder className={styles.placeName}>{t(name)}</Viewfinder>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </>
  );
}

export function FotoreisIdea({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <div className={styles.idea}>
      <Image
        src={`${ASSETS}/photographer.webp`}
        alt={t("Silhouette of a photographer at sunset")}
        width={1200}
        height={675}
        sizes="(min-width: 600px) 100vw, 711px"
      />
      <div className={`grid-container ${styles.ideaRow}`}>
        <div data-reveal className={styles.ideaQuote}>
          <Viewfinder className={styles.ideaFrame}>
            <Eyebrow>{t("The idea")}</Eyebrow>
            <p>
              &ldquo;{t("Let the photo tell the story. Let the design")} <b>{t("hold the frame")}</b>.&rdquo;
            </p>
          </Viewfinder>
        </div>
      </div>
    </div>
  );
}

/* ───────── The brand ───────── */

export function FotoreisBrand({ lang }: { lang: Lang }) {
  const t = texts(lang);
  const cliffs = { src: `${ASSETS}/faroe.webp`, fill: true, sizes: "(min-width: 1800px) 1480px, (min-width: 1440px) 1110px, 92vw" };
  return (
    <CasePanel>
      <div data-reveal className={styles.brand}>
        <div className={styles.logo}>
          <Image src={`${ASSETS}/logo.svg`} alt={t("Logo of Fotoreisshop")} width={237} height={56} />
        </div>
        <div>
          <Tag type="primary" size="m">
            {t("Brand identity")}
          </Tag>
          <h2 className={`${caseHeadingClass} ${styles.brandTitle}`}>{t("Two corners make a viewfinder")}</h2>
          <p className={`body-text ${styles.paragraph}`}>
            {t("Look through a camera and you see small corners around your subject. Two of them became the signature of the brand: one white, one orange.")}
          </p>
          <p className={`body-text ${styles.paragraph}`}>
            {t("They hold the name in the logo. And on the website they do what they do in a camera: show you where to look.")}
          </p>
        </div>
      </div>
      <div data-reveal className={styles.lens}>
        <Image {...cliffs} alt={t("Sea cliffs on the Faroe Islands, in colour only inside the viewfinder")} className={styles.outside} />
        <Image {...cliffs} alt="" className={styles.inside} />
        <Viewfinder className={styles.lensFrame} />
      </div>
      <CaseNotes
        notes={[
          {
            icon: `${ASSETS}/icons/viewfinder.svg`,
            title: t("Around the name"),
            text: t("The logo is a small viewfinder. It works on any photo and on a plain colour."),
          },
          {
            icon: `${ASSETS}/icons/photo.svg`,
            title: t("Around the promise"),
            text: t("On the homepage the corners frame the headline, in the middle of the landscape."),
          },
          {
            icon: `${ASSETS}/icons/heading.svg`,
            title: t("Next to a heading"),
            text: t("Further down the page a single orange corner is enough to recognise the brand."),
          },
        ]}
      />
    </CasePanel>
  );
}

const COLOURS = [
  {
    image: "balloons",
    hex: "#ff9600",
    ink: "#000",
    name: "Low sun",
    text: "For everything you can tap.",
    alt: "Hot-air balloons in front of an orange sky",
  },
  {
    image: "saksun",
    hex: "#3b4840",
    ink: "#fff",
    name: "Highland shade",
    text: "A calm base for the logo and the menu.",
    alt: "Grass-roofed houses in a dark green valley",
  },
  {
    image: "tuscany",
    hex: "#fff8ee",
    ink: "#000",
    name: "First light",
    text: "A soft background between the photos.",
    alt: "A balloon above misty hills in Tuscany",
  },
  {
    image: "bridge",
    hex: "#000000",
    ink: "#fff",
    name: "Black and white",
    text: "For text that stays out of the way.",
    alt: "A long bridge in black and white",
  },
] as const;

export function FotoreisColours({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="20%" top="0" width="90%" height="80%" strength={0.3} />
      <CaseHeader
        title={t("Colours borrowed from the light")}
        intro={t("The palette feels at home next to the photos, because you find it in them. The orange of the buttons is even in this evening sky, to the exact shade.")}
      />
      <ul data-reveal-children className={styles.colours}>
        {COLOURS.map(({ image, hex, ink, name, text, alt }) => (
          <li key={hex} className={styles.colour} style={{ color: ink, background: hex }}>
            <div className={styles.colourPhoto}>
              <Image
                src={`${ASSETS}/${image}.webp`}
                alt={t(alt)}
                fill
                sizes="(min-width: 1800px) 380px, (min-width: 1200px) 280px, (min-width: 900px) 25vw, 50vw"
              />
            </div>
            <div className={styles.colourText}>
              <p className={styles.hex}>{hex}</p>
              <h3>{t(name)}</h3>
              <p>{t(text)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div data-reveal className={`${hanken.className} ${styles.type}`}>
        <Image
          src={`${ASSETS}/sunbeams.webp`}
          alt={t("Rays of sunlight breaking through dark clouds above Tuscany")}
          fill
          sizes="(min-width: 1800px) 1600px, (min-width: 1440px) 1200px, 100vw"
        />
        <div>
          <p aria-hidden="true" className={styles.letters}>
            Aa
          </p>
          <p className={styles.typeName}>{t("Hanken Grotesk, open and friendly")}</p>
        </div>
        <Viewfinder className={styles.typeSample}>
          <p lang="nl">
            Ontdek de wereld.
            <br />
            Ontwikkel je fotografie.
          </p>
        </Viewfinder>
      </div>
    </>
  );
}

/* ───────── The website ───────── */

const STEPS = [
  {
    screen: "trips",
    title: "Dream",
    text: "Large photos first, then the facts that matter: when, how long and how much.",
    alt: "The overview of all photo trips with filters",
  },
  {
    screen: "calendar",
    title: "Plan",
    text: "The calendar turns it around. Start with the month you can get away.",
    alt: "The travel calendar by month",
  },
  {
    screen: "days",
    title: "Look ahead",
    text: "Every day has its own photo and title. Open one to read more.",
    alt: "The programme of the Kenya trip, day by day",
  },
  {
    screen: "booking",
    title: "Book",
    text: "Three steps, with the chosen trip on top. The guarantees are right there with the form.",
    alt: "The first step of the booking form",
  },
] as const;

/** Desktop screens from 900px up, phones below that: a screen stays readable. */
export function FotoreisJourney({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <>
      <Halo left="-10%" top="10%" width="90%" height="90%" strength={0.3} />
      <CaseHeader
        title={t("From daydream to departure")}
        intro={t("Some people know where they want to go. Others only know when they’re free. The website has a way in for both, and brings them together at the booking.")}
      />
      <ol data-reveal-children className={styles.steps}>
        {STEPS.map(({ screen, title, text, alt }, i) => (
          <li key={screen}>
            <figure>
              <Image
                {...desktopScreen(screen, t(alt))}
                alt={t(alt)}
                sizes="(min-width: 1800px) 770px, (min-width: 1440px) 582px, (min-width: 900px) 48vw, 1px"
                className={styles.desktop}
              />
              <CasePhone image={phoneScreen(screen, t(alt))} sizes="(min-width: 600px) 250px, 44vw" className={styles.mobile} />
              <CaseCaption number={`0${i + 1}`}>{t(title)}</CaseCaption>
            </figure>
            <p className={styles.stepText}>{t(text)}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

const PARTS = [
  {
    title: "The place comes first",
    text: "The photo fills the screen. A dark layer keeps the text on top readable.",
    desktop: { left: "17%", top: "26%" },
    mobile: { left: "-14px", top: "20%" },
  },
  {
    title: "Everything to decide with",
    text: "Price, group size, length and month together in one white card, with the button right there.",
    desktop: { left: "calc(15.2% - 17px)", top: "60%" },
    mobile: { left: "calc(100% - 26px)", top: "46%" },
  },
  {
    title: "Shortcuts for a long page",
    text: "Five links lead to the part you came for, from the day programme to the questions.",
    desktop: { left: "calc(11% - 24px)", top: "93%" },
    mobile: { left: "-14px", top: "93.5%" },
  },
  {
    title: "Trust in the first glance",
    text: "Reviews and three promises sit in a slim bar under the menu, on every page.",
    desktop: { left: "calc(94.5% + 8px)", top: "8.2%" },
    mobile: { left: "calc(100% - 14px)", top: "10%" },
  },
] as const;

export function FotoreisTrip({ lang }: { lang: Lang }) {
  const t = texts(lang);
  const alt = t("The page of the Kenya trip, with a cheetah behind the title and a white card with price and booking button");
  return (
    <CasePanel>
      <CaseHeader
        title={t("One page to fall for a trip")}
        intro={t("The trip page has to do two things at once: make you want to go, and answer everything you need to know first.")}
      />
      <div data-reveal className={`${styles.trip} ${styles.desktop}`}>
        <Image
          src={`${ASSETS}/trip.webp`}
          alt={alt}
          width={2400}
          height={1500}
          sizes="(min-width: 1800px) 1480px, (min-width: 1440px) 1110px, (min-width: 900px) 90vw, 1px"
        />
        {PARTS.map(({ title, desktop }, i) => (
          <CaseMarker key={title} number={i + 1} style={desktop} />
        ))}
      </div>
      <div data-reveal className={`${styles.trip} ${styles.mobile}`}>
        <Image {...phoneScreen("trip", alt)} alt={alt} sizes="280px" />
        {PARTS.map(({ title, mobile }, i) => (
          <CaseMarker key={title} number={i + 1} style={mobile} />
        ))}
      </div>
      <CaseParts className={styles.parts} parts={PARTS.map(({ title, text }) => ({ title: t(title), text: t(text) }))} />
    </CasePanel>
  );
}

export function FotoreisMobile({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <CasePhones
      title={t("Just as strong on a small screen")}
      text={[
        t("On a phone the photos keep their full width and the facts stack neatly underneath."),
        t("On a trip page the price and the button move along at the bottom. Read as long as you like, booking is always one tap away."),
      ]}
      phones={[
        phoneScreen("trips-2", t("A trip card on a phone, with a large photo above the facts")),
        phoneScreen("trip-2", t("The Kenya trip on a phone, with a booking bar at the bottom")),
      ]}
    />
  );
}

/* ───────── The end ───────── */

export function FotoreisVisit({ lang }: { lang: Lang }) {
  const t = texts(lang);
  return (
    <div className={styles.visit}>
      <Image
        src={`${ASSETS}/rainbow.webp`}
        alt={t("A rainbow above a castle in the Scottish Highlands")}
        fill
        sizes="(min-width: 600px) 100vw, 750px"
      />
      <Viewfinder className={styles.visitFrame}>
        <h2 className={caseHeadingClass}>{t("Now go and see it for yourself")}</h2>
        <p>{t("Photos: Fotoreisshop")}</p>
        <a href="https://fotoreisshop.nl/" className={styles.visitButton}>
          {t("Visit fotoreisshop.nl")}
        </a>
      </Viewfinder>
    </div>
  );
}

import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { CasePanel } from "@/components/CasePanel/CasePanel";
import { Glass, Halo } from "@/components/Glass/Glass";
import { Relief } from "@/components/Glass/Relief";
import styles from "./LotusSections.module.css";

/* ───────── Shared ───────── */

const SCREENS = {
  rsvp: "Phone with the opening screen: Eletre, RSVP and secure your spot",
  invite: "Phone with the invite a friend screen in Lotus yellow",
  hotel: "Phone with the hotel info screen",
  location: "Phone with the location screen in Lotus yellow, with the car at the bottom",
  count: "Phone with the countdown screen: See you in Monaco",
};

type Screen = keyof typeof SCREENS;

/** One screen of the website in a phone. */
function Phone({
  screen,
  sizes,
  eager = false,
  className,
}: {
  screen: Screen;
  sizes: string;
  /** Above the fold: load right away. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`/lotus/${screen}.webp`}
      alt={SCREENS[screen]}
      width={532}
      height={1080}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`${styles.phone}${className ? ` ${className}` : ""}`}
    />
  );
}

/** Title with a line of text, used in every list on this page. */
function Item({ title, text, className }: { title: string; text: string; className?: string }) {
  return (
    <div className={className}>
      <h3 className={styles.itemTitle}>{title}</h3>
      <p className={styles.itemText}>{text}</p>
    </div>
  );
}

/* ───────── Hero ───────── */

export function LotusHero() {
  return (
    <header className={styles.hero}>
      <Halo left="-10%" top="-60px" width="60%" height="600px" strength={0.2} tone="blue" />
      <div className={styles.heroText}>
        <p className={styles.heroEyebrow}>Digital campaign for</p>
        <h1>
          <Relief name="lotus-cars" alt="Lotus Cars" eager />
        </h1>
        <div className={styles.heroSubtitle}>
          <p className={styles.heroLead}>See you in Monaco</p>
          <p>
            The event website for the European kick-off of the Lotus Limitless Tour, where guests
            could see the new all-electric Eletre in person.
          </p>
        </div>
      </div>
      <div className={styles.heroMedia}>
        <Halo left="-12%" top="-2%" width="120%" height="100%" strength={0.26} tone="yellow" />
        <Image
          src="/product-cards/lotus-cars.webp"
          alt="Side view of the grey Lotus Eletre"
          width={800}
          height={760}
          sizes="(min-width: 1800px) 800px, (min-width: 1440px) 680px, (min-width: 1200px) 560px, (min-width: 900px) 430px, 85vw"
          className={styles.car}
          preload
        />
        <Phone
          screen="rsvp"
          sizes="(min-width: 1800px) 292px, (min-width: 1440px) 236px, (min-width: 1200px) 196px, (min-width: 900px) 164px, 35vw"
          eager
          className={styles.heroPhone}
        />
      </div>
    </header>
  );
}

/* ───────── Facts ───────── */

const FACTS = [
  { label: "Role", value: "UX, UI & Visual Design" },
  { label: "Client", value: "Lotus Cars" },
  { label: "Project", value: "Lotus Limitless Tour, Monaco" },
  { label: "Car", value: "Lotus Eletre" },
];

export function LotusFacts() {
  return (
    <section aria-label="Facts" className={styles.facts}>
      <Glass reveal className={styles.factsCard}>
        <dl className={styles.factsList}>
          {FACTS.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Glass>
    </section>
  );
}

/* ───────── Private preview ───────── */

const PREVIEW = [
  {
    src: "/lotus/preview-invitation.webp",
    alt: "Desktop page with the title Eletre, a letter to partners and a photo of the car",
    width: 825,
    height: 768,
    sizes:
      "(min-width: 1800px) 606px, (min-width: 1440px) 452px, (min-width: 1200px) 378px, (min-width: 900px) 772px, 90vw",
    title: "The invitation",
    text: "A letter to partners, with one button to book a day.",
  },
  {
    src: "/lotus/preview-booking.webp",
    alt: "Dark booking form with yellow lines and a yellow confirm button",
    width: 463,
    height: 465,
    sizes:
      "(min-width: 1800px) 562px, (min-width: 1440px) 420px, (min-width: 1200px) 350px, (min-width: 900px) 370px, (min-width: 600px) 45vw, 90vw",
    title: "The booking",
    text: "Name, email and diet, plus a promise to keep the car a secret.",
  },
  {
    src: "/lotus/preview-details.webp",
    alt: "Long desktop page with the car, the location, three key figures and the interior",
    width: 828,
    height: 1395,
    sizes:
      "(min-width: 1800px) 336px, (min-width: 1440px) 250px, (min-width: 1200px) 210px, (min-width: 900px) 370px, (min-width: 600px) 45vw, 90vw",
    title: "The details",
    text: "The address, travel times and parking, next to the car.",
  },
];

export function LotusPreview() {
  return (
    <>
      <Halo left="25%" top="120px" width="80%" height="80%" strength={0.13} tone="yellow" />
      <Halo left="-10%" top="0" width="70%" height="85%" strength={0.3} />
      <div data-reveal className={styles.sectionHead}>
        <h2 className={styles.heading}>First, a private preview</h2>
        <p className="body-text">
          Before the world saw the car, partners were invited to Vianen in the Netherlands, in March
          2022. They got their own page.
        </p>
      </div>
      <ul data-reveal-children className={styles.preview}>
        {PREVIEW.map(({ title, text, alt, ...image }) => (
          <li key={title}>
            <Image {...image} alt={alt} className={styles.previewImage} />
            <Item title={title} text={text} />
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────── Five screens ───────── */

const PARTS: { screen: Screen; title: string; text: string }[] = [
  {
    screen: "rsvp",
    title: "Secure your spot",
    text: "The invitation opens with the car and one question: are you coming?",
  },
  {
    screen: "invite",
    title: "Invite a friend",
    text: "Guests share the event through WhatsApp, email or Facebook.",
  },
  {
    screen: "hotel",
    title: "Stay the night",
    text: "Hotel suggestions, with an address and a phone number.",
  },
  {
    screen: "location",
    title: "Find the way",
    text: "The address in Monaco and two places to park.",
  },
  {
    screen: "count",
    title: "Count down",
    text: "Days, hours, minutes and seconds until the event starts.",
  },
];

export function LotusScreens() {
  return (
    <>
      <Halo left="5%" top="60px" width="90%" height="90%" strength={0.32} />
      <div data-reveal className={styles.sectionHead}>
        <h2 className={styles.heading}>Then Monaco: everything on one website</h2>
        <p className="body-text">
          The site for the main event takes a guest from the invitation to the front door. Each part
          answers one question, on one screen.
        </p>
      </div>
      <ul data-reveal-children className={styles.screens}>
        {PARTS.map(({ screen, title, text }) => (
          <li key={screen}>
            <Phone
              screen={screen}
              sizes="(min-width: 1800px) 282px, (min-width: 1440px) 211px, (min-width: 1200px) 178px, (min-width: 900px) 220px, (min-width: 600px) 214px, 40vw"
            />
            <Item title={title} text={text} className={styles.screenText} />
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────── Every screen ───────── */

const TABLETS = [
  {
    src: "/lotus/tablet-location.webp",
    alt: "Tablet with the yellow location page",
    width: 1019,
    height: 780,
    title: "Location",
    text: "The car runs off the screen, the address stands next to it.",
  },
  {
    src: "/lotus/tablet-countdown.webp",
    alt: "Tablet with the countdown: See you in Monaco",
    width: 1018,
    height: 779,
    title: "Countdown",
    text: "A yellow photo, a short line and four numbers.",
  },
  {
    src: "/lotus/tablet-calendar.webp",
    alt: "Tablet with a calendar to choose a date and time",
    width: 1018,
    height: 780,
    title: "Pick a time",
    text: "Guests choose the date and confirm in one window.",
  },
];

export function LotusDevices() {
  return (
    <>
      <Halo left="10%" top="140px" width="80%" height="40%" strength={0.16} tone="yellow" />
      <Halo left="10%" top="35%" width="90%" height="65%" strength={0.34} />
      <div data-reveal className={styles.sectionHead}>
        <h2 className={styles.heading}>The same site on every screen</h2>
        <p className="body-text">
          From a large desktop screen to a tablet: the parts stay the same, only the layout changes.
        </p>
      </div>
      <div data-reveal className={styles.devices}>
        <Image
          src="/lotus/devices.webp"
          alt="A desktop screen with the title Eletre, a laptop with the yellow location page and a laptop with the countdown"
          width={2400}
          height={1125}
          sizes="(min-width: 1800px) 1400px, (min-width: 1440px) 1160px, (min-width: 1200px) 980px, 100vw"
        />
      </div>
      <ul data-reveal-children className={styles.tablets}>
        {TABLETS.map(({ title, text, alt, ...image }) => (
          <li key={title}>
            <Image
              {...image}
              alt={alt}
              sizes="(min-width: 1800px) 496px, (min-width: 1440px) 371px, (min-width: 1200px) 311px, (min-width: 900px) 242px, (min-width: 600px) 50vw, 90vw"
              className={styles.tablet}
            />
            <Item title={title} text={text} className={styles.tabletText} />
          </li>
        ))}
      </ul>
    </>
  );
}

/* ───────── Visual style ───────── */

const CHOICES = [
  {
    title: "One colour does the talking",
    text: "Yellow fills a whole screen or marks one line. Black and white do the rest.",
  },
  {
    title: "Big, light letters",
    text: "Thin capitals give the titles space, also on a small screen.",
  },
  {
    title: "An arrow leads the way",
    text: "The same arrow stands above each part and points to the content.",
  },
  {
    title: "The car breaks the frame",
    text: "Photos run to the edge of the screen, so the car feels bigger than the phone.",
  },
];

const COLORS = [
  { name: "Lotus yellow", className: styles.yellow },
  { name: "Black", className: styles.black },
  { name: "White", className: styles.white },
];

export function LotusStyle() {
  return (
    <>
      <Halo left="-5%" top="40px" width="70%" height="800px" strength={0.13} tone="yellow" />
      <Halo left="30%" top="-40px" width="70%" height="800px" strength={0.34} />
      <CasePanel>
        <div className={styles.style}>
          <h2 data-reveal className={`${styles.heading} ${styles.styleTitle}`}>
            Yellow, black and a lot of space
          </h2>
          <div data-reveal className={styles.detail}>
            <Image
              src="/lotus/location.webp"
              alt="Detail of the location screen: arrow, thin title and yellow background"
              width={532}
              height={1080}
              sizes="(min-width: 600px) 764px, 100vw"
            />
          </div>
          <ul data-reveal aria-label="Colours" className={styles.colors}>
            {COLORS.map(({ name, className }) => (
              <li key={name} className={className}>
                {name}
              </li>
            ))}
          </ul>
          <ul data-reveal-children className={styles.choices}>
            {CHOICES.map(({ title, text }) => (
              <li key={title}>
                <Item title={title} text={text} />
              </li>
            ))}
          </ul>
        </div>
      </CasePanel>
    </>
  );
}

/* ───────── Mobile ───────── */

const MOBILE = [
  {
    title: "Choose a language first",
    text: "The language menu sits at the top of the opening screen.",
  },
  {
    title: "Ready to tap",
    text: "Large share buttons, and hotel numbers in link colour.",
  },
  {
    title: "Short text",
    text: "A title, a few lines and the details a guest needs.",
  },
];

export function LotusMobile() {
  const sizes = "(min-width: 1800px) 300px, (min-width: 1440px) 250px, 216px";
  return (
    <div className={styles.mobile}>
      <div className={styles.mobileText}>
        <div data-reveal>
          <h2 className={styles.heading}>Made for the phone in your hand</h2>
          <p className={`body-text ${styles.mobileIntro}`}>
            An invitation is opened on the go, and so is the route on the day itself.
          </p>
        </div>
        <ul data-reveal-children className={styles.mobileList}>
          {MOBILE.map(({ title, text }) => (
            <li key={title}>
              <Item title={title} text={text} />
            </li>
          ))}
        </ul>
      </div>
      <div data-reveal className={styles.duo}>
        <Halo left="-16%" top="-2%" width="134%" height="102%" strength={0.2} tone="yellow" />
        <Phone screen="hotel" sizes={sizes} className={styles.duoBack} />
        <Phone screen="count" sizes={sizes} className={styles.duoFront} />
      </div>
    </div>
  );
}

/* ───────── Recommendation ───────── */

export function LotusRecommendation() {
  return (
    <>
      <Halo left="-4%" top="20px" width="50%" height="420px" strength={0.16} tone="yellow" />
      <Halo left="30%" top="-20px" width="70%" height="460px" strength={0.34} />
      <CasePanel>
        <figure data-reveal className={styles.recommendation}>
          <blockquote>
            <p className={styles.quoteLead}>
              “Mickey is fantastic to work with. He combines a strong knowledge of UX with great
              design skills and zero ego.
            </p>
            <p className={styles.quoteRest}>
              He can easily tell clients what the best options are, but also listen and collaborate
              very well on other’s ideas. As part of my team, he worked on designing and launching
              complex brand websites, eCom sites and IOT interface designs.”
            </p>
          </blockquote>
          <Image
            src="/lotus/fanny-favre.webp"
            alt="Portrait of Fanny Favre"
            width={480}
            height={480}
            sizes="(min-width: 1800px) 260px, (min-width: 1440px) 220px, (min-width: 1200px) 184px, 150px"
            className={styles.portrait}
          />
          <figcaption>
            <span className={styles.itemTitle}>Fanny Favre</span>
            <span className={styles.itemText}>Event Manager, Lotus Cars Europe</span>
          </figcaption>
        </figure>
      </CasePanel>
    </>
  );
}

/* ───────── Closing ───────── */

export function LotusClosing() {
  return (
    <>
      <Halo left="15%" top="-60px" width="70%" height="420px" strength={0.36} />
      <div data-reveal className={styles.closing}>
        <p className={styles.closingLine}>
          One event in Monaco. <br />
          <span>One clear way in.</span>
        </p>
        <div className={styles.closingButtons}>
          <Button type="primary" size="s" href="/latest-work">
            View more work
          </Button>
          <Button type="secondary" size="s" href="/contact">
            Contact me
          </Button>
        </div>
      </div>
    </>
  );
}

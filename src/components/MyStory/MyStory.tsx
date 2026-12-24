import { Glass, Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./MyStory.module.css";

export function MyStory() {
  return (
    <section className={styles.section}>
      <Halo left="-6%" top="-60px" width="70%" height="600px" strength={0.22} tone="blue" />
      <Glass layers={2} radius={28} glow className={styles.panel}>
        <div data-reveal className={styles.text}>
          <SectionHeading align="start">My story</SectionHeading>
          <p className={styles.subheading}>Design has always been part of my life!</p>
          <div className={styles.body}>
            <p>
              I&rsquo;ve been designing for as long as I can remember. As a kid, I
              would redesign game covers and LP artwork simply because I thought
              they could be better. That curiosity eventually took me to the
              Grafisch Lyceum and later to the Willem de Kooning Academy, where
              design became more than an interest, it became my profession.
            </p>
            <p>
              I started my career in branding, creating visual identities and
              shaping how brands express themselves. Over time, my curiosity
              shifted from how things look to how they work, how people behave
              and why they make certain choices.
            </p>
            <p>
              That led me into digital product design, where I could bring
              business, human behaviour and design together to create meaningful
              value.
            </p>
            <p>
              Today, my work can range from the smallest visual detail to
              untangling complex end-to-end journeys and turning them into
              simple, intuitive digital experiences. Different challenges, but
              still driven by the same curiosity I had when redesigning those
              covers: how can this be better, for the people using it and the
              purpose it needs to serve?
            </p>
          </div>
        </div>
        <div data-reveal className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element -- an oversized,
              shifted crop that object-fit can't express */}
          <img
            src="/my-story/photo.webp"
            alt="Portret van Mickey Aipassa"
            className={styles.photoImg}
            loading="lazy"
          />
        </div>
      </Glass>
    </section>
  );
}

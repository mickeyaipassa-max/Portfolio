import { Halo } from "@/components/Glass/Glass";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./PhotoTextCard.module.css";

/**
 * Oversized-image crop, in percentages of the photo box. Omitted for a plain
 * object-fit: cover fill.
 */
type Crop = { width: string; height: string; left: string; top: string };

export type PhotoTextCardPhoto = { src: string; alt: string; crop?: Crop };

export type PhotoTextCardProps = {
  backPhoto: PhotoTextCardPhoto;
  frontPhoto: PhotoTextCardPhoto;
  heading: string;
  /** Second heading line. */
  headingSecondLine?: string;
  subheading?: string;
  paragraphs: string[];
  /** Screens of a product instead of photos: softer edge, no coloured glow. */
  screens?: boolean;
};

function PhotoImage({ photo }: { photo: PhotoTextCardPhoto }) {
  return (
    // Free crops that object-fit can't express.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      alt={photo.alt}
      className={photo.crop ? styles.cropped : styles.cover}
      style={photo.crop}
      loading="lazy"
    />
  );
}

export function PhotoTextCard({
  backPhoto,
  frontPhoto,
  heading,
  headingSecondLine,
  subheading,
  paragraphs,
  screens = false,
}: PhotoTextCardProps) {
  return (
    <section className={`${styles.card}${screens ? ` ${styles.screens}` : ""}`}>
      <Halo left="0%" top="-40px" width="60%" height="600px" strength={0.24} />
      <div data-reveal className={styles.photos}>
        <div className={`${styles.photo} ${styles.back}`}>
          <PhotoImage photo={backPhoto} />
        </div>
        <div className={`${styles.photo} ${styles.front}`}>
          <PhotoImage photo={frontPhoto} />
        </div>
      </div>
      <div data-reveal className={styles.text}>
        <SectionHeading align="start">
          {heading}
          {headingSecondLine && (
            <>
              {" "}
              <br />
              {headingSecondLine}
            </>
          )}
        </SectionHeading>
        {subheading && <p className={styles.subheading}>{subheading}</p>}
        <div className={styles.body}>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

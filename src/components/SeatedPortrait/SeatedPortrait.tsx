import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import styles from "./SeatedPortrait.module.css";

/*
 * Mickey in the armchair, with a shadow on the wall behind and on the floor.
 * Drawn on a 366 × 480 box. The parent positions it through CSS variables:
 *   --unit       length of one design pixel (sets the size)
 *   --wall-from, --wall-to   fade-in of the wall shadow, in design pixels
 * With `photo={false}` only the shadow on the floor is drawn, for a scene that
 * places SeatedPhoto itself. There the light comes from behind, so the shadow
 * falls towards the viewer.
 */
export function SeatedPortrait({
  lang,
  className,
  photo = true,
}: {
  lang: Lang;
  className?: string;
  photo?: boolean;
}) {
  const shadow = (name: string) => (
    <Image src="/glass/seated.webp" alt="" width={366} height={480} sizes="128px" className={`${styles.shadow} ${name}`} />
  );
  return (
    <div className={`${styles.portrait}${className ? ` ${className}` : ""}`}>
      {photo && (
        <>
          <div aria-hidden="true" className={styles.floorLight} />
          <div aria-hidden="true" className={styles.wall}>
            {shadow(styles.wallFar)}
            {shadow(styles.wallNear)}
          </div>
        </>
      )}
      {photo ? (
        <div aria-hidden="true" className={styles.floor}>
          {shadow(styles.floorShadow)}
        </div>
      ) : (
        <div aria-hidden="true" className={styles.frontShadow} />
      )}
      <i aria-hidden="true" className={`${styles.contact} ${styles.contact1}`} />
      <i aria-hidden="true" className={`${styles.contact} ${styles.contact2}`} />
      <i aria-hidden="true" className={`${styles.contact} ${styles.contact3}`} />
      <i aria-hidden="true" className={`${styles.contact} ${styles.contact4}`} />
      {photo && <SeatedPhoto lang={lang} />}
    </div>
  );
}

export const PORTRAIT_ALT: Record<Lang, string> = {
  en: "Portrait of Mickey Aipassa",
  nl: "Portret van Mickey Aipassa",
};

/** Only the photo, in the top left corner of its positioned parent. */
export function SeatedPhoto({ lang, src = "/glass/seated.webp" }: { lang: Lang; src?: string }) {
  return (
    <Image
      src={src}
      alt={PORTRAIT_ALT[lang]}
      width={366}
      height={480}
      sizes="(min-width: 1800px) 580px, (min-width: 900px) 490px, 380px"
      className={styles.photo}
      loading="eager"
      fetchPriority="high"
    />
  );
}

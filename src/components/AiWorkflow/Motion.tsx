"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import styles from "./Motion.module.css";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function Video({
  name,
  width,
  height,
  label,
  className,
}: {
  name: string;
  width: number;
  height: number;
  label: string;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  // Off for visitors who turned off motion on their device.
  const playing = !useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const [inView, setInView] = useState(false);

  // Nothing is downloaded or played until the video is on screen. The version
  // for the other viewport is display: none, so it never gets there.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing && inView) {
      // Rejected when the browser blocks autoplay: the poster stays visible.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, inView]);

  return (
    <video
      ref={ref}
      className={`${styles.video} ${className}`}
      src={`/ai-workflow/${name}.mp4`}
      poster={`/ai-workflow/${name}.webp`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
    />
  );
}

/** The Toggle Card film: on phones a taller cut with larger captions. */
export function ToggleCardFilm({ label }: { label: string }) {
  return (
    <>
      <Video
        name="toggle-card-film-mobile"
        width={960}
        height={700}
        label={label}
        className={styles.small}
      />
      <Video
        name="toggle-card-film"
        width={1440}
        height={810}
        label={label}
        className={styles.large}
      />
    </>
  );
}

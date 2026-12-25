"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Button } from "@/components/Button/Button";
import styles from "./Motion.module.css";

/*
 * One switch for everything that moves on the AI workflow page. It starts from
 * the visitor's own setting (prefers-reduced-motion); the button overrules it.
 * CSS animations read the state from `data-motion`.
 */

const MotionContext = createContext({ playing: true, toggle: () => {} });

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function MotionArea({ className, children }: { className?: string; children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  // null: no choice made yet, follow the visitor's setting.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;

  return (
    <MotionContext value={{ playing, toggle: () => setChoice(!playing) }}>
      <div className={className} data-motion={choice === null ? "auto" : choice ? "play" : "pause"}>
        {children}
      </div>
    </MotionContext>
  );
}

export function MotionButton() {
  const { playing, toggle } = useContext(MotionContext);
  return (
    <Button type="secondary" size="s" onClick={toggle}>
      {playing ? "Pause animations" : "Play animations"}
    </Button>
  );
}

/** The same switch as a small round button, for next to an image. */
export function MotionIconButton({ className }: { className?: string }) {
  const { playing, toggle } = useContext(MotionContext);
  return (
    <button
      type="button"
      className={`${styles.iconButton}${className ? ` ${className}` : ""}`}
      aria-label={playing ? "Pause animation" : "Play animation"}
      onClick={toggle}
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d={playing ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
      </svg>
    </button>
  );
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
  const { playing } = useContext(MotionContext);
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

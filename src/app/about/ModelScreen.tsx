"use client";

import { useEffect, useRef } from "react";

import styles from "./about.module.css";

type Props = {
  poster: string;
  video: string;
};

/** Plays the on-screen model loop. Reduced motion keeps the still poster. */
export function ModelScreen({ poster, video }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) {
        element.pause();
        return;
      }
      void element.play().catch(() => undefined);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className={styles.modelVideo}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}

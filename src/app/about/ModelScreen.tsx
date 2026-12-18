"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./about.module.css";

export type StructureSlide = {
  label: string;
  src: string;
  video?: string;
};

type Props = {
  structures: readonly StructureSlide[];
};

const holdMs = 7000;

export function ModelScreen({ structures }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activeRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clearTimer = () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = null;
    };

    const show = (index: number) => {
      const next = ((index % structures.length) + structures.length) % structures.length;
      activeRef.current = next;
      setActive(next);
      clearTimer();
      const slide = structures[next];
      const video = videoRef.current;
      if (!slide || motion.matches) {
        video?.pause();
        return;
      }
      if (slide.video && video) {
        try {
          video.currentTime = 0;
        } catch {
          /* Metadata may not be ready on the first play. */
        }
        void video.play().catch(() => {
          timerRef.current = window.setTimeout(() => show(next + 1), holdMs);
        });
        return;
      }
      video?.pause();
      timerRef.current = window.setTimeout(() => show(next + 1), holdMs);
    };

    const onEnded = () => {
      if (structures[activeRef.current]?.video) show(activeRef.current + 1);
    };

    const video = videoRef.current;
    video?.addEventListener("ended", onEnded);
    show(0);

    const onMotion = () => show(activeRef.current);
    motion.addEventListener("change", onMotion);

    return () => {
      clearTimer();
      video?.removeEventListener("ended", onEnded);
      motion.removeEventListener("change", onMotion);
    };
  }, [structures]);

  return (
    <div className={styles.modelBackdrop} aria-hidden="true">
      {structures.map((slide, index) => (
        <div key={slide.label} className={styles.modelSlide} data-active={index === active ? "true" : "false"}>
          {slide.video ? (
            <video
              ref={videoRef}
              className={styles.modelVideo}
              poster={slide.src}
              muted
              playsInline
              preload="metadata"
              tabIndex={-1}
            >
              <source src={slide.video} type="video/mp4" />
            </video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={slide.src} alt="" className={styles.modelVideo} />
          )}
        </div>
      ))}
    </div>
  );
}

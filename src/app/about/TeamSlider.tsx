"use client";

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import styles from "./about.module.css";

type Member = {
  name: string;
  role: string;
  group?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

type TeamSliderProps = {
  members: readonly Member[];
};

const CARD_WIDTH = 320; // px
const CARD_GAP = 24; // px
const SCROLL_SPEED = 36; // px per second
const CLONE_COUNT = 3;

export function TeamSlider({ members }: TeamSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; scrollLeft: number } | null>(null);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const targetRef = useRef<number | null>(null);
  const settleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);

  const paddingLeft = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;
  }, []);

  const loopWidth = useCallback(() => {
    const track = trackRef.current;
    const firstReal = track?.children[CLONE_COUNT] as HTMLElement | undefined;
    const firstTrailingClone = track?.children[CLONE_COUNT + members.length] as HTMLElement | undefined;
    if (!firstReal || !firstTrailingClone) return 0;
    return firstTrailingClone.offsetLeft - firstReal.offsetLeft;
  }, [members.length]);

  const nearestMemberIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const pad = paddingLeft();
    const cards = Array.from(track.children) as HTMLElement[];
    let nearest = CLONE_COUNT;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - pad - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    return Math.max(0, Math.min(members.length - 1, nearest - CLONE_COUNT));
  }, [members.length, paddingLeft]);

  const wrapScroll = useCallback(() => {
    const track = trackRef.current;
    const width = loopWidth();
    if (!track || width <= 0) return;
    const start = ((track.children[CLONE_COUNT] as HTMLElement | undefined)?.offsetLeft ?? 0) - paddingLeft();
    if (track.scrollLeft >= start + width - 1) track.scrollLeft -= width;
    else if (track.scrollLeft < start - 1) track.scrollLeft += width;
  }, [loopWidth, paddingLeft]);

  const scrollCardIntoPlace = useCallback(
    (card: HTMLElement) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollLeft = card.offsetLeft - paddingLeft();
    },
    [paddingLeft],
  );

  useEffect(() => {
    const updateDimensions = () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;
      const containerWidth = container.offsetWidth;
      const trackStyle = getComputedStyle(track);
      const padding =
        (Number.parseFloat(trackStyle.paddingLeft) || 0) + (Number.parseFloat(trackStyle.paddingRight) || 0);
      const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap) || CARD_GAP;

      let nextPerView = 1;
      if (containerWidth >= 1024) nextPerView = 3;
      else if (containerWidth >= 768) nextPerView = 2;

      const fitWidth = (containerWidth - padding - gap * (nextPerView - 1)) / nextPerView;
      setCardWidth(Math.max(160, fitWidth));
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const card = track?.children[indexRef.current + CLONE_COUNT] as HTMLElement | undefined;
    if (!track || !card) return;
    scrollCardIntoPlace(card);
  }, [cardWidth, scrollCardIntoPlace]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(48, now - last);
      last = now;
      if (!pausedRef.current && !motion.matches && targetRef.current === null) {
        track.scrollLeft += (SCROLL_SPEED * elapsed) / 1000;
        wrapScroll();
        const nextIndex = nearestMemberIndex();
        if (nextIndex !== indexRef.current) {
          indexRef.current = nextIndex;
          setCurrentIndex(nextIndex);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [cardWidth, nearestMemberIndex, wrapScroll]);

  const clonedMembers = [
    ...members.slice(-CLONE_COUNT),
    ...members,
    ...members.slice(0, CLONE_COUNT),
  ];

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const card = track?.children[index + CLONE_COUNT] as HTMLElement | undefined;
      if (!track || !card) return;
      const left = card.offsetLeft - paddingLeft();
      targetRef.current = left;
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        const current = trackRef.current;
        if (!current || targetRef.current === null) return;
        if (Math.abs(current.scrollLeft - targetRef.current) > 2) current.scrollLeft = targetRef.current;
        targetRef.current = null;
      }, 700);
      track.scrollTo({ left, behavior: "smooth" });
      setCurrentIndex(index);
    },
    [paddingLeft],
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    pausedRef.current = true;
    setIsDragging(true);
    const track = trackRef.current;
    if (track) {
      setDragStart({ x: e.clientX, scrollLeft: track.scrollLeft });
    }
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStart || !trackRef.current) return;
    const deltaX = dragStart.x - e.clientX;
    trackRef.current.scrollLeft = dragStart.scrollLeft + deltaX;
    wrapScroll();
  };

  const handleMouseUp = () => {
    if (!isDragging || !dragStart || !trackRef.current) return;
    wrapScroll();
    scrollToIndex(nearestMemberIndex());
    setIsDragging(false);
    setDragStart(null);
    pausedRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    pausedRef.current = true;
    const track = trackRef.current;
    if (track) {
      setTouchStart(e.touches[0].clientX);
      setDragStart({ x: e.touches[0].clientX, scrollLeft: track.scrollLeft });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null || !dragStart || !trackRef.current) return;
    const deltaX = dragStart.x - e.touches[0].clientX;
    trackRef.current.scrollLeft = dragStart.scrollLeft + deltaX;
    wrapScroll();
  };

  const handleTouchEnd = () => {
    if (touchStart === null || !trackRef.current) return;
    wrapScroll();
    scrollToIndex(nearestMemberIndex());
    setTouchStart(null);
    setDragStart(null);
    pausedRef.current = false;
  };

  return (
    <div
      className={styles.sliderContainer}
      ref={containerRef}
      role="region"
      aria-label="Team members slider"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={styles.sliderTrack}
        ref={trackRef}
        tabIndex={0}
        aria-label="Team members"
        style={{
          gap: CARD_GAP,
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollToIndex((currentIndex + 1) % members.length);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollToIndex((currentIndex - 1 + members.length) % members.length);
          }
        }}
      >
        {clonedMembers.map((member, index) => (
          <figure
            key={`${member.name}-${index}`}
            className={`${styles.sliderCard} ${index === currentIndex + CLONE_COUNT ? styles.active : ""} ${index === currentIndex + CLONE_COUNT - 1 || index === currentIndex + CLONE_COUNT + 1 ? styles.adjacent : ""}`}
            style={{
              width: cardWidth,
              flexShrink: 0,
            }}
          >
            <div className={styles.cardInner}>
              <div className={styles.imageWrapper}>
                <Image
                  src={member.image.src}
                  alt={member.image.alt}
                  width={member.image.width}
                  height={member.image.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={styles.cardImage}
                  loading="lazy"
                />
                <div className={styles.imageOverlay} />
              </div>

              <figcaption className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardName}>{member.name}</span>
                  <span className={styles.cardRole}>
                    {"group" in member && member.group ? member.group : member.role}
                  </span>
                </div>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      <div className={styles.dotsContainer} aria-label="Slide navigation">
        {members.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.active : ""}`}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

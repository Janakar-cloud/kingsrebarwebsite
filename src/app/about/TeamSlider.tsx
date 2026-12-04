"use client";

import { useEffect, useRef, useState, useCallback } from "react";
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

export function TeamSlider({ members }: TeamSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; scrollLeft: number } | null>(null);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const autoPlayRef = useRef<number | undefined>(undefined);
  const scrollAnimationRef = useRef<{ frameId: number; isScrolling: boolean }>({
    frameId: 0,
    isScrolling: false,
  });
  const [hoveredArrow, setHoveredArrow] = useState<"prev" | "next" | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Calculate responsive card width and cards per view
  useEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.offsetWidth;

      if (containerWidth >= 1024) {
        setCardWidth(340);
        setCardsPerView(3);
      } else if (containerWidth >= 768) {
        setCardWidth(300);
        setCardsPerView(2);
      } else {
        setCardWidth(containerWidth - 48); // full width minus padding
        setCardsPerView(1);
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Initialize scroll position for infinite loop
  useEffect(() => {
    if (!trackRef.current || initialized) return;

    const track = trackRef.current;
    // Start at the first "real" card (index 2, after prepended clones)
    const initialScroll = 2 * (cardWidth + CARD_GAP);
    track.scrollLeft = initialScroll;
    setInitialized(true);
  }, [trackRef, cardWidth, initialized]);

  // Auto-scroll on arrow hover - using refs for stable tracking
  useEffect(() => {
    if (!hoveredArrow || !trackRef.current) return;

    const track = trackRef.current;
    const scrollStep = 4;
    const direction = hoveredArrow === "next" ? 1 : -1;

    scrollAnimationRef.current.isScrolling = true;

    const animateScroll = () => {
      if (!scrollAnimationRef.current.isScrolling || !trackRef.current || hoveredArrow === null) {
        return;
      }

      const trackEl = trackRef.current;
      const maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
      const newScrollLeft = trackEl.scrollLeft + direction * scrollStep;

      // Check bounds - stop at edges
      if (newScrollLeft <= 0 || newScrollLeft >= maxScroll) {
        scrollAnimationRef.current.isScrolling = false;
        return;
      }

      trackEl.scrollLeft = newScrollLeft;
      scrollAnimationRef.current.frameId = requestAnimationFrame(animateScroll);
    };

    scrollAnimationRef.current.frameId = requestAnimationFrame(animateScroll);

    return () => {
      scrollAnimationRef.current.isScrolling = false;
      if (scrollAnimationRef.current.frameId) {
        cancelAnimationFrame(scrollAnimationRef.current.frameId);
      }
    };
  }, [hoveredArrow]);

  // Scroll sync for drag end detection and infinite loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let scrollTimeout: number;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        if (!isDragging) {
          // Infinite loop logic
          const cardWithGap = cardWidth + CARD_GAP;
          const maxScroll = track.scrollWidth - track.clientWidth;
          const scrollLeft = track.scrollLeft;

          // If at the end clones, jump to start clones
          if (scrollLeft >= maxScroll - cardWithGap) {
            track.scrollLeft = 2 * cardWithGap;
            setCurrentIndex(0);
          }
          // If at the start clones, jump to end clones
          else if (scrollLeft <= cardWithGap) {
            track.scrollLeft = maxScroll - 3 * cardWithGap;
            setCurrentIndex(members.length - 1);
          }
          // Otherwise update current index based on scroll position
          else {
            const nearestIndex = Math.round((scrollLeft - 2 * cardWithGap) / cardWithGap);
            const clampedIndex = Math.max(0, Math.min(members.length - 1, nearestIndex));
            if (clampedIndex !== currentIndex) {
              setCurrentIndex(clampedIndex);
            }
          }
        }
      }, 150);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [cardWidth, currentIndex, isDragging, members.length]);

  // Clone first and last cards for infinite scroll effect
  const clonedMembers = [
    ...members.slice(-2), // last 2 for prepend
    ...members,
    ...members.slice(0, 2), // first 2 for append
  ];

  const totalCards = clonedMembers.length;

  // Smooth scroll to index
  const scrollToIndex = useCallback((index: number) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const cardWithGap = cardWidth + CARD_GAP;
    const scrollAmount = (index + 2) * cardWithGap; // +2 for prepended clones
    track.scrollTo({ left: scrollAmount, behavior: "smooth" });
    setCurrentIndex(index);
  }, [cardWidth]);

  // Next/Previous
  const goNext = useCallback(() => {
    scrollToIndex((currentIndex + 1) % members.length);
  }, [currentIndex, members.length, scrollToIndex]);

  const goPrev = useCallback(() => {
    scrollToIndex((currentIndex - 1 + members.length) % members.length);
  }, [currentIndex, members.length, scrollToIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goPrev, goNext]);

  // Mouse drag handling
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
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
    trackRef.current!.scrollLeft = dragStart.scrollLeft + deltaX;
  };

  const handleMouseUp = () => {
    if (!isDragging || !dragStart || !trackRef.current) return;
    const track = trackRef.current;
    const cardWithGap = cardWidth + CARD_GAP;
    const scrollLeft = track.scrollLeft;
    const nearestIndex = Math.round((scrollLeft - 2 * cardWithGap) / cardWithGap);
    const clampedIndex = Math.max(0, Math.min(members.length - 1, nearestIndex));
    scrollToIndex(clampedIndex);
    setIsDragging(false);
    setDragStart(null);
  };

  // Touch handling
  const handleTouchStart = (e: React.TouchEvent) => {
    const track = trackRef.current;
    if (track) {
      setTouchStart(e.touches[0].clientX);
      setDragStart({ x: e.touches[0].clientX, scrollLeft: track.scrollLeft });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null || !dragStart || !trackRef.current) return;
    const deltaX = dragStart.x - e.touches[0].clientX;
    trackRef.current!.scrollLeft = dragStart.scrollLeft + deltaX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || !trackRef.current) return;
    const track = trackRef.current;
    const cardWithGap = cardWidth + CARD_GAP;
    const scrollLeft = track.scrollLeft;
    const nearestIndex = Math.round((scrollLeft - 2 * cardWithGap) / cardWithGap);
    const clampedIndex = Math.max(0, Math.min(members.length - 1, nearestIndex));
    scrollToIndex(clampedIndex);
    setTouchStart(null);
    setDragStart(null);
  };

  // Auto-play manager - single source of truth
  const startAutoPlay = useCallback(() => {
    if (autoPlayRef.current) return;
    autoPlayRef.current = window.setInterval(() => {
      goNext();
    }, 4000);
  }, [goNext]);

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = undefined;
    }
  }, []);

  // Initialize auto-play
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [startAutoPlay, stopAutoPlay]);

  // Pause auto-play on track hover - only track, not arrows
  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    let wasPlaying = false;

    const handleTrackEnter = () => {
      if (autoPlayRef.current) {
        wasPlaying = true;
        stopAutoPlay();
      }
    };

    const handleTrackLeave = (e: MouseEvent) => {
      const related = e.relatedTarget as Node | null;
      // Resume only if leaving track to outside container (not to arrows)
      if (related && !track.contains(related) && !container.contains(related) && wasPlaying) {
        startAutoPlay();
        wasPlaying = false;
      }
    };

    const handleContainerLeave = (e: MouseEvent) => {
      const related = e.relatedTarget as Node | null;
      // Fallback: if somehow left container without track leave
      if (related && !container.contains(related) && wasPlaying) {
        startAutoPlay();
        wasPlaying = false;
      }
    };

    track.addEventListener("mouseenter", handleTrackEnter);
    track.addEventListener("mouseleave", handleTrackLeave);
    container.addEventListener("mouseleave", handleContainerLeave);

    return () => {
      track.removeEventListener("mouseenter", handleTrackEnter);
      track.removeEventListener("mouseleave", handleTrackLeave);
      container.removeEventListener("mouseleave", handleContainerLeave);
    };
  }, [stopAutoPlay, startAutoPlay]);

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
      {/* Navigation Arrows */}
      <button
        className={`${styles.navArrow} ${styles.prev}`}
        onClick={goPrev}
        aria-label="Previous team member"
        disabled={isDragging}
        onMouseEnter={() => setHoveredArrow("prev")}
        onMouseLeave={() => setHoveredArrow(null)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        className={`${styles.navArrow} ${styles.next}`}
        onClick={goNext}
        aria-label="Next team member"
        disabled={isDragging}
        onMouseEnter={() => setHoveredArrow("next")}
        onMouseLeave={() => setHoveredArrow(null)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Slider Track - Native Scroll */}
      <div
        className={styles.sliderTrack}
        ref={trackRef}
        style={{
          gap: CARD_GAP,
        } as React.CSSProperties}
      >
        {clonedMembers.map((member, index) => (
          <figure
            key={`${member.name}-${index}`}
            className={`${styles.sliderCard} ${index === currentIndex + 2 ? styles.active : ''} ${index === currentIndex + 1 || index === currentIndex + 3 ? styles.adjacent : ''}`}
            style={{
              width: cardWidth,
              flexShrink: 0,
            } as React.CSSProperties}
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

      {/* Navigation Dots */}
      <div className={styles.dotsContainer} aria-label="Slide navigation">
        {members.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? "true" : "false"}
          />
        ))}
      </div>
    </div>
  );
}
"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

/**
 * One IntersectionObserver for every [data-reveal] element on the page.
 * Elements already on screen when the page renders are left alone, so the
 * reveal never hides content the visitor can already see. Each element
 * reveals once and is then unobserved.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia(reducedMotion).matches || !("IntersectionObserver" in window)) return;

    const show = (element: Element) => {
      element.setAttribute("data-reveal-state", "shown");
      observer.unobserve(element);
    };

    // Any visible pixel counts. A 12% threshold left the wide footer wordmark
    // and other edge blocks stuck at opacity 0, because they never filled
    // enough of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
        }
      },
      { threshold: 0 },
    );

    const overlaps = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.right > 0 &&
        rect.top < window.innerHeight &&
        rect.left < window.innerWidth
      );
    };

    const flush = () => {
      for (const element of document.querySelectorAll<HTMLElement>('[data-reveal-state="pending"]')) {
        if (overlaps(element)) show(element);
      }
    };

    const viewportBottom = window.innerHeight;
    const candidates = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-state="shown"])');
    for (const element of candidates) {
      if (element.dataset.revealState === "pending") {
        observer.observe(element);
      } else if (element.getBoundingClientRect().top < viewportBottom) {
        element.setAttribute("data-reveal-state", "shown");
      } else {
        element.setAttribute("data-reveal-state", "pending");
        observer.observe(element);
      }
    }

    flush();
    window.addEventListener("scroll", flush, { passive: true });
    window.addEventListener("resize", flush);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", flush);
      window.removeEventListener("resize", flush);
    };
  }, [pathname]);

  return null;
}

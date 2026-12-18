"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, type PointerEvent } from "react";

import { routes } from "@/content/routes";
import { site } from "@/content/site";
import { isApproved } from "@/content/types";
import styles from "./StorySeal.module.css";

/** Crowned lion. On every page, it opens the About story. Drag it to any screen edge and it stays there. */
const storageKey = "kings-rebar-story-seal";
const edgeMargin = 10;

type Edge = "top" | "right" | "bottom" | "left";

type Placement = {
  edge: Edge;
  /** 0 at the start of the edge, 1 at the end. */
  offset: number;
};

type Drag = {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  moved: boolean;
};

function isPlacement(value: unknown): value is Placement {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Placement;
  const edge = record.edge;
  return (
    (edge === "top" || edge === "right" || edge === "bottom" || edge === "left") &&
    typeof record.offset === "number" &&
    record.offset >= 0 &&
    record.offset <= 1
  );
}

function chromeTop() {
  const banner = document.querySelector(".preview-banner");
  return banner ? banner.getBoundingClientRect().height : 0;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function applyPlacement(seal: HTMLElement, placement: Placement) {
  const { width, height } = seal.getBoundingClientRect();
  const topInset = chromeTop();
  const maxX = Math.max(edgeMargin, window.innerWidth - width - edgeMargin);
  const minY = topInset + edgeMargin;
  const maxY = Math.max(minY, window.innerHeight - height - edgeMargin);
  const x = edgeMargin + placement.offset * (maxX - edgeMargin);
  const y = minY + placement.offset * (maxY - minY);

  const left = placement.edge === "left" ? edgeMargin : placement.edge === "right" ? maxX : x;
  const top = placement.edge === "top" ? minY : placement.edge === "bottom" ? maxY : y;

  seal.dataset.placed = "true";
  seal.style.left = `${left}px`;
  seal.style.top = `${top}px`;
  seal.style.right = "auto";
  seal.style.bottom = "auto";
}

function placementFromPoint(x: number, y: number, width: number, height: number): Placement {
  const topInset = chromeTop();
  const centerX = x + width / 2;
  const centerY = y + height / 2;
  const distances: Record<Edge, number> = {
    left: centerX,
    right: window.innerWidth - centerX,
    top: centerY - topInset,
    bottom: window.innerHeight - centerY,
  };
  const edge = (Object.entries(distances) as [Edge, number][]).reduce((nearest, entry) =>
    entry[1] < nearest[1] ? entry : nearest,
  )[0];

  const maxX = Math.max(edgeMargin, window.innerWidth - width - edgeMargin);
  const minY = topInset + edgeMargin;
  const maxY = Math.max(minY, window.innerHeight - height - edgeMargin);
  const spanX = Math.max(1, maxX - edgeMargin);
  const spanY = Math.max(1, maxY - minY);
  const offset =
    edge === "top" || edge === "bottom"
      ? clamp((x - edgeMargin) / spanX, 0, 1)
      : clamp((y - minY) / spanY, 0, 1);

  return { edge, offset };
}

export function StorySeal() {
  const mark = site.assets.mark;
  const sealRef = useRef<HTMLElement>(null);
  const dragRef = useRef<Drag | null>(null);
  const placementRef = useRef<Placement | null>(null);
  const suppressClick = useRef(false);

  useLayoutEffect(() => {
    const seal = sealRef.current;
    if (!seal) return;

    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      try {
        const placement: unknown = JSON.parse(saved);
        if (isPlacement(placement)) {
          placementRef.current = placement;
          applyPlacement(seal, placement);
        }
      } catch {
        window.localStorage.removeItem(storageKey);
      }
    }

    const onResize = () => {
      if (dragRef.current?.moved || !placementRef.current || !sealRef.current) return;
      applyPlacement(sealRef.current, placementRef.current);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!isApproved(mark)) return null;

  const finishDrag = (event: globalThis.PointerEvent) => {
    const drag = dragRef.current;
    const seal = sealRef.current;
    if (!drag || !seal || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) {
      delete seal.dataset.dragging;
      return;
    }
    suppressClick.current = true;
    const rect = seal.getBoundingClientRect();
    const placement = placementFromPoint(rect.left, rect.top, rect.width, rect.height);
    delete seal.dataset.dragging;
    placementRef.current = placement;
    applyPlacement(seal, placement);
    window.localStorage.setItem(storageKey, JSON.stringify(placement));
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    const seal = sealRef.current;
    if (!seal) return;
    const rect = seal.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
    const onMove = (move: globalThis.PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || !sealRef.current || drag.pointerId !== move.pointerId) return;
      const dx = move.clientX - drag.startX;
      const dy = move.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      const node = sealRef.current;
      node.dataset.dragging = "true";
      const left = clamp(drag.originX + dx, edgeMargin, window.innerWidth - node.offsetWidth - edgeMargin);
      const top = clamp(drag.originY + dy, chromeTop() + edgeMargin, window.innerHeight - node.offsetHeight - edgeMargin);
      node.dataset.placed = "true";
      node.style.left = `${left}px`;
      node.style.top = `${top}px`;
      node.style.right = "auto";
      node.style.bottom = "auto";
    };
    const onUp = (up: globalThis.PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      finishDrag(up);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    try {
      seal.setPointerCapture(event.pointerId);
    } catch {
      /* Window listeners still follow the pointer. */
    }
  };

  return (
    <aside
      ref={sealRef}
      className={styles.seal}
      aria-label="Our story"
      onPointerDown={onPointerDown}
    >
      <Link
        href={`${routes.about}#history-heading`}
        className={styles.hit}
        data-enter="settle"
        aria-label="Our story"
        draggable={false}
        onDragStart={(event) => event.preventDefault()}
        onClick={(event) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          suppressClick.current = false;
        }}
      >
        <Image src={mark.src} alt="" width={mark.width} height={mark.height} sizes="140px" draggable={false} />
      </Link>
    </aside>
  );
}

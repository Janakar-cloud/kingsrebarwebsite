import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Text } from "@/components/content/Pending";
import { Motif, type MotifVariant } from "@/components/graphics/Motif";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { navigation, type Route } from "@/content/routes";
import { isApproved, type Approved, type ImageAsset } from "@/content/types";
import styles from "./PageHero.module.css";

type Props = {
  route: Route;
  title: string;
  /** Approved introduction; while pending, `summary` is shown in production. */
  intro?: Approved<string>;
  summary: string;
  motif: MotifVariant;
  /** Photograph or texture filling the visual panel. Motif is used while this is pending. */
  image?: Approved<ImageAsset>;
  /** Optional live visual (e.g. Three.js scene) that replaces the static image. */
  media?: ReactNode;
  /** Visual first, then title, then lead. Used on the About opening. */
  storytelling?: boolean;
  /** Optional caption chip over the visual panel (About hero). */
  badge?: string;
  /** Photograph fills the band edge to edge behind the copy. Used on the About opening. */
  fullBleed?: boolean;
  /** Lets more of a dark graphic show on the right of a full-bleed hero. */
  graphic?: boolean;
};

const enter = (index: number) => ({ "--enter-index": index }) as CSSProperties;

/** Title band for inner pages: breadcrumb, page index, heading, lead and a visual panel. */
export function PageHero({
  route,
  title,
  intro,
  summary,
  motif,
  image,
  media,
  storytelling = false,
  badge,
  fullBleed = false,
  graphic = false,
}: Props) {
  const position = navigation.findIndex((item) => item.href === route) + 1;
  const photo = !media && isApproved(image) ? image : null;
  const showWhole = Boolean(photo?.showWhole);
  const portrait = Boolean(photo && photo.height > photo.width && !showWhole);
  const visualStyle: CSSProperties = {
    ...(storytelling ? enter(0) : {}),
    ...(showWhole && photo ? { aspectRatio: `${photo.width} / ${photo.height}` } : {}),
  };
  const visualClass = [
    styles.visual,
    showWhole ? styles.whole : "",
    portrait ? styles.portrait : "",
    storytelling ? styles.storyVisual : "",
    media ? styles.liveVisual : "",
    badge ? styles.withBadge : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (fullBleed && photo) {
    return (
      <section
        className={`${styles.hero} ${styles.bleedHero} ${graphic ? styles.bleedGraphic : ""} grain`}
        data-tone="dark"
        aria-labelledby="page-title"
      >
        <div className={styles.bleedMedia}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 60rem) 66vw, 100vw"
            priority
            className={styles.photo}
            style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
          />
          <span className={styles.bleedScrim} aria-hidden="true" />
        </div>
        <div className={`container ${styles.bleedGrid}`}>
          <div className={styles.text}>
            <Breadcrumbs current={route} />
            <p className="eyebrow" style={enter(0)}>
              {String(position).padStart(2, "0")} / {String(navigation.length).padStart(2, "0")}
            </p>
            <h1 id="page-title" className={`${styles.title} ${styles.bleedTitle}`} style={enter(1)}>
              {title}
            </h1>
            <div style={enter(2)}>
              {intro ? (
                <Text value={intro} fallback={summary} className="lead" />
              ) : (
                <p className="lead">{summary}</p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${styles.hero} grain`} data-tone="dark" aria-labelledby="page-title">
      <div className={`container ${styles.grid} ${storytelling ? styles.storyGrid : ""}`}>
        <div className={styles.text}>
          <Breadcrumbs current={route} />
          <p className="eyebrow" data-enter={storytelling ? "fade" : ""} style={enter(storytelling ? 1 : 0)}>
            {String(position).padStart(2, "0")} / {String(navigation.length).padStart(2, "0")}
          </p>
          <h1 id="page-title" className={styles.title} data-enter="" style={enter(storytelling ? 2 : 1)}>
            {title}
          </h1>
          <div data-enter="" style={enter(storytelling ? 3 : 2)}>
            {intro ? (
              <Text value={intro} fallback={summary} className="lead" />
            ) : (
              <p className="lead">{summary}</p>
            )}
          </div>
        </div>
        <div className={visualClass} data-enter={storytelling ? "unmask" : "settle"} style={visualStyle}>
          <div className={styles.parallax}>
            {media ? (
              media
            ) : photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 60rem) 42vw, 92vw"
                priority
                className={styles.photo}
                style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
              />
            ) : (
              <Motif variant={motif} className={styles.motif} />
            )}
          </div>
          {badge ? <span className={styles.badge}>{badge}</span> : null}
          {storytelling ? <span className={styles.spark} aria-hidden="true" /> : null}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/pages/home";
import styles from "./HomeHero.module.css";

/** The banner artwork, with every caption set as text so it can be edited. */
export function HomeHero() {
  const { hero, taglineLines, titleLines } = home;
  const [firstLine, secondLine] = titleLines;

  return (
    <section className={styles.hero} data-tone="dark" aria-labelledby="home-title">
      <svg className={styles.defs} aria-hidden="true">
        <mask id="home-hero-cut" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
          <linearGradient id="home-hero-building-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="white" />
            <stop offset="0.7" stop-color="white" />
            <stop offset="0.78" stop-color="black" />
            <stop offset="1" stop-color="black" />
          </linearGradient>
          <rect width="1" height="1" fill="url(#home-hero-building-fade)" />
        </mask>
      </svg>
      <Image src={hero.banner.src} alt="" fill priority sizes="100vw" className={`${styles.art} ${styles.base}`} />
      <div className={styles.building} aria-hidden="true">
        <div className={styles.pane}>
          <Image src={hero.banner.src} alt="" fill sizes="70vw" className={styles.art} />
        </div>
      </div>
      <h1 id="home-title" className={styles.title}>
        <span className={styles.kings}>{firstLine}</span> <span className={styles.rebar}>{secondLine}</span>
      </h1>
      <p className={styles.tagline}>
        {taglineLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <ul className={styles.highlights}>
        {hero.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className={styles.note}>{hero.intro}</p>
      <div className={styles.actions}>
        <ButtonLink href={hero.primaryCta.href} arrow className={styles.discuss}>
          {hero.primaryCta.label}
        </ButtonLink>
        <span className={styles.divider} aria-hidden="true" />
        <ButtonLink href={hero.secondaryCta.href} variant="ghost" className={styles.explore}>
          {hero.secondaryCta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

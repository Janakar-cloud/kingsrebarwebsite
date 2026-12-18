import Image from "next/image";
import Link from "next/link";

import { home } from "@/content/pages/home";
import "./KingsRebarHero.css";

/** The supplied front banner, with the painted menu cropped so the site header can sit above it. */
export function KingsRebarHero() {
  const { hero } = home;

  return (
    <section className="krh" data-tone="dark" aria-labelledby="home-title">
      <h1 id="home-title" className="visually-hidden">
        Kings Rebar
      </h1>
      <p className="visually-hidden">{hero.intro}</p>
      <div className="krh-frame">
        <div className="krh-art">
          <Image
            src={hero.banner.src}
            alt=""
            fill
            unoptimized
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="krh-banner"
          />
        </div>
        <Link href={hero.primaryCta.href} className="krh-hit krh-hit-discuss">
          <span className="visually-hidden">{hero.primaryCta.label}</span>
        </Link>
        <Link href={hero.secondaryCta.href} className="krh-hit krh-hit-explore">
          <span className="visually-hidden">{hero.secondaryCta.label}</span>
        </Link>
      </div>
    </section>
  );
}

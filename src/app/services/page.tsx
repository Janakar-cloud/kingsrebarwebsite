import Image from "next/image";

import { ItemList } from "@/components/content/ItemList";
import { Paragraphs } from "@/components/content/Pending";
import { routeMotifs } from "@/components/graphics/Motif";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { locationsMap } from "@/content/locations";
import { about } from "@/content/pages/about";
import { applications } from "@/content/pages/applications";
import { services } from "@/content/pages/services";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import styles from "./services.module.css";

export const metadata = pageMetadata(services.meta, routes.services, { absoluteTitle: true });

export default function ServicesPage() {
  const offers = [services.detailing, services.estimation];
  const [intro, practice, experience, mission, reach] = services.overview.paragraphs;
  const panels = [
    { image: about.heroImage, copy: practice },
    { image: applications.heroImage, copy: experience },
  ] as const;

  return (
    <>
      <PageHero
        route={routes.services}
        title={services.title}
        intro={services.intro}
        summary={services.summary}
        motif={routeMotifs[routes.services]}
        image={services.heroImage}
        fullBleed
        graphic
      />

      <Section labelledBy="overview-heading" tone="dark" contained={false} className={styles.overview}>
        <div className={styles.stage}>
          <Image
            src={about.model.src}
            alt=""
            fill
            sizes="100vw"
            className={styles.stagePhoto}
          />
          <div className={styles.stageScrim} aria-hidden="true" />
          <div className="container">
            <div className={styles.stageCopy}>
              <p className="eyebrow">Company</p>
              <h2 id="overview-heading" className={styles.stageTitle}>
                {services.overview.heading}
              </h2>
              <Reveal variant="up">
                <p className={styles.stageLead}>{intro}</p>
              </Reveal>
            </div>
          </div>
        </div>

        <div className={`container ${styles.panels}`}>
          {panels.map((panel, index) => (
            <article key={panel.image.src} className={styles.panel}>
              <Image
                src={panel.image.src}
                alt=""
                fill
                sizes="(min-width: 64rem) 46vw, 92vw"
                className={styles.panelPhoto}
                style={
                  "objectPosition" in panel.image && panel.image.objectPosition
                    ? { objectPosition: panel.image.objectPosition }
                    : undefined
                }
              />
              <div className={styles.panelScrim} aria-hidden="true" />
              <div className={styles.panelCopy}>
                <span className={styles.panelIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Reveal variant="up" index={index}>
                  <p>{panel.copy}</p>
                  {index === 1 ? <p>{mission}</p> : null}
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.reach}>
          <Image
            src={locationsMap.src}
            alt=""
            fill
            sizes="(min-width: 64rem) 55vw, 100vw"
            className={styles.reachPhoto}
          />
          <div className={styles.reachScrim} aria-hidden="true" />
          <div className="container">
            <div className={styles.reachCopy}>
              <Reveal variant="up">
                <p>{reach}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="detailing-heading">
        <ul className={styles.grid}>
          {offers.map((offer, index) => (
            <Reveal as="li" key={offer.heading} index={index} className={styles.card}>
              <div className={styles.photo}>
                <Image
                  src={offer.image.src}
                  alt={offer.image.alt}
                  fill
                  sizes="(min-width: 56rem) 46vw, 92vw"
                  className={styles.photoImg}
                  style={offer.image.objectPosition ? { objectPosition: offer.image.objectPosition } : undefined}
                />
              </div>
              <div className={styles.body}>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 id={index === 0 ? "detailing-heading" : undefined} className={styles.name}>
                  {offer.heading}
                </h2>
                {offer.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={styles.summary}>
                    {paragraph}
                  </p>
                ))}
                <ul className="points">
                  {offer.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className={styles.summary}>{offer.closing}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <EditorialSection id="reasons-heading" eyebrow="Why Kings Rebar" heading={services.reasons.heading} tone="sunken">
        <ul className="points">
          {services.reasons.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </EditorialSection>

      <EditorialSection id="software-heading" eyebrow="Tools" heading={services.software.heading}>
        <Paragraphs value={services.software.intro} />
        <ItemList items={services.software.tools} motion="group" />
        <Paragraphs value={services.software.closing} />
      </EditorialSection>

      <EnquiryCta
        heading={services.cta.heading}
        body={services.cta.body}
        label={services.cta.label}
        href={services.cta.href}
      />
    </>
  );
}

import Image from "next/image";

import { ItemList } from "@/components/content/ItemList";
import { Paragraphs } from "@/components/content/Pending";
import { routeMotifs } from "@/components/graphics/Motif";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/pages/services";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import styles from "./services.module.css";

export const metadata = pageMetadata(services.meta, routes.services, { absoluteTitle: true });

export default function ServicesPage() {
  const offers = [services.detailing, services.estimation];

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

      <Section labelledBy="overview-heading">
        <p className="eyebrow">Company</p>
        <h2 id="overview-heading">{services.overview.heading}</h2>
        <Reveal variant="up">
          <Paragraphs value={services.overview.paragraphs} />
        </Reveal>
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

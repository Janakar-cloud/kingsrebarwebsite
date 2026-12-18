import Image from "next/image";

import { Paragraphs, shouldRender } from "@/components/content/Pending";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { LinkIndex } from "@/components/sections/LinkIndex";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/content/pages/home";
import { navigation, routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { KingsRebarHero } from "@/components/KingsRebarHero";
import styles from "./page.module.css";

export const metadata = pageMetadata(home.meta, routes.home, { absoluteTitle: true });

const explorePages = navigation.filter((item) => item.href !== routes.home);

export default function HomePage() {
  const { services, process, locations, explore, cta } = home;

  return (
    <>
      <OrganizationJsonLd />
      <KingsRebarHero />

      <Section labelledBy="services-heading">
        <div className="stack-lg">
          <SectionHeading id="services-heading" eyebrow="Services" title={services.heading} wide>
            <p className="lead">{services.intro}</p>
          </SectionHeading>
          <ul className={styles.offers}>
            {services.items.map((item, index) => (
              <Reveal as="li" key={item.title} index={index} className={styles.offer}>
                <div className={styles.photo}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 56rem) 46vw, 92vw"
                    className={styles.photoImg}
                    style={item.image.objectPosition ? { objectPosition: item.image.objectPosition } : undefined}
                  />
                </div>
                <div className={styles.copy}>
                  <span className={styles.index} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.offerTitle}>{item.title}</h3>
                  <p className={styles.offerText}>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <ButtonLink href={services.cta.href} arrow>
            {services.cta.label}
          </ButtonLink>
        </div>
      </Section>

      {shouldRender(process.paragraphs) && (
        <EditorialSection
          id="process-heading"
          eyebrow="How we work"
          heading={process.heading}
          reveal="up"
          after={<ProcessFlow steps={process.steps} loopNote={process.loopNote} />}
        >
          <Paragraphs value={process.paragraphs} />
        </EditorialSection>
      )}

      {shouldRender(locations.paragraphs) && (
        <EditorialSection
          id="locations-heading"
          eyebrow="Locations"
          heading={locations.heading}
          tone="sunken"
          media={
            <Image
              src={locations.map.src}
              alt={locations.map.alt}
              width={locations.map.width}
              height={locations.map.height}
              sizes="(min-width: 56rem) 22vw, 92vw"
              className={styles.map}
            />
          }
        >
          <Paragraphs value={locations.paragraphs} />
          <div className={styles.places}>
            <div>
              <h3 className={styles.placeLabel}>{locations.offices.heading}</h3>
              <p className={styles.placeList}>{locations.offices.items.join(" · ")}</p>
            </div>
            <div>
              <h3 className={styles.placeLabel}>{locations.markets.heading}</h3>
              <p className={styles.placeList}>{locations.markets.items.join(" · ")}</p>
            </div>
          </div>
        </EditorialSection>
      )}

      <Section tone="sunken" labelledBy="explore-heading">
        <SectionHeading id="explore-heading" eyebrow={explore.eyebrow} title={explore.heading} />
        <LinkIndex items={explorePages} labelledBy="explore-heading" />
      </Section>

      <EnquiryCta heading={cta.heading} body={cta.body} label={cta.label} href={cta.href} />
    </>
  );
}

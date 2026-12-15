import Image from "next/image";

import { ItemList } from "@/components/content/ItemList";
import { Paragraphs, Text } from "@/components/content/Pending";
import { routeMotifs } from "@/components/graphics/Motif";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/pages/about";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { ModelScreen } from "./ModelScreen";
import { TeamSlider } from "./TeamSlider";
import styles from "./about.module.css";

export const metadata = pageMetadata(about.meta, routes.about, { absoluteTitle: true });

export default function AboutPage() {
  const { history, founder, cofounder, model, achievement, commitment, memberships, people, locations, cta } = about;

  return (
    <>
      <PageHero
        route={routes.about}
        title={about.title}
        intro={about.intro}
        summary={about.summary}
        motif={routeMotifs[routes.about]}
        image={about.heroImage}
        fullBleed
      />

      <Section labelledBy="history-heading">
        <div className={styles.story}>
          <div className={styles.intro}>
            <p className="eyebrow">Story</p>
            <h2 id="history-heading" className={styles.draw}>
              {history.heading}
            </h2>
          </div>
          <figure className={styles.portrait}>
            <Image
              src={founder.image.src}
              alt={founder.image.alt}
              width={founder.image.width}
              height={founder.image.height}
              sizes="(min-width: 56rem) 28rem, 92vw"
              className={styles.photo}
            />
            <figcaption className={styles.caption}>
              <span className={styles.name}>{founder.name}</span>
              <span className={styles.role}>{founder.role}</span>
            </figcaption>
          </figure>
          <Reveal variant="clip" className={styles.copy}>
            <Paragraphs value={history.paragraphs} />
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="cofounder-heading">
        <div className={styles.cofounder}>
          <figure className={styles.portrait}>
            <Image
              src={cofounder.image.src}
              alt={cofounder.image.alt}
              width={cofounder.image.width}
              height={cofounder.image.height}
              sizes="(min-width: 56rem) 28rem, 92vw"
              className={styles.photo}
              style={cofounder.image.objectPosition ? { objectPosition: cofounder.image.objectPosition } : undefined}
            />
          </figure>
          <div className={styles.cofounderCopy}>
            <p className="eyebrow">{cofounder.role}</p>
            <h2 id="cofounder-heading" className={styles.draw}>
              {cofounder.name}
            </h2>
            <Reveal variant="clip">
              <Paragraphs value={cofounder.paragraphs} />
            </Reveal>
          </div>
        </div>
      </Section>

      <div className={styles.modelBand}>
        <ModelScreen poster={model.src} video={model.video} />
        <span className={styles.modelScrim} aria-hidden="true" />

        <Section labelledBy="achievement-heading" tone="dark">
          <p className="eyebrow">Achievement</p>
          <h2 id="achievement-heading" className={styles.draw}>
            {achievement.heading}
          </h2>
          <Reveal>
            <Paragraphs value={achievement.paragraphs} />
          </Reveal>
        </Section>

        <Section labelledBy="commitment-heading" tone="dark">
          <p className="eyebrow">Commitment</p>
          <h2 id="commitment-heading" className={styles.draw}>
            {commitment.heading}
          </h2>
          <ul className="points">
            {commitment.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{commitment.closing}</p>
        </Section>
      </div>

      <Section labelledBy="memberships-heading" compact>
        <p className="eyebrow">Memberships</p>
        <h2 id="memberships-heading" className={styles.draw}>
          {memberships.heading}
        </h2>
        <p className={styles.membershipIntro}>{memberships.intro}</p>
        <ul className={styles.memberships}>
          {memberships.items.map((membership) => (
            <li key={membership.name}>
              <Image
                src={membership.image.src}
                alt={membership.image.alt}
                width={membership.image.width}
                height={membership.image.height}
                className={styles.membershipLogo}
              />
              <div>
                <p className={styles.membershipName}>{membership.name}</p>
                <p className={styles.membershipBody}>{membership.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="people-heading">
        <div className={styles.peopleHead}>
          <p className="eyebrow">Team</p>
          <h2 id="people-heading" className={styles.draw}>
            {people.heading}
          </h2>
        </div>
        <div className={styles.sliderWrapper}>
          <TeamSlider members={people.members} />
        </div>
      </Section>

      <EditorialSection
        id="locations-heading"
        eyebrow="Locations"
        heading={locations.heading}
        tone="sunken"
        reveal="clip"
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
        <Text value={locations.intro} className="lead" />
        <ItemList items={locations.items} motion="group" layout="row" />
      </EditorialSection>

      <EnquiryCta heading={cta.heading} body={cta.body} label={cta.label} href={cta.href} />
    </>
  );
}

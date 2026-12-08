import { Paragraphs } from "@/components/content/Pending";
import { routeMotifs } from "@/components/graphics/Motif";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { careers } from "@/content/pages/careers";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import styles from "./careers.module.css";

export const metadata = pageMetadata(careers.meta, routes.careers, { absoluteTitle: true });

export default function CareersPage() {
  return (
    <>
      <PageHero
        route={routes.careers}
        title={careers.title}
        intro={careers.intro}
        summary={careers.summary}
        motif={routeMotifs[routes.careers]}
        image={careers.heroImage}
        fullBleed
      />

      <EditorialSection id="why-heading" eyebrow="Careers" heading={careers.why.heading} backdrop={careers.why.backdrop}>
        <Paragraphs value={careers.why.paragraphs} />
        <ul className="points">
          {careers.why.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </EditorialSection>

      <Section labelledBy="openings-heading">
        <p className="eyebrow">Hiring</p>
        <h2 id="openings-heading">{careers.openings.heading}</h2>
        <p>{careers.openings.intro}</p>
        <ul className={styles.roles}>
          {careers.openings.roles.map((role) => (
            <li key={role.title} className={styles.role}>
              <h3>{role.title}</h3>
              <p className={styles.requirements}>Requirements</p>
              <ul className="points">
                {role.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="locations-heading" tone="sunken">
        <h2 id="locations-heading">{careers.locations.heading}</h2>
        <p>{careers.locations.intro}</p>
        <ul className="points">
          {careers.locations.offices.map((office) => (
            <li key={office}>{office}</li>
          ))}
        </ul>
      </Section>

      <EditorialSection id="apply-heading" eyebrow="Apply" heading={careers.apply.heading} backdrop={careers.openings.backdrop}>
        <p>
          Interested candidates can send their resume to{" "}
          <a href={`mailto:${careers.apply.email}`}>{careers.apply.email}</a>, or contact us through the contact page.
        </p>
        <p>{careers.apply.equalOpportunity}</p>
      </EditorialSection>

      <EnquiryCta heading={careers.cta.heading} body={careers.cta.body} label={careers.cta.label} href={careers.cta.href} />
    </>
  );
}

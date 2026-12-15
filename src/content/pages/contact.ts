import { headquarters, salemBranch } from "../locations";
import type { ImageAsset, PageMeta } from "../types";

export const contact = {
  meta: {
    title: "Contact Kings Rebar | Project and Career Enquiries",
    description:
      "Contact Kings Rebar about rebar detailing, estimation, or career enquiries. Use the form or the company's contact details.",
  } satisfies PageMeta,
  title: "Contact Kings Rebar",
  intro:
    "Contact Kings Rebar about rebar detailing, estimation, or a career. Use the form, or email info@kingsrebar.com.",
  summary:
    "Contact Kings Rebar about rebar detailing, estimation, or careers. Call, email info@kingsrebar.com, or use the form on this page.",
  heroImage: {
    src: "/images/kr-contact.png",
    alt: "Shop drawings, a mechanical pencil, and sample reinforcing bars arranged on a desk",
    width: 778,
    height: 630,
    objectPosition: "50% 42%",
  } satisfies ImageAsset,
  formHeading: "Send us a message",
  formIntro: "Send the details of a project, or ask about a role. The team replies by email.",
  detailsHeading: "Contact details",
  officesHeading: "Our locations",
  offices: [
    { title: "Head office", lines: headquarters.address.lines },
    { title: "Salem branch", lines: salemBranch.address.lines },
  ],
  closing: {
    heading: "Global clients",
    body: "Kings Rebar works with clients in the United States and the United Kingdom. Detailing and estimation are prepared from the drawings and requirements for each project.",
  },
  formUnavailable: "Online enquiries are not available yet.",
} as const;

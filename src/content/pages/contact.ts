import { headquarters, salemBranch } from "../locations";
import type { ImageAsset, PageMeta } from "../types";

export const contact = {
  meta: {
    title: "Contact Kings Rebar | Project and Career Enquiries",
    description:
      "Contact Kings Rebar about rebar detailing, estimation, or career enquiries. Use the form or the company’s contact details.",
  } satisfies PageMeta,
  title: "Contact Kings Rebar",
  intro:
    "At Kings Rebar Private Limited, we are always ready to assist you with your rebar detailing and estimation requirements. Get in touch to discuss your project or to know more about our services.",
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
  formIntro: "Have a project in mind? Fill out the form and our team will get back to you at the earliest.",
  detailsHeading: "Contact details",
  officesHeading: "Our locations",
  offices: [
    { title: "Head office", lines: headquarters.address.lines },
    { title: "Salem branch", lines: salemBranch.address.lines },
  ],
  closing: {
    heading: "Global clients",
    body: "We proudly serve clients in the US and UK, delivering accurate and high-quality rebar detailing and estimation services that meet international standards.",
  },
  formUnavailable: "Online enquiries are not available yet.",
} as const;

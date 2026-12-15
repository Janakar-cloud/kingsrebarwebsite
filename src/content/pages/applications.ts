import { routes } from "../routes";
import type { ImageAsset, ListItem, PageMeta } from "../types";

export const applications = {
  meta: {
    title: "Industries and Project Markets | Kings Rebar",
    description:
      "Kings Rebar prepares rebar detailing and estimation for residential, commercial, industrial, and infrastructure projects in the United States and the United Kingdom.",
  } satisfies PageMeta,
  title: "Industries we serve",
  intro:
    "Kings Rebar provides rebar detailing and estimation for residential, commercial, industrial, and infrastructure projects. The company serves clients in the United States and the United Kingdom.",
  summary:
    "Kings Rebar provides rebar detailing and estimation for residential, commercial, industrial, and infrastructure projects in the United States and the United Kingdom.",
  /** Illustrative steel mesh, not a Kings Rebar project photograph. */
  heroImage: {
    src: "/images/hero-industries.jpg",
    alt: "Illustrative steel reinforcement mesh",
    width: 1152,
    height: 864,
  } satisfies ImageAsset,
  listHeading: "Industries we serve",
  items: [
    {
      title: "Residential buildings",
      description: "Rebar detailing and estimation for residential projects.",
    },
    {
      title: "Commercial projects",
      description: "Rebar detailing and estimation for commercial projects.",
    },
    {
      title: "Industrial structures",
      description: "Rebar detailing and estimation for industrial projects.",
    },
    {
      title: "Infrastructure projects",
      description: "Rebar detailing and estimation for infrastructure projects.",
    },
  ] satisfies ListItem[],
  cta: {
    heading: "Tell us about your project",
    body: "Share the project drawings and requirements. Kings Rebar will review the enquiry and confirm whether it can help with detailing or estimation.",
    label: "Make an enquiry",
    href: routes.contact,
  },
} as const;

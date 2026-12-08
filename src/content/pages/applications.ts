import { routes } from "../routes";
import type { ImageAsset, ListItem, PageMeta } from "../types";

export const applications = {
  meta: {
    title: "Industries and Project Markets | Kings Rebar",
    description:
      "Kings Rebar details and estimates rebar for residential, commercial, industrial, and infrastructure projects in the US and UK.",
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
      description: "Rebar detailing and estimation for residential construction projects.",
    },
    {
      title: "Commercial projects",
      description: "Rebar detailing and estimation for commercial construction projects.",
    },
    {
      title: "Industrial structures",
      description: "Rebar detailing and estimation for industrial construction projects.",
    },
    {
      title: "Infrastructure projects",
      description: "Rebar detailing and estimation for infrastructure construction projects.",
    },
  ] satisfies ListItem[],
  cta: {
    heading: "Working on a project?",
    body: "Share the project location, scope, and the type of detailing or estimation support you need. Kings Rebar can review the enquiry and confirm whether it can assist.",
    label: "Make an enquiry",
    href: routes.contact,
  },
} as const;

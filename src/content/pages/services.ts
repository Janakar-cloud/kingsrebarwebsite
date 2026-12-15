import { routes } from "../routes";
import type { ImageAsset, ListItem, PageMeta } from "../types";

export const services = {
  meta: {
    title: "Rebar Detailing and Estimation Services | Kings Rebar",
    description:
      "Kings Rebar provides rebar detailing and estimation, including shop drawings, bar bending schedules, and quantity take-offs.",
  } satisfies PageMeta,
  title: "Rebar detailing and estimation services",
  intro:
    "Kings Rebar Private Limited prepares rebar detailing and estimation for construction projects. The work follows the drawings, specifications, and requirements supplied for each project.",
  summary:
    "Kings Rebar Private Limited prepares rebar detailing and estimation for construction projects, from the drawings and requirements supplied for each project.",
  heroImage: {
    src: "/images/services-hero-panels.jpg",
    alt: "A monitor showing a drawing beside blocks and a calculator, for detailing and estimation",
    width: 1280,
    height: 720,
    objectPosition: "right center",
  } satisfies ImageAsset,
  overview: {
    heading: "Rebar detailing and estimation",
    paragraphs: [
      "Kings Rebar Private Limited was established in 2015. The company prepares rebar detailing and estimation for construction projects.",
      "The work includes shop drawings, bar bending schedules, and quantity take-offs.",
      "The founder has more than 20 years of industry experience.",
      "The team uses AutoCAD and RebarCAD to prepare the work from the drawings and requirements supplied for each project.",
      "Kings Rebar works with clients in the United States and the United Kingdom, from offices in Aruppukottai, Salem, Karur, Cheyyar, and Coimbatore.",
    ],
  },
  detailing: {
    heading: "Rebar detailing services",
    paragraphs: [
      "Rebar detailing drawings set out the reinforcement so it can be read and built.",
    ],
    points: [
      "Reinforced concrete rebar detailing",
      "Shop drawings and placement drawings",
      "Bar bending schedules",
      "Structural drawings as per design standards",
      "Clash-free and error-free detailing",
    ],
    closing: "The team uses AutoCAD and RebarCAD to prepare these drawings.",
    image: {
      src: "/images/service-drawing.jpg",
      alt: "Illustrative architectural floor plan drawn in blue linework",
      width: 1280,
      height: 720,
      objectPosition: "center",
    } satisfies ImageAsset,
  },
  estimation: {
    heading: "Rebar estimation services",
    paragraphs: [
      "Rebar estimation sets out quantities so a project team can plan materials and cost.",
    ],
    points: [
      "Accurate rebar quantity take-offs",
      "Material estimation and reports",
      "Cost-effective quantity analysis",
      "Support for bidding and project planning",
    ],
    closing: "The estimates support bidding, cost control, and project planning.",
    image: {
      src: "/images/service-building.jpg",
      alt: "Illustrative steel building frame with rolled drawings in front",
      width: 1280,
      height: 720,
      objectPosition: "center 40%",
    } satisfies ImageAsset,
  },
  reasons: {
    heading: "Why Kings Rebar",
    points: [
      "More than 20 years of industry experience",
      "Shop drawings, bar bending schedules, and quantity take-offs",
      "Work prepared from the supplied drawings and specifications",
      "Delivery to the agreed schedule",
      "A team assigned to each project",
    ],
  },
  software: {
    heading: "Software that supports our detailing work",
    intro: [
      "The team uses AutoCAD and RebarCAD for rebar detailing. The tools support the drawings, specifications, and requirements supplied for each project.",
    ],
    tools: [
      {
        title: "AutoCAD",
        description:
          "AutoCAD is used to work with project drawings and to prepare detailing information.",
      },
      {
        title: "RebarCAD",
        description:
          "RebarCAD is used to prepare reinforcement details from the project requirements.",
      },
    ] satisfies ListItem[],
    closing: [
      "These tools support the detailing and estimation work. The software for a project depends on its scope and requirements.",
    ],
  },
  cta: {
    heading: "Tell us about your project",
    body: "Share the project drawings and requirements. Kings Rebar will review the enquiry and confirm whether it can help with detailing or estimation.",
    label: "Make an enquiry",
    href: routes.contact,
  },
} as const;

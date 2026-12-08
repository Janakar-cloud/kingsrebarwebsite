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
    "At Kings Rebar Private Limited, we provide accurate and reliable rebar detailing and estimation services to support construction projects globally. Our services are designed to meet international standards and client requirements.",
  summary:
    "Kings Rebar Private Limited provides accurate rebar detailing and estimation services for construction projects, prepared to international standards and client requirements.",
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
      "Kings Rebar Private Limited is a professional rebar detailing and estimation company established in 2015. We specialize in delivering accurate, efficient, and industry-standard rebar solutions for construction projects.",
      "Our core services include rebar detailing and rebar estimation, providing high-quality shop drawings and precise quantity take-offs. We focus on good quality detailing and accurate estimation to help clients minimize errors, optimize costs, and ensure smooth project execution.",
      "With over 20 years of industry experience, we are committed to quality, reliability, and continuous client support. Our skilled team works closely with clients to understand project requirements and deliver results that meet international standards.",
      "Our mission is to empower businesses through advanced tools such as AutoCAD and RebarCAD, and our vision is to grow as a trusted long-term partner for our clients.",
      "We proudly serve clients in the US and UK, with branch offices located across Tamil Nadu including Aruppukottai, Salem, Karur, Cheyyar, and Coimbatore.",
    ],
  },
  detailing: {
    heading: "Rebar detailing services",
    paragraphs: [
      "We deliver high-quality rebar detailing drawings that ensure clarity, accuracy, and constructability for all types of structures.",
    ],
    points: [
      "Reinforced concrete rebar detailing",
      "Shop drawings and placement drawings",
      "Bar bending schedules (BBS)",
      "Structural drawings as per design standards",
      "Clash-free and error-free detailing",
    ],
    closing: "We use advanced tools like AutoCAD and RebarCAD to ensure precision and efficiency in every project.",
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
      "Our rebar estimation services help clients control project costs with accurate material take-offs and quantity calculations.",
    ],
    points: [
      "Accurate rebar quantity take-offs",
      "Material estimation and reports",
      "Cost-effective quantity analysis",
      "Support for bidding and project planning",
    ],
    closing: "We focus on accurate estimation to reduce material wastage and improve budget planning.",
    image: {
      src: "/images/service-building.jpg",
      alt: "Illustrative steel building frame with rolled drawings in front",
      width: 1280,
      height: 720,
      objectPosition: "center 40%",
    } satisfies ImageAsset,
  },
  reasons: {
    heading: "Why choose our services",
    points: [
      "20+ years of industry experience",
      "High-quality and accurate outputs",
      "Compliance with international standards",
      "Timely delivery and reliable support",
      "Dedicated team for each project",
    ],
  },
  software: {
    heading: "Software that supports our detailing work",
    intro: [
      "Kings Rebar’s team uses AutoCAD and RebarCAD as part of its rebar detailing workflow. These tools support the preparation of project detailing information based on the drawings, specifications and requirements provided for each project.",
    ],
    tools: [
      {
        title: "AutoCAD",
        description:
          "AutoCAD is part of our drafting workflow for working with project drawings and preparing detailing information.",
      },
      {
        title: "RebarCAD",
        description:
          "RebarCAD is used as part of our rebar detailing work to prepare reinforcement details around project requirements.",
      },
    ] satisfies ListItem[],
    closing: [
      "Our team uses these tools in support of its detailing and estimation services. The software used for a project depends on its scope and requirements.",
    ],
  },
  cta: {
    heading: "Have a project to discuss?",
    body: "Send Kings Rebar an enquiry with a brief description of your project and the support you are looking for.",
    label: "Make an enquiry",
    href: routes.contact,
  },
} as const;

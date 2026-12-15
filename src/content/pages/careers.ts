import { branches } from "../locations";
import { routes } from "../routes";
import { site } from "../site";
import type { ImageAsset, PageMeta } from "../types";

export const careers = {
  meta: {
    title: "Careers at Kings Rebar | Rebar Detailing Opportunities",
    description:
      "Open roles at Kings Rebar for rebar detailers, estimators, and trainees. Apply by email to info@kingsrebar.com.",
  } satisfies PageMeta,
  title: "Build your career at Kings Rebar",
  intro:
    "Kings Rebar Private Limited hires detailers, estimators, and trainees. The work includes projects for clients in the United States and the United Kingdom.",
  summary:
    "Kings Rebar hires detailers, estimators, and trainees, and the work includes projects for clients in the United States and the United Kingdom.",
  heroImage: {
    src: "/images/kr-careers.jpg",
    alt: "A person annotating a reinforcement drawing beside a tablet showing a structural model",
    width: 999,
    height: 768,
    objectPosition: "48% 58%",
  } satisfies ImageAsset,
  why: {
    heading: "Why work with us",
    paragraphs: [
      "The workplace includes training on the work, and projects for clients in the United States and the United Kingdom.",
    ],
    points: [
      "Projects for clients in the United States and the United Kingdom",
      "A professional workplace",
      "Training in detailing and estimation",
      "Room to stay and grow in the role",
      "Support from the team and from management",
    ],
    backdrop: {
      src: "/images/careers-development.jpg",
      alt: "",
      width: 1408,
      height: 768,
      objectPosition: "50% 50%",
    } satisfies ImageAsset,
  },
  openings: {
    heading: "Current openings",
    intro: "The company is hiring for these roles.",
    roles: [
      {
        title: "Rebar Detailer",
        requirements: [
          "Experience in rebar detailing",
          "Knowledge of AutoCAD / RebarCAD",
          "Understanding of structural drawings",
          "Attention to detail and accuracy",
        ],
      },
      {
        title: "Rebar Estimator",
        requirements: [
          "Experience in rebar estimation and quantity take-offs",
          "Knowledge of construction drawings",
          "Ability to prepare accurate estimation reports",
          "Familiarity with project standards is useful",
        ],
      },
      {
        title: "Junior Detailer / Trainee",
        requirements: ["Basic knowledge of AutoCAD", "Willingness to learn rebar detailing", "Freshers are welcome"],
      },
    ],
    backdrop: {
      src: "/images/careers-team.jpg",
      alt: "",
      width: 1408,
      height: 768,
      objectPosition: "50% 50%",
    } satisfies ImageAsset,
  },
  locations: {
    heading: "Locations",
    intro: "The offices are in Tamil Nadu.",
    offices: branches.map((branch) => branch.title),
  },
  apply: {
    heading: "How to apply",
    body: "Send a resume to info@kingsrebar.com, or use the contact page.",
    email: site.contact.email,
    equalOpportunity:
      "Kings Rebar Private Limited is an equal opportunity employer. The company values diversity and is committed to an inclusive workplace.",
  },
  cta: {
    heading: "Ask about opportunities",
    body: "Send a resume to info@kingsrebar.com, or use the contact page.",
    label: "Ask about careers",
    href: `${routes.contact}?topic=Careers`,
  },
} as const;

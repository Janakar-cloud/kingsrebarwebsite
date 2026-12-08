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
    "At Kings Rebar Private Limited, we believe that our people are our greatest strength. We are always looking for skilled, motivated, and passionate professionals to join our growing team.",
  summary:
    "Kings Rebar hires detailers, estimators, and trainees, and offers a supportive workplace with exposure to US and UK projects.",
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
      "We offer a supportive work environment, opportunities to learn, and exposure to international projects in the US and UK construction industry.",
    ],
    points: [
      "Work on international projects (US and UK clients)",
      "Professional and friendly work environment",
      "Opportunity to enhance technical skills",
      "Long-term career growth",
      "Supportive management and team culture",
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
    intro: "We are currently hiring for the following positions:",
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
          "Familiarity with international standards is a plus",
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
    intro: "Our branch offices are located across Tamil Nadu:",
    offices: branches.map((branch) => branch.title),
  },
  apply: {
    heading: "How to apply",
    body: "Interested candidates can send their resume to info@kingsrebar.com, or contact us through the contact page.",
    email: site.contact.email,
    equalOpportunity:
      "Kings Rebar Private Limited is an equal opportunity employer. We value diversity and are committed to creating an inclusive workplace for all employees.",
  },
  cta: {
    heading: "Ask about opportunities",
    body: "Send your resume to info@kingsrebar.com, or tell us about your interest through the contact page.",
    label: "Ask about careers",
    href: `${routes.contact}?topic=Careers`,
  },
} as const;

import { branches, locationsMap } from "../locations";
import { routes } from "../routes";
import type { ImageAsset, ListItem, PageMeta } from "../types";

export const about = {
  meta: {
    title: "About Kings Rebar | Rebar Detailing Company",
    description:
      "Founded in 2014 by K. Vigneshwaran, Kings Rebar Private Limited provides rebar detailing and estimation from Aruppukottai, Tamil Nadu.",
  } satisfies PageMeta,
  title: "About Kings Rebar",
  intro:
    "Kings Rebar Private Limited was founded in 2014 by K. Vigneshwaran. He has more than 20+ years of experience in the rebar industry, including time with a leading firm. The head office is in Aruppukottai, Tamil Nadu.",
  summary:
    "Kings Rebar Private Limited was founded in 2014 by K. Vigneshwaran. He has more than 20+ years of experience in the rebar industry. The head office is in Aruppukottai, Tamil Nadu.",
  heroImage: {
    src: "/images/about-hero-yard.jpg",
    alt: "Assembled steel reinforcement cages in a rebar fabrication workshop",
    width: 1280,
    height: 720,
    objectPosition: "50% 50%",
  } satisfies ImageAsset,
  model: {
    src: "/images/about-rebar-model.jpg",
    alt: "Illustrative close-up of a monitor showing a colorful 3D rebar cage with measurement callouts",
    width: 1280,
    height: 720,
    video: "/videos/about-rebar-model.mp4",
    structures: [
      {
        label: "Frame",
        src: "/images/about-rebar-model.jpg",
        alt: "Illustrative monitor view of a colorful 3D rebar building frame",
        width: 1280,
        height: 720,
        video: "/videos/about-rebar-model.mp4",
      },
      {
        label: "Tilt-up panel",
        src: "/images/structure-tiltup.jpg",
        alt: "Illustrative monitor view of a colorful 3D tilt-up wall panel cage",
        width: 1280,
        height: 720,
      },
      {
        label: "Masonry wall",
        src: "/images/structure-masonry.jpg",
        alt: "Illustrative monitor view of a masonry wall with colorful reinforcing bars",
        width: 1280,
        height: 720,
      },
      {
        label: "Foundation",
        src: "/images/structure-foundation.jpg",
        alt: "Illustrative monitor view of a colorful 3D foundation rebar mat",
        width: 1280,
        height: 720,
      },
    ],
  } satisfies ImageAsset & {
    video: string;
    structures: readonly (ImageAsset & { label: string; video?: string })[];
  },
  history: {
    heading: "Our story",
    paragraphs: [
      "Kings Rebar Private Limited started with four detailers. The company now has more than 100+ people and five branches in Tamil Nadu. The head office is in Aruppukottai.",
      "The company prepares rebar detailing and estimation from the drawings, specifications, and requirements supplied for each project. The work covers complex projects, and it is delivered to the agreed schedule.",
    ],
  },
  achievement: {
    heading: "Building strong structures and strong careers",
    paragraphs: [
      "Kings Rebar prepares reinforcement for projects, and it also trains people for careers in that work.",
      "100+ employees started their first job at Kings Rebar. More than 25 others started here before official records were kept. More than 150+ people began their careers with the company.",
      "For each of them, the job was also a new start.",
      "K. Vigneshwaran, the founder, has more than 20+ years in the industry. He hires new graduates and trains them on live project work.",
      "That training has led to longer careers. Many people who started here still work at Kings Rebar.",
    ],
  },
  commitment: {
    heading: "Our commitment",
    points: [
      "Providing opportunities for fresh talent",
      "Encouraging continuous professional development",
      "Building long-term employee relationships",
      "Creating a supportive and growth-oriented work environment",
    ],
    closing: "Kings Rebar offers jobs, and it trains people into longer careers.",
  },
  memberships: {
    heading: "Associations",
    intro:
      "Kings Rebar is a member of the Tilt-Up Concrete Association and the Rebar Detailing Association.",
    items: [
      {
        name: "Tilt-Up Concrete Association",
        body: "The Tilt-Up Concrete Association is the international trade association for tilt-up concrete construction. Founded in 1986, it brings together architects, engineers, contractors, and suppliers who design and build with tilt-up. Kings Rebar holds a company membership.",
        image: {
          src: "/images/tca-member.png",
          alt: "Tilt-Up Concrete Association member company logo",
          width: 480,
          height: 302,
        } satisfies ImageAsset,
      },
      {
        name: "Rebar Detailing Association",
        body: "The Rebar Detailing Association is a professional group for detailers, engineers, contractors, and suppliers in the rebar industry. Members meet to share detailing practice, training, and questions about the work. Kings Rebar is a member.",
        image: {
          src: "/images/redea.png",
          alt: "Rebar Detailing Association logo",
          width: 306,
          height: 246,
        } satisfies ImageAsset,
      },
    ],
  },
  founder: {
    name: "K. Vigneshwaran",
    role: "Founder",
    image: {
      src: "/images/founder-ceo.jpg",
      alt: "Portrait of K. Vigneshwaran, Founder of Kings Rebar",
      width: 1086,
      height: 1448,
    } satisfies ImageAsset,
  },
  cofounder: {
    name: "Mrs. Bala Mani A",
    role: "Co-Founder",
    paragraphs: [
      "Mrs. Bala Mani has more than 20+ years of experience in rebar detailing and estimation. She is a founding member of Kings Rebar Private Limited, and she trained employees from the company's early years.",
      "Many of the people she trained are now team leaders and heads of departments.",
      "She checks the quality of the work, with attention to accuracy and consistency on each project.",
    ],
    image: {
      src: "/images/team/bala-mani.jpg",
      alt: "Portrait of Mrs. Bala Mani A, Co-Founder of Kings Rebar",
      width: 935,
      height: 1024,
      objectPosition: "50% 18%",
    } satisfies ImageAsset,
  },
  people: {
    heading: "The team",
    members: [
      {
        name: "Mukunthan K",
        role: "GM / Estimation Head",
        image: {
          src: "/images/team/k-mukunthan.jpg",
          alt: "Portrait of Mukunthan K, GM / Estimation Head at Kings Rebar",
          width: 682,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Sarathkumar M",
        role: "Tilt-Up Panels Head",
        image: {
          src: "/images/team/m-sarathkumar.jpg",
          alt: "Portrait of Sarathkumar M, Tilt-Up Panels Head at Kings Rebar",
          width: 682,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Thangaraj K",
        role: "Concrete Masonry Unit (CMU) Head",
        image: {
          src: "/images/team/thangaraj-k.jpg",
          alt: "Portrait of Thangaraj K, Concrete Masonry Unit (CMU) Head at Kings Rebar",
          width: 769,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Suriyakumar D",
        role: "Concrete Head",
        image: {
          src: "/images/team/suriyakumar-d.jpg",
          alt: "Portrait of Suriyakumar D, Concrete Head at Kings Rebar",
          width: 796,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Santhosh M",
        role: "Foundation Head",
        image: {
          src: "/images/team/m-santhosh.jpg",
          alt: "Portrait of Santhosh M, Foundation Head at Kings Rebar",
          width: 799,
          height: 1024,
        } satisfies ImageAsset,
      },
    ],
  },
  locations: {
    heading: "Where we work",
    map: locationsMap,
    intro:
      "Kings Rebar has its head office in Aruppukottai and branch offices in Salem, Karur, Cheyyar, and Coimbatore, Tamil Nadu.",
    items: [...branches] satisfies ListItem[],
  },
  cta: {
    heading: "Tell us about your project",
    body: "Share the project drawings and requirements. Kings Rebar will review the enquiry and confirm whether it can help with detailing or estimation.",
    label: "Make an enquiry",
    href: routes.contact,
  },
} as const;

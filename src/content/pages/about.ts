import { branches, locationsMap } from "../locations";
import { routes } from "../routes";
import type { ImageAsset, ListItem, PageMeta } from "../types";

export const about = {
  meta: {
    title: "About Kings Rebar | Rebar Detailing Company",
    description:
      "Founded in 2015 by K. Vigneshwaran, Kings Rebar Private Limited provides rebar detailing and estimation from Aruppukottai, Tamil Nadu.",
  } satisfies PageMeta,
  title: "About Kings Rebar",
  intro:
    "Kings Rebar Private Limited was founded in 2015 by K. Vigneshwaran, who brings over 20 years of experience in the rebar industry. With a strong professional background and a clear vision for excellence, he established the company after gaining valuable experience with one of the leading firms in the industry.",
  summary:
    "Kings Rebar Private Limited was founded in 2015 by K. Vigneshwaran, who brings over 20 years of experience in the rebar industry. The company is headquartered in Aruppukottai, Tamil Nadu.",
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
  } satisfies ImageAsset & { video: string },
  history: {
    heading: "Our story",
    paragraphs: [
      "What began as a small team of four detailers has grown into a dynamic organization with over 90 skilled professionals and five branches across Tamil Nadu. Our headquarters is located in Aruppukottai.",
      "At Kings Rebar Private Limited, we specialize in rebar detailing and estimation services, delivering precise and efficient solutions to meet the evolving demands of the construction industry. Our experienced team is well-equipped to handle complex and challenging projects with accuracy, technical expertise, and a strong commitment to deadlines. We take pride in our steady growth and remain dedicated to delivering quality, reliability, and excellence in every project we undertake.",
    ],
  },
  achievement: {
    heading: "Building strong structures — and strong careers",
    paragraphs: [
      "At Kings Rebar, we believe in building not only strong structures but also strong careers.",
      "We are proud to share that 95 employees officially began their very first job with Kings Rebar. In addition, more than 25 employees started their early careers with us before official records were maintained. Altogether, 130+ freshers have started their professional journey with our organization.",
      "For each of them, this was not just a job — it was a new beginning in life.",
      "Our founder, K. Vigneshwaran, strongly believes in creating opportunities for fresh graduates and young talent. With over two decades of industry experience, he understands the importance of proper guidance and practical exposure at the start of a career. His vision is to provide a strong and supportive platform where individuals can learn, grow, and build a stable and successful future.",
      "By placing trust in freshers and equipping them with the right training, technical knowledge, and continuous support, he has helped shape many successful career paths. Under his leadership, Kings Rebar has become more than just a workplace — it has become a foundation for new beginnings.",
      "What makes us truly proud is the loyalty of our team. Many employees who started their careers with us continue to work at Kings Rebar today, contributing with dedication and commitment. Their long-term association reflects our positive work culture, strong leadership, and focus on sustainable growth.",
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
    closing: "At Kings Rebar, we don’t just offer jobs — we create careers and new beginnings.",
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
      alt: "Portrait of K. Vigneshwaran, founder of Kings Rebar",
      width: 1086,
      height: 1448,
    } satisfies ImageAsset,
  },
  people: {
    heading: "The team",
    members: [
      {
        name: "Bala Mani",
        role: "Managing Director",
        image: {
          src: "/images/team/bala-mani.jpg",
          alt: "Portrait of Bala Mani, managing director of Kings Rebar",
          width: 935,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "K. Mukunthan",
        role: "Estimation Head",
        image: {
          src: "/images/team/k-mukunthan.jpg",
          alt: "Portrait of K. Mukunthan, estimation head at Kings Rebar",
          width: 682,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "M. Sarathkumar",
        role: "Panel Head",
        image: {
          src: "/images/team/m-sarathkumar.jpg",
          alt: "Portrait of M. Sarathkumar, panel head at Kings Rebar",
          width: 682,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Thangaraj K",
        role: "CMU Head",
        image: {
          src: "/images/team/thangaraj-k.jpg",
          alt: "Portrait of Thangaraj K, CMU head at Kings Rebar",
          width: 769,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "Suriyakumar D.",
        role: "Concrete Head",
        image: {
          src: "/images/team/suriyakumar-d.jpg",
          alt: "Portrait of Suriyakumar D., concrete head at Kings Rebar",
          width: 796,
          height: 1024,
        } satisfies ImageAsset,
      },
      {
        name: "M. Santhosh",
        role: "Foundation Head",
        image: {
          src: "/images/team/m-santhosh.jpg",
          alt: "Portrait of M. Santhosh, foundation head at Kings Rebar",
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
    heading: "Start a conversation",
    body: "Contact Kings Rebar to discuss a project enquiry or ask about career opportunities.",
    label: "Contact Kings Rebar",
    href: routes.contact,
  },
} as const;

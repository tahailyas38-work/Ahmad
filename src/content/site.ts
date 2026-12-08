/**
 * All public copy lives here. The words match the live site (ahmadamir.co).
 *
 * No photographs of Ahmad are used. All photos are free Unsplash stock
 * (cities, factory, port, markets); see REVIEW.md for the sources.
 *
 * Email stays blank until the real address is known.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

export const person = {
  fullName: "Ahmad Amir",
  role: "Entrepreneur",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "ventures", label: "Ventures" },
  { id: "milestones", label: "Recognition" },
] as const;

export const hero = {
  focus: "Focus",
  goal: "Goal",
  heading: "Entrepreneur",
  line: "I work across sourcing, manufacturing, technology, consumer brands, real estate investments, and stocks and commodities.",
  cta: "Connect via Email",
  /** Hong Kong at dusk. Unsplash photo 1602815403836. */
  image: { src: "/images/hero-hong-kong.jpg", alt: "", width: 2200, height: 1468 },
  /** Cycled under the heading. */
  areas: [
    "Sourcing",
    "Manufacturing",
    "Technology",
    "Consumer brands",
    "Real estate investments",
    "Stocks & commodities",
  ],
};

export const metrics = [
  { value: 6, suffix: "+", label: "Areas of Work" },
  { value: 9, suffix: "+", label: "Ventures" },
] as const;

export const about = {
  heading: "About Me",
  body: "I build and direct companies, and I am also active in real estate investments and stocks and commodities. I have experience in Hong Kong, and was selected to participate in CUPP and present Van‑ber during the London programme. I like exploring new opportunities and building things from the ground up.",
  /** Small facts already stated in the body. */
  tags: ["Hong Kong", "CUPP", "London programme", "Van‑ber"],
  /** The same facts as the body, set out as a short fact sheet. */
  facts: [
    { label: "Experience", value: "Hong Kong" },
    { label: "Programme", value: "CUPP, Cyberport" },
    { label: "Presented", value: "Van‑ber, in London" },
    { label: "Also active in", value: "Real estate, stocks & commodities" },
  ],
};

export const journey = {
  heading: "My Journey",
  line: "From manufacturing and sourcing, through Van‑ber, into new brands.",
  chapters: [
    {
      index: "1",
      title: "Manufacturing & Sourcing",
      text: "Started in garments manufacturing and apparel sourcing.",
      years: "2022",
      ventures: ["AFJA Trading", "F&A Sourcing"],
      image: { src: "/images/journey-factory.jpg", alt: "A garment factory floor.", width: 1400, height: 933 } satisfies Photo,
    },
    {
      index: "2",
      title: "Exploring Technology",
      text: "Expanded into technology with Van‑ber in Hong Kong.",
      years: "2025",
      ventures: ["Van‑ber"],
      image: { src: "/images/journey-hong-kong-street.jpg", alt: "A Hong Kong street at night.", width: 1400, height: 933 } satisfies Photo,
    },
    {
      index: "3",
      title: "Building Across Opportunities",
      text: "Expanded into sourcing, consumer brands, and investments.",
      years: "2024 – 2026",
      ventures: ["Phantom Imports", "AJ Sourcing", "The Bare Edit", "Protect It", "Pause It"],
      image: { src: "/images/journey-port.jpg", alt: "Shipping containers at a port, from above.", width: 1400, height: 933 } satisfies Photo,
    },
  ],
};

export type WorkIcon = "plane" | "factory" | "cpu" | "cart" | "building" | "trend";

export const work = {
  heading: "My Work",
  line: "Sourcing, manufacturing, technology, consumer brands, real estate investments, and stocks and commodities.",
  items: [
    {
      icon: "plane" as WorkIcon,
      label: "Sourcing",
      image: "/images/work-sourcing.jpg",
      text: "I source products from China to anywhere in the world through AJ Sourcing Limited.",
      links: ["AJ Sourcing"],
    },
    {
      icon: "factory" as WorkIcon,
      label: "Manufacturing",
      image: "/images/work-manufacturing.jpg",
      text: "I manufacture garments through AFJA Trading Limited and F&A Sourcing Limited.",
      links: ["AFJA Trading", "F&A Sourcing"],
    },
    {
      icon: "cpu" as WorkIcon,
      label: "Technology",
      image: "/images/work-technology.jpg",
      text: "I developed Van‑ber around a transportation gap in Hong Kong.",
      links: ["Van‑ber"],
    },
    {
      icon: "cart" as WorkIcon,
      label: "Consumer brands",
      image: "/images/work-consumer.jpg",
      text: "I direct The Bare Edit, Protect It, and Pause It.",
      links: ["The Bare Edit", "Protect It", "Pause It"],
    },
    {
      icon: "building" as WorkIcon,
      label: "Real estate investments",
      image: "/images/work-real-estate.jpg",
      text: "I am active in real estate investments.",
      links: [],
    },
    {
      icon: "trend" as WorkIcon,
      label: "Stocks & commodities",
      image: "/images/work-markets.jpg",
      text: "I am active in stocks and commodities.",
      links: [],
    },
  ],
};

export type VentureGroup =
  | "Manufacturing"
  | "Sourcing"
  | "Technology"
  | "Consumer"
  | "Parent"
  | "Investment";

export type Venture = {
  name: string;
  role: string;
  year: string;
  group: VentureGroup;
  summary: string;
  href?: string;
  logo?: string;
};

export const ventures = {
  heading: "My Businesses & Ventures",
  line: "Companies I direct or founded, an investment, and the parent behind the ecommerce brands.",
  items: [
    {
      name: "AFJA Trading Limited",
      role: "Director",
      year: "2022",
      group: "Manufacturing",
      summary: "Garments manufacturing.",
      href: "https://www.afjatrading.com/",
      logo: "/logos/afja.svg",
    },
    {
      name: "F&A Sourcing Limited",
      role: "Director",
      year: "2022",
      group: "Manufacturing",
      summary: "Garments manufacturing and apparel sourcing.",
      logo: "/logos/fa.svg",
    },
    {
      name: "Van‑ber",
      role: "Founder",
      year: "2025",
      group: "Technology",
      summary: "A technology venture developed around a gap in local transportation in Hong Kong.",
      logo: "/logos/vanber.svg",
    },
    {
      name: "Phantom Imports",
      role: "Investor",
      year: "2024",
      group: "Investment",
      summary: "Imports cars from Japan and sells them in Pakistan.",
      logo: "/logos/phantom-imports.svg",
    },
    {
      name: "IT Traders Pakistan",
      role: "Director",
      year: "2026",
      group: "Parent",
      summary: "The parent company behind the ecommerce businesses.",
    },
    {
      name: "AJ Sourcing Limited",
      role: "Director",
      year: "2026",
      group: "Sourcing",
      summary: "Sourcing products from China to anywhere in the world.",
      logo: "/logos/aj.svg",
    },
    {
      name: "The Bare Edit",
      role: "Director",
      year: "2026",
      group: "Consumer",
      summary: "An everyday jewellery brand.",
      href: "https://www.thebareedit.pk/",
      logo: "/logos/bare-edit.svg",
    },
    {
      name: "Protect It",
      role: "Director",
      year: "2026",
      group: "Consumer",
      summary: "A car accessories brand.",
      href: "https://www.protectit.pk/",
      logo: "/logos/protect-it.svg",
    },
    {
      name: "Pause It",
      role: "Director",
      year: "2026",
      group: "Consumer",
      summary: "Products designed to help pause everyday discomfort.",
      href: "https://pauseit.pk/",
      logo: "/logos/pause-it.svg",
    },
  ] satisfies Venture[],
};

export const quotes = {
  heading: person.fullName,
  role: "Entrepreneur",
  line: "I like exploring new opportunities and building things from the ground up.",
  image: {
    src: "/images/quote-towers.jpg",
    alt: "",
    width: 2000,
    height: 1333,
    position: "center",
  } satisfies Photo,
};

export const milestones = {
  heading: "CUPP Milestone",
  image: { src: "/images/london-tower-bridge.jpg", alt: "Tower Bridge in London at dusk.", width: 1600, height: 1067 } satisfies Photo,
  line: "I was selected through the Cyberport University Partnership Programme (CUPP) to attend the London bootcamp and present Van‑ber to investors and industry professionals.",
  highlights: [
    {
      title: "Cyberport University Partnership Programme",
      text: "I participated in one of Hong Kong's leading entrepreneurship programmes.",
      place: "Hong Kong",
    },
    {
      title: "London Bootcamp",
      text: "I travelled to London as part of the programme.",
      place: "London",
    },
    {
      title: "Investor Presentation",
      text: "I presented the Van‑ber concept to investors and industry professionals.",
      place: "London",
    },
  ],
};

/** Places named across the story, shown with their live local time. */
export const reach = {
  heading: "Where the Work Happens",
  line: "The places behind the companies, the programme, and the trade routes.",
  places: [
    { name: "Hong Kong", zone: "Asia/Hong_Kong", note: "Van‑ber and the CUPP programme." },
    { name: "London", zone: "Europe/London", note: "The CUPP bootcamp and the Van‑ber presentation." },
    { name: "China", zone: "Asia/Shanghai", note: "Products sourced through AJ Sourcing." },
    { name: "Japan", zone: "Asia/Tokyo", note: "Cars imported by Phantom Imports." },
    { name: "Pakistan", zone: "Asia/Karachi", note: "IT Traders Pakistan and its brands." },
  ],
};

export const contact = {
  heading: "Let's Connect",
  line: "For business, sourcing, manufacturing, or partnership conversations.",
  cta: "Connect via Email",
  /** Leave blank until the real address is supplied; then use the bare address. */
  email: "",
  signoff: person.fullName,
  legal: "© 2026 All rights reserved.",
};

/**
 * All public copy lives here.
 *
 * The site uses no photographs of Ahmad. Visuals are the monogram,
 * venture logos (white SVGs in /public/logos), charts and type.
 *
 * PLACEHOLDERS TO CONFIRM BEFORE LAUNCH
 * - `proof` figures marked `estimate: true`
 * - every entry in `testimonials` (written as examples; swap in real,
 *   approved quotes or remove the section)
 * - `insights` notes (titles and excerpts only; no articles exist yet)
 * - `contact.email` stays blank until the real address is known.
 */

export const person = {
  fullName: "Ahmad Amir",
  initials: "AA",
  role: "Operator-investor",
  bases: "Hong Kong · Lahore",
};

export const navigation = [
  { id: "value", label: "For founders" },
  { id: "thesis", label: "Thesis" },
  { id: "portfolio", label: "Portfolio" },
  { id: "record", label: "Track record" },
  { id: "process", label: "Process" },
] as const;

export const hero = {
  eyebrow: "Operator-investor · Hong Kong · Lahore",
  heading: ["Capital that knows", "the factory floor."],
  line: "I build and back companies in supply chain, consumer brands, mobility and real assets. Founders get a cheque, and the sourcing network, manufacturing know-how and operating hours that come with it.",
  primary: { href: "#connect", label: "Pitch your company" },
  secondary: { href: "#portfolio", label: "See the portfolio" },
};

/** Headline figures. Counts of companies come from the portfolio below. */
export const proof = [
  { value: 9, suffix: "", label: "Companies built or backed", estimate: false },
  { value: 6, suffix: "", label: "Sectors under one roof", estimate: false },
  { value: 4, suffix: "", label: "Markets: HK, PK, CN, UK", estimate: false },
  { value: 50, suffix: "+", label: "Factory & supplier relationships", estimate: true },
];

export type ValueIcon = "factory" | "clock" | "store" | "handshake";

export const value = {
  kicker: "What founders get",
  heading: "More than a cheque on the cap table.",
  line: "Most early investors bring a network. I bring the parts of a company I have run myself.",
  items: [
    {
      icon: "factory" as ValueIcon,
      title: "A supply chain on day one",
      text: "Factory introductions in China and Pakistan, landed-cost models and quality checks, so your first production run is not your first lesson.",
    },
    {
      icon: "clock" as ValueIcon,
      title: "Operator hours, not board decks",
      text: "Weekly working sessions in the first 100 days on pricing, suppliers, hiring and cash. I have made the same calls in my own companies.",
    },
    {
      icon: "store" as ValueIcon,
      title: "A route to market",
      text: "A tested ecommerce stack, D2C playbooks and distribution partners across Pakistan and Hong Kong, shared with every company I back.",
    },
    {
      icon: "handshake" as ValueIcon,
      title: "Patient, aligned capital",
      text: "Pre-seed and seed cheques, reserves for follow-on, and simple terms. I invest alongside founders for the long run.",
    },
  ],
};

export type Sector = {
  id: string;
  name: string;
  short: string;
  thesis: string;
  lookFor: string[];
  stage: string;
  /** Rough share of attention, used for the allocation bar. */
  weight: number;
  related: string[];
};

export const thesis = {
  kicker: "Thesis",
  heading: "Real products, real margins, real operators.",
  line: "Six sectors where operating experience changes the outcome. Choose one to see what I look for.",
  sectors: [
    {
      id: "supply",
      name: "Supply chain & sourcing",
      short: "Sourcing",
      thesis: "Cross-border trade is still run on spreadsheets and WhatsApp. Companies that make sourcing visible and reliable will own the margin.",
      lookFor: ["Software or services that cut landed cost", "Founders who have shipped containers", "Repeat B2B buyers"],
      stage: "Pre-seed to seed",
      weight: 24,
      related: ["AJ Sourcing", "F&A Sourcing", "Phantom Imports"],
    },
    {
      id: "make",
      name: "Manufacturing",
      short: "Manufacturing",
      thesis: "Apparel and light manufacturing are moving closer to demand. Smaller, faster, better-run factories win the orders big ones cannot turn around.",
      lookFor: ["Short-run, quick-turn production", "Clear unit economics per line", "Compliance built in from day one"],
      stage: "Seed, revenue-generating",
      weight: 20,
      related: ["AFJA Trading", "F&A Sourcing"],
    },
    {
      id: "mobility",
      name: "Mobility & technology",
      short: "Mobility",
      thesis: "Dense cities still have transport gaps that the big platforms ignore. Focused products that serve one route well can grow into networks.",
      lookFor: ["A specific, painful local gap", "Early pilot or partner traction", "A path to regulatory approval"],
      stage: "Pre-seed",
      weight: 16,
      related: ["Van‑ber"],
    },
    {
      id: "consumer",
      name: "Consumer brands",
      short: "Consumer",
      thesis: "Emerging-market shoppers reward brands that look premium, ship fast and price honestly. Owning the supply chain makes that possible.",
      lookFor: ["Repeat purchase above 25%", "Contribution margin after ads", "A brand people talk about"],
      stage: "Pre-seed to seed",
      weight: 22,
      related: ["The Bare Edit", "Protect It", "Pause It"],
    },
    {
      id: "property",
      name: "Real estate",
      short: "Real estate",
      thesis: "Income-producing property in growing cities anchors the portfolio and funds patient bets elsewhere.",
      lookFor: ["Yield from day one", "Strong local operating partners", "Conservative leverage"],
      stage: "Direct & co-investment",
      weight: 10,
      related: [],
    },
    {
      id: "markets",
      name: "Public markets & commodities",
      short: "Markets",
      thesis: "Positions in listed equities and commodities keep the book liquid and give a live read on the input costs portfolio companies face.",
      lookFor: ["Liquidity and clear risk limits", "Links to portfolio input costs", "Long holding periods"],
      stage: "Liquid book",
      weight: 8,
      related: [],
    },
  ] satisfies Sector[],
};

export type Role = "Founder" | "Director" | "Investor";

export type Venture = {
  name: string;
  role: Role;
  year: number;
  sector: string;
  summary: string;
  logo?: string;
  href?: string;
};

/** Ahmad's own companies and investments. */
export const portfolio = {
  kicker: "Portfolio",
  heading: "Companies I have built, run or backed.",
  line: "Nine companies across six sectors, from garment lines in Lahore to a mobility pilot in Hong Kong.",
  items: [
    {
      name: "AFJA Trading Limited",
      role: "Director",
      year: 2022,
      sector: "Manufacturing",
      summary: "Garment manufacturing for international buyers.",
      logo: "/logos/afja.svg",
      href: "https://www.afjatrading.com/",
    },
    {
      name: "F&A Sourcing Limited",
      role: "Director",
      year: 2022,
      sector: "Manufacturing",
      summary: "Garment manufacturing and apparel sourcing.",
      logo: "/logos/fa.svg",
    },
    {
      name: "Phantom Imports",
      role: "Investor",
      year: 2024,
      sector: "Trade",
      summary: "Imports cars from Japan for buyers in Pakistan.",
    },
    {
      name: "Van‑ber",
      role: "Founder",
      year: 2025,
      sector: "Mobility",
      summary: "Technology built around a local transport gap in Hong Kong.",
      logo: "/logos/vanber.svg",
    },
    {
      name: "IT Traders Pakistan",
      role: "Director",
      year: 2026,
      sector: "Holding",
      summary: "The parent company behind the ecommerce brands.",
    },
    {
      name: "AJ Sourcing Limited",
      role: "Director",
      year: 2026,
      sector: "Sourcing",
      summary: "Sourcing products from China to anywhere in the world.",
      logo: "/logos/aj.svg",
    },
    {
      name: "The Bare Edit",
      role: "Director",
      year: 2026,
      sector: "Consumer",
      summary: "An everyday jewellery brand.",
      logo: "/logos/bare-edit.svg",
      href: "https://www.thebareedit.pk/",
    },
    {
      name: "Protect It",
      role: "Director",
      year: 2026,
      sector: "Consumer",
      summary: "Car care and accessories.",
      logo: "/logos/protect-it.png",
      href: "https://www.protectit.pk/",
    },
    {
      name: "Pause It",
      role: "Director",
      year: 2026,
      sector: "Consumer",
      summary: "Products that pause everyday discomfort.",
      logo: "/logos/pause-it.svg",
      href: "https://pauseit.pk/",
    },
  ] satisfies Venture[],
};

export const record = {
  kicker: "Track record",
  heading: "Five years, nine companies, one way of working.",
  line: "Each new company has started from what the last one taught. The chart counts companies built or backed, by year.",
  /** Cumulative companies by year, counted from the portfolio. */
  series: [
    { year: "2022", value: 2 },
    { year: "2023", value: 2 },
    { year: "2024", value: 3 },
    { year: "2025", value: 4 },
    { year: "2026", value: 9 },
  ],
  milestones: [
    {
      year: "2022",
      title: "Started on the factory floor",
      text: "Took on AFJA Trading and F&A Sourcing: garment manufacturing and apparel sourcing for international buyers.",
    },
    {
      year: "2024",
      title: "First outside investment",
      text: "Backed Phantom Imports, importing cars from Japan into Pakistan.",
    },
    {
      year: "2025",
      title: "Founded Van‑ber in Hong Kong",
      text: "Built a technology venture around a gap in local transport.",
    },
    {
      year: "2026",
      title: "Selected for CUPP, presented in London",
      text: "Chosen for the Cyberport University Partnership Programme; pitched Van‑ber to investors at the London bootcamp.",
    },
    {
      year: "2026",
      title: "Built a consumer group",
      text: "Set up IT Traders and AJ Sourcing, and launched The Bare Edit, Protect It and Pause It on one shared supply chain.",
    },
  ],
};

export const approach = {
  kicker: "Process",
  heading: "Clear, quick and founder-friendly.",
  line: "You will know where you stand at every step.",
  steps: [
    {
      step: "01",
      title: "Intro call",
      time: "Within 1 week",
      text: "Thirty minutes on the problem, the team and what you need beyond money.",
    },
    {
      step: "02",
      title: "Working diligence",
      time: "1–2 weeks",
      text: "Unit economics, supplier and cost review together. You keep the model we build.",
    },
    {
      step: "03",
      title: "Decision",
      time: "Around 3 weeks",
      text: "A clear yes or no with reasons. Simple terms, no surprises at signing.",
    },
    {
      step: "04",
      title: "First 100 days",
      time: "After closing",
      text: "An operating plan, supplier and partner introductions, and a standing weekly slot.",
    },
  ],
  terms: [
    { label: "Stage", value: "Pre-seed to seed" },
    { label: "Role", value: "Lead or follow" },
    { label: "Markets", value: "Hong Kong, Pakistan, UK and China-linked supply chains" },
    { label: "Co-investors", value: "Open to syndicates and angels" },
  ],
};

/**
 * EXAMPLE QUOTES — placeholders written for layout. Replace with real,
 * approved quotes (or remove the section) before launch.
 */
export const testimonials = {
  kicker: "From founders and partners",
  heading: "What working together looks like.",
  items: [
    {
      quote: "He walked our factory before he read our deck. Within a month our landed cost was down and our first bulk order shipped on time.",
      role: "Founder",
      context: "D2C apparel brand, Lahore",
    },
    {
      quote: "Rare to find a co-investor who can do the supply-chain diligence himself. His notes saved us weeks.",
      role: "Angel co-investor",
      context: "Hong Kong syndicate",
    },
    {
      quote: "The weekly sessions were the most useful hour of my week: real numbers, straight answers, no theatre.",
      role: "Founder",
      context: "Consumer hardware start-up",
    },
  ],
};

/** Notes: titles and excerpts only. No full articles exist yet. */
export const insights = {
  kicker: "Notes",
  heading: "Field notes from building and backing.",
  items: [
    {
      tag: "Supply chain",
      title: "Landed cost is your real gross margin",
      excerpt: "Freight, duty and rejects decide whether a product works. Why I ask for the landed-cost sheet before the pitch deck.",
      read: "5 min read",
    },
    {
      tag: "Consumer",
      title: "Three brands, one supply chain",
      excerpt: "What sharing sourcing, warehousing and a storefront across three D2C brands taught me about speed and cost.",
      read: "7 min read",
    },
    {
      tag: "Founders",
      title: "What a factory visit tells you that a deck won't",
      excerpt: "The questions I ask on the floor, and the answers that tell me a team can scale production.",
      read: "4 min read",
    },
  ],
};

export const contact = {
  kicker: "Pitch or partner",
  heading: "Building something real? Send the deck.",
  line: "I read every pitch and reply to each one. Co-investors and partners are welcome too.",
  checklist: [
    "A one-page summary or deck",
    "Stage, raise and use of funds",
    "Where you need help beyond capital",
  ],
  /** Leave blank until the real address is supplied; then use the bare address. */
  email: "",
  primary: "Email your pitch",
  secondary: "Co-invest with me",
  legal: "© 2026 Ahmad Amir. All rights reserved.",
  disclaimer: "Nothing on this site is an offer of securities or investment advice.",
};

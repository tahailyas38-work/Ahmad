/**
 * All public copy lives here.
 *
 * No photographs of Ahmad are used. The photos are generated; the prompts are in IMAGE-PROMPTS.md.
 *
 * `linkedin` stays blank until the real one is known; LinkedIn links are hidden while it is.
 */

const img = (name: string) => `/images/${name}.jpg`;

export const links = {
  email: "ahmad@ahj.com.hk",
  linkedin: "",
};

export const emailHref = links.email ? `mailto:${links.email}` : "#contact";

export const nav = [
  { label: "Ventures", href: "#ventures" },
  { label: "How I work", href: "#how" },
  { label: "Journey", href: "#journey" },
];

export const hero = {
  title: "Building companies from the ground up",
  line: "I direct and build companies in sourcing, manufacturing, technology and consumer brands, and invest in real estate, stocks and commodities.",
  primary: { label: "View my ventures", href: "#ventures" },
  secondary: { label: "Connect via Email", href: emailHref },
  /** Tags around the mark: label, x and y in a 620 × 620 box, rotation. */
  tags: [
    { label: "Sourcing", x: 130, y: 190, r: -8 },
    { label: "Manufacturing", x: 360, y: 130, r: 5 },
    { label: "Technology", x: 440, y: 290, r: -4 },
    { label: "Consumer brands", x: 30, y: 440, r: 6 },
    { label: "Investments", x: 280, y: 530, r: -6 },
  ],
};

export const reveal = {
  areas: ["Sourcing", "Manufacturing", "Technology", "Consumer brands", "Real estate", "Stocks & commodities"],
  line: "BUILDING FROM THE GROUND UP",
};

export const statement = {
  lead: "You bring the idea.",
  rest: "I’ve built the groundwork nine times.",
};

export type Venture = {
  name: string;
  summary: string;
  /** Four or five lines, shown beside the photos on desktop. */
  about: string;
  photo: string;
  logo?: string;
  wordmark?: string;
  href?: string;
};

export const ventures = {
  heading: "My businesses",
  line: "Companies I direct or founded, an investment, and the parent behind the ecommerce brands.",
  items: [
    { name: "AFJA Trading Limited", summary: "Garments manufacturing.",
      about: "Makes woven and knit garments for apparel brands around the world, from casualwear and sportswear to uniforms. Founded in 2007, with production in China and Vietnam.", photo: img("biz-01-afja"), logo: "/logos/afja.svg", href: "https://www.afjatrading.com/" },
    { name: "F&A Sourcing Limited", summary: "Garments manufacturing and apparel sourcing.",
      about: "Works alongside AFJA Trading to manufacture garments and source apparel for brands. Together they take an order from fabric and first sample through to production and shipping.", photo: img("biz-02-fa-sourcing"), logo: "/logos/fa.svg" },
    { name: "Van‑ber", summary: "A technology venture developed around a gap in local transportation in Hong Kong.",
      about: "A technology venture built around a gap in local transportation in Hong Kong. I presented it to investors at a London bootcamp, through Cyberport’s University Partnership Programme.", photo: img("biz-03-vanber"), logo: "/logos/vanber.svg" },
    { name: "Phantom Imports", summary: "Imports cars from Japan and sells them in Pakistan.",
      about: "Imports cars from Japan and sells them in Pakistan. I invested in 2024, alongside my investments in real estate, stocks and commodities.", photo: img("biz-04-phantom-imports"), logo: "/logos/phantom-imports.svg" },
    { name: "IT Traders Pakistan", summary: "The parent company behind the ecommerce businesses.",
      about: "The Lahore company behind three ecommerce brands: The Bare Edit, Protect It and Pause It. Between them they sell jewellery, car accessories and self-care products online.", photo: img("biz-05-it-traders"), wordmark: "IT TRADERS" },
    { name: "AJ Sourcing Limited", summary: "Sourcing products from China to anywhere in the world.",
      about: "Sources products from China for businesses anywhere in the world. The Hong Kong team finds manufacturers, coordinates production, inspects quality and arranges delivery to your door.", photo: img("biz-06-aj-sourcing"), logo: "/logos/aj.svg", href: "https://www.ajsourcing.com.hk/" },
    { name: "The Bare Edit", summary: "An everyday jewellery brand.",
      about: "Jewellery made for every day: necklaces, bracelets, bangles, rings, earrings and anklets. Quietly elevated pieces, designed to be worn on repeat.", photo: img("biz-07-bare-edit"), logo: "/logos/bare-edit.svg", href: "https://www.thebareedit.pk/" },
    { name: "Protect It", summary: "A car accessories brand.",
      about: "Car care and accessories for drivers in Pakistan, including screen protectors made for Haval and Jaecoo models, cleaning kits, leather care and car aroma.", photo: img("biz-08-protect-it"), logo: "/logos/protect-it.svg", href: "https://www.protectit.pk/" },
    { name: "Pause It", summary: "Products designed to help pause everyday discomfort.",
      about: "Small products for life’s everyday interruptions: patches and self-care for sleep, travel and cramps. Pause the interruption, then get on with the day.", photo: img("biz-09-pause-it"), logo: "/logos/pause-it.svg", href: "https://pauseit.pk/" },
  ] satisfies Venture[],
};

export const before = {
  title: ["STARTED IN", "GARMENTS"],
  cards: [
    { title: "Making clothes.", tag: "MANUFACTURING · 2022", photo: img("start-01-making"), r: -7 },
    { title: "Sourcing for brands.", tag: "APPAREL · 2022", photo: img("start-02-sourcing"), r: 6 },
  ],
};

export const how = {
  heading: "How I work",
  line: "Before any company exists, there is groundwork. These are the five things I do for every venture, which is why",
  strong: "I work across sourcing, manufacturing, technology, brands and investment at once.",
  cta: "Work with me",
  steps: [
    { title: "Source", text: "Find the right product and the right supplier. I source from China to anywhere in the world.", r: -4, dy: 0 },
    { title: "Manufacture", text: "Make it well, at a quality and scale that holds up. I manufacture garments in Hong Kong and China.", r: -7, dy: 34 },
    { title: "Build the tech", text: "Solve a real gap, not an imagined one. Van‑ber started from a transport gap in Hong Kong.", r: 3, dy: 70 },
    { title: "Build the brand", text: "Put a name on it that customers trust. Three consumer brands, launched in Pakistan.", r: -3, dy: 18 },
    { title: "Invest", text: "Put capital to work where it compounds: imports, real estate, stocks and commodities.", r: 5, dy: 60 },
  ],
};

export const journey = {
  heading: "My journey",
  line: "From the factory floor to new brands, one company at a time.",
  items: [
    { year: "2022", title: "AFJA Trading", text: "Started in garments, manufacturing in Hong Kong and China.", photo: img("journey-01-garments") },
    { year: "2022", title: "F&A Sourcing", text: "Making garments and sourcing apparel for brands, with AFJA.", photo: img("journey-07-fa") },
    { year: "2024", title: "Phantom Imports", text: "Invested in importing cars from Japan to sell in Pakistan.", photo: img("journey-02-cars") },
    { year: "2025", title: "Van‑ber", text: "A technology venture built on a transport gap in Hong Kong.", photo: img("journey-03-vanber") },
    { year: "CUPP", title: "London bootcamp", text: "Selected through Cyberport to present Van‑ber to investors.", photo: img("journey-04-london") },
    { year: "2026", title: "AJ Sourcing", text: "Sourcing products from China for businesses worldwide.", photo: img("journey-05-sourcing") },
    { year: "2026", title: "IT Traders", text: "The parent company behind three consumer brands in Pakistan.", photo: img("journey-06-brands") },
    { year: "2026", title: "The Bare Edit", text: "A jewellery brand in Pakistan, made for wearing every day.", photo: img("journey-08-bare-edit") },
    { year: "2026", title: "Protect It", text: "Car accessories in Pakistan, from screen guards to car care.", photo: img("biz-08-protect-it") },
    { year: "2026", title: "Pause It", text: "Patches and self‑care made to pause everyday discomfort.", photo: img("biz-09-pause-it") },
  ],
};

export const places = {
  heading: "Hong Kong to the world",
  line: "Based in Hong Kong. Sourcing in China, cars from Japan, brands in Pakistan, and investors in London.",
  cta: "Start a conversation",
  /** Floating photos: parallax speed, x, y, width, height (in a 1440 × 960 frame), rotation. */
  photos: [
    { s: 0.15, x: 60, y: 90, w: 230, h: 290, r: -5, photo: img("wall-01-hong-kong") },
    { s: 0.25, x: 330, y: 40, w: 200, h: 250, r: 4, photo: img("wall-02-garments") },
    { s: 0.35, x: 1130, y: 70, w: 250, h: 300, r: 6, photo: img("wall-03-london") },
    { s: 0.15, x: 920, y: 30, w: 180, h: 220, r: -4, photo: img("wall-07-property") },
    { s: 0.25, x: -20, y: 520, w: 260, h: 320, r: 4, photo: img("wall-04-china") },
    { s: 0.35, x: 300, y: 600, w: 210, h: 260, r: -6, photo: img("wall-08-commodities") },
    { s: 0.15, x: 940, y: 600, w: 220, h: 270, r: 5, photo: img("wall-06-pakistan") },
    { s: 0.25, x: 1190, y: 500, w: 230, h: 290, r: -3, photo: img("wall-05-japan") },
  ],
};

export const contact = {
  heading: "Let’s talk",
  line: "For business, sourcing, manufacturing or partnership conversations. Here is what people usually ask first.",
  questions: [
    { q: "Can you source products for me?", a: "Yes. Through AJ Sourcing Limited I source products from China and ship them to anywhere in the world." },
    { q: "Do you manufacture garments?", a: "Yes. AFJA Trading and F&A Sourcing manufacture garments and source apparel in Hong Kong and China." },
    { q: "Are you open to partnerships?", a: "Yes, for sourcing, manufacturing, technology or a brand you are building. I also invest in imports, real estate, stocks and commodities." },
    { q: "Where are you based?", a: "Hong Kong. The work runs across China, Japan, Pakistan and London." },
  ],
  photo: img("contact-01"),
  photoLabel: "Hong Kong",
};

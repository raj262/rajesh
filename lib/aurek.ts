export const studio = {
  name: "Rajesh",
  email: "designer.rajesh567@gmail.com",
  phoneDisplay: "+91 91298 74494",
  phoneHref: "tel:+919129874494",
  address: "India",
  map: "https://maps.google.com/?q=India",
  city: "India",
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "Dribbble", href: "https://dribbble.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajesh-verma-b42615118/" },
];

export const templateLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "404", href: "/404" },
];

export const services = [
  {
    index: "01",
    title: "Brand identity",
    image: "/media/svc-1.jpg",
    tags: "Logo · Systems · Guidelines",
    text: "Logos, visual systems and guidelines that give a business a clear, recognisable voice — built to work from a business card to a billboard.",
  },
  {
    index: "02",
    title: "Web & UI design",
    image: "/media/svc-2.jpg",
    tags: "Websites · Product · Framer",
    text: "Websites and product interfaces designed in Figma and built in Framer — fast, responsive and easy for your team to edit.",
  },
  {
    index: "03",
    title: "Motion & video",
    image: "/media/svc-3.jpg",
    tags: "Animation · Editing · 3D",
    text: "Logo animations, launch films and social edits that make a brand feel alive on every screen it touches.",
  },
  {
    index: "04",
    title: "Illustration & direction",
    image: "/media/svc-4.jpg",
    tags: "Editorial · Print · Campaign",
    text: "Editorial illustration, campaign concepts and art direction for shoots with a clear, consistent point of view.",
  },
];

export const steps = [
  {
    index: "01",
    week: "Week 1",
    title: "Discover",
    text: "A short call and a written brief — goals, audience, references and what really matters.",
    image: "/media/svc-1.jpg",
  },
  {
    index: "02",
    week: "Week 1–2",
    title: "Define",
    text: "Direction boards and a clear plan. Look, scope and timeline agreed before anything is built.",
    image: "/media/svc-2.jpg",
  },
  {
    index: "03",
    week: "Week 2–6",
    title: "Design",
    text: "Concepts become real screens, systems and motion — refined together in two focused rounds.",
    image: "/media/svc-3.jpg",
  },
  {
    index: "04",
    week: "Week 6–8",
    title: "Deliver",
    text: "Final files, a live site or a handover call — organised so your team can run with it.",
    image: "/media/svc-4.jpg",
  },
];

export const plans = [
  {
    name: "Sprint",
    time: "2 weeks",
    price: "₹1.5L",
    text: "A focused burst for one deliverable: a logo refresh, a landing page or a launch film.",
    points: ["One deliverable, two rounds", "Kick-off call and written brief", "Source files and handover"],
  },
  {
    name: "Project",
    time: "6 – 8 weeks",
    price: "₹4.5L",
    text: "The full launch: identity, website and motion built together as one system.",
    points: ["Brand identity and guidelines", "Framer website, CMS ready", "Motion toolkit and launch assets"],
  },
  {
    name: "Retainer",
    time: "Monthly",
    price: "₹1.2L/mo",
    text: "Ongoing design support for teams who ship often and want one trusted designer on call.",
    points: ["Up to 40 hours a month", "Priority turnaround", "Monthly planning call"],
  },
];

export const ticker = [
  "(A) Colour",
  "(B) Object",
  "(C) Light",
  "(D) Editorial",
  "(E) Texture",
  "(F) Print",
];

const sharedApproach =
  "We started with a short workshop and a moodboard, then built a compact system: a wordmark, a type pair, a confident colour palette and a set of layouts that flex from packaging to screens. Motion principles came last, so every animation feels like part of the same family.";

const sharedOutcome =
  "A launch-ready identity, guidelines the team actually uses, and a Framer website they can update without a developer.";

export const projects = [
  {
    slug: "halden-roasters",
    image: "/media/halden.jpg",
    index: "01",
    title: "Halden Roasters",
    client: "Halden Coffee Co.",
    discipline: "Brand Identity",
    services: "Brand identity, Packaging, Art direction",
    year: "2026",
    tone: "#c4a574",
    ink: "#1a120c",
    summary:
      "A tactile identity and packaging system for a small-batch roastery — built around warm kraft stock, a hand-cut wordmark and a label grid that scales across forty blends.",
    brief:
      "Halden Roasters had great coffee and no clear face. Bags, cups and the website all said something different. The goal was one recognisable voice across every touchpoint, simple enough for a small team to run day to day.",
    approach: sharedApproach,
    outcome: sharedOutcome,
  },
  {
    slug: "vessel-audio",
    image: "/media/vessel.jpg",
    index: "02",
    title: "Vessel Audio",
    client: "Vessel Sound Lab",
    discipline: "Motion & 3D",
    services: "Motion design, 3D, Video editing",
    year: "2026",
    tone: "#d7dbe0",
    ink: "#101114",
    summary:
      "A liquid-chrome motion identity for an experimental audio label — logo animations, launch film and a library of loops edited for every social format.",
    brief:
      "Vessel Audio needed a launch identity for its first speaker that felt as considered as the product itself. The goal was one recognisable voice across every touchpoint, simple enough for a small team to run day to day.",
    approach: sharedApproach,
    outcome: sharedOutcome,
  },
  {
    slug: "lumen-care",
    image: "/media/lumen.jpg",
    index: "03",
    title: "Lumen Care",
    client: "Lumen Health",
    discipline: "UI/UX Design",
    services: "Product design, UX research, Design system",
    year: "2025",
    tone: "#f3efe8",
    ink: "#1c2430",
    summary:
      "Redesigning a care-booking app from the first tap to the follow-up message, cutting the booking flow from eleven screens to four.",
    brief:
      "Lumen Care was moving from one hero product to a full skincare range and needed a system that could grow. The goal was one recognisable voice across every touchpoint, simple enough for a small team to run day to day.",
    approach: sharedApproach,
    outcome: sharedOutcome,
  },
  {
    slug: "arcfield-studio",
    image: "/media/arcfield.jpg",
    index: "04",
    title: "Arcfield Studio",
    client: "Arcfield Architects",
    discipline: "Web Design & Development",
    services: "Web design, Development, CMS",
    year: "2025",
    tone: "#d5d0c8",
    ink: "#1a1a1a",
    summary:
      "A quiet, image-led website for an architecture practice — designed in Figma, built in Framer, with a CMS the team updates themselves.",
    brief:
      "Arcfield Studio wanted a portfolio site that let its buildings speak, with almost no interface in the way. The goal was one recognisable voice across every touchpoint, simple enough for a small team to run day to day.",
    approach: sharedApproach,
    outcome: sharedOutcome,
  },
  {
    slug: "pale-tide-editions",
    image: "/media/pale.jpg",
    index: "05",
    title: "Pale Tide Editions",
    client: "Pale Tide Press",
    discipline: "Illustration",
    services: "Illustration, Editorial, Print",
    year: "2024",
    tone: "#efe6d6",
    ink: "#241c16",
    summary:
      "A series of twelve linocut illustrations and print covers for an independent publisher’s seasonal fiction list.",
    brief:
      "Pale Tide Editions publishes small runs of new fiction and wanted covers that feel collected, not mass-produced. The goal was one recognisable voice across every touchpoint, simple enough for a small team to run day to day.",
    approach: sharedApproach,
    outcome: sharedOutcome,
  },
  {
    slug: "northline-festival",
    image: "/media/northline.jpg",
    index: "06",
    title: "Northline Festival",
    client: "Northline Music Festival",
    discipline: "Art direction",
    services: "Art direction, Posters, Motion",
    year: "2024",
    tone: "#ff4d1c",
    ink: "#140804",
    summary:
      "A loud, flexible poster system and motion identity for a three-day music festival, built to stretch from street posters to stage screens.",
    brief:
      "Northline needed a festival identity that could change every year without losing its voice, and work as well on a phone screen as on a six-metre banner.",
    approach:
      "A bold type system, a rotating colour palette and a set of motion rules that let the team generate new posters in minutes.",
    outcome: "Over 120 poster variations, stage visuals and a social toolkit, all from one simple system.",
  },
] as const;

export type Project = (typeof projects)[number];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const quote = {
  text: "Rajesh rebuilt our brand in six weeks and made it feel like it had always been ours. Enquiries doubled within a quarter.",
  name: "Daniel Okafor",
  role: "Founder, Halden Coffee Co.",
};

export const serviceOptions = [
  "Brand identity",
  "Web & UI design",
  "Motion & video",
  "Full launch (all of the above)",
];

export const budgetOptions = ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+"];

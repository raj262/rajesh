export const contact = {
  email: "designer.rajesh567@gmail.com",
  phoneDisplay: "+91 91298 74494",
  phoneHref: "tel:+919129874494",
  whatsapp: "https://wa.me/919129874494",
};

export const projects = [
  {
    id: "noma",
    index: "01",
    title: "Noma Objects",
    discipline: "Identity / Digital",
    year: "2024",
    lightText: true,
  },
  {
    id: "aster",
    index: "02",
    title: "Aster House",
    discipline: "Art direction / Web",
    year: "2023",
    lightText: true,
  },
  {
    id: "field",
    index: "03",
    title: "Field Notes",
    discipline: "Editorial / Packaging",
    year: "2023",
    lightText: false,
  },
  {
    id: "morrow",
    index: "04",
    title: "Morrow Studio",
    discipline: "Strategy / Identity",
    year: "2022",
    lightText: true,
  },
] as const;

export type Project = (typeof projects)[number];

export const services = [
  {
    index: "01",
    title: "UI/UX Design",
    text: "User-focused interfaces and experiences that feel clear, intuitive, and effortless to use.",
  },
  {
    index: "02",
    title: "Web Development",
    text: "Fast, responsive, and scalable websites built with thoughtful interactions and clean code.",
  },
  {
    index: "03",
    title: "App Development",
    text: "Useful mobile app experiences designed around real user needs and smooth digital journeys.",
  },
  {
    index: "04",
    title: "Web Designing",
    text: "Distinctive visual systems, layouts, and responsive designs that make your brand stand out.",
  },
];

export const steps = [
  {
    index: "01",
    title: "Listen",
    text: "We start with the questions behind the brief.",
  },
  {
    index: "02",
    title: "Find the shape",
    text: "Research becomes a clear creative direction.",
  },
  {
    index: "03",
    title: "Make it real",
    text: "We build, refine, and make the work sing.",
  },
  {
    index: "04",
    title: "Send it out",
    text: "A thoughtful launch, ready for what comes next.",
  },
];

export const nav = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#about", id: "about", label: "About" },
  { href: "#services", id: "services", label: "Services" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export const plans = [
  {
    name: "Sprint",
    time: "One piece",
    price: "On request",
    text: "A focused burst for one deliverable — an interface, a landing page, or a visual system.",
    points: ["One deliverable, refined together", "A short brief before any pixels", "Files you can keep"],
  },
  {
    name: "Project",
    time: "Brief to launch",
    price: "On request",
    text: "Identity, website, and the build that follows, treated as one piece of work.",
    points: ["Direction agreed before production", "Design and development together", "A launch you can run with"],
  },
  {
    name: "Retainer",
    time: "Ongoing",
    price: "On request",
    text: "A designer on call for teams who ship often and want one person who already knows the work.",
    points: ["A monthly rhythm", "Priority on the next thing", "Direct conversation, no ticket maze"],
  },
];

export const faqs = [
  {
    question: "What do you actually make?",
    answer:
      "Interfaces, websites, and the visual system around them. UI/UX, web design, web development, and app experiences.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Founders, cultural teams, and studios who want the work to feel obvious once it’s done. A small number of projects at a time.",
  },
  {
    question: "How does a project start?",
    answer:
      "With the questions behind the brief. Then a direction, then the build. You always know what comes next.",
  },
  {
    question: "Where are you based?",
    answer: "Based everywhere. Write, call, or WhatsApp — the work happens remotely.",
  },
];

export const ticker = ["Identity", "Digital", "UI/UX", "Web", "Apps", "Editorial", "Direction", "Motion"];

import type { ContactChannel } from "@/lib/types";

export const SITE_CONFIG = {
  name: "Pandhega Gesahirganov",
  shortName: "P. Gesahirganov",
  monogram: "PG",
  url: "https://hirganov.my.id",
  domain: "hirganov.my.id",
  roleTitle: "Technical Sales Engineer",
  headline: "Technical Sales Engineer | Mechanical Engineering | Systems & AI",
  coreStatement: "I bridge engineering, business, and technology.",
  positioning:
    "An engineer by foundation, a technical salesperson by profession, and a systems builder by curiosity.",
  heroParagraphs: [
    "With a background in mechanical engineering, manufacturing, and international industrial work experience, I approach technical sales through product knowledge, practical engineering, and commercial thinking.",
    "Beyond my professional career, I build independent projects involving software development, audio DSP, sales workflow tooling, AI-assisted systems, and procedural creative production.",
  ],
  closingPrinciple:
    "I believe the best solutions emerge when technical understanding meets structured thinking and practical execution.",
  seo: {
    defaultTitle:
      "Pandhega Gesahirganov | Technical Sales Engineer, Engineering & AI Projects",
    defaultDescription:
      "Portfolio of Pandhega Gesahirganov, combining technical sales, mechanical engineering, manufacturing experience, and independent software, AI, and systems projects.",
  },
  resume: {
    pdfAvailable: false,
    pdfPath: null as string | null,
    statusNote:
      "An ATS-friendly PDF version of the resume is being finalized and will be linked here once supplied.",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    label: "Direct Email",
    value: "pandhega.g12@gmail.com",
    href: "mailto:pandhega.g12@gmail.com",
    verified: true,
    note: "Verified direct email from LinkedIn profile.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/pandhega-gesahirganov",
    href: "https://www.linkedin.com/in/pandhega-gesahirganov/",
    verified: true,
    note: "Verified LinkedIn profile.",
  },
  {
    id: "github",
    label: "GitHub",
    value: null,
    href: null,
    verified: false,
    note: "Public repository profile URL pending confirmation.",
  },
];

export const BRAND_PILLARS = [
  {
    code: "01",
    title: "Technical Credibility",
    description:
      "Grounded in mechanical engineering, CNC machining, manufacturing operations, and industrial product context.",
  },
  {
    code: "02",
    title: "Commercial Understanding",
    description:
      "Focused on technical sales, customer requirement clarification, product fit, and practical business processes.",
  },
  {
    code: "03",
    title: "Systems Thinking",
    description:
      "Structured workflows, modular software architecture, deterministic automation, and documented project specs.",
  },
  {
    code: "04",
    title: "Evidence-Based Execution",
    description:
      "Clear distinction between implemented, tested software and early-stage concepts, research, or explorations.",
  },
] as const;

import type { ContactChannel } from "@/lib/types";

export const SITE_CONFIG = {
  brandName: "Hirganov",
  brandTagline: "Consulting & Digital Systems",
  name: "Pandhega Gesahirganov",
  shortName: "P. Gesahirganov",
  monogram: "HG",
  url: "https://www.hirganov.my.id",
  domain: "hirganov.my.id",
  domains: {
    main: "https://www.hirganov.my.id",
    sales: "https://sales.hirganov.my.id",
    ai: "https://ai.hirganov.my.id",
  },
  roleTitle: "Technical Sales Engineer",
  headline: "Technical Sales Engineer | Mechanical Engineering | Systems & AI",
  studioHeadline: "Turning Complex Problems Into Practical Systems.",
  studioSubheadline:
    "I help businesses simplify workflows, build useful digital tools, and turn technical ideas into working solutions.",
  studioSecondaryStatement:
    "Engineering mindset. Business-oriented execution. Practical technology.",
  coreStatement: "I bridge engineering, business, and technology.",
  positioning:
    "Hirganov is an independent consulting and digital solutions studio focused on practical business tools, workflow optimization, automation, and technical problem-solving.",
  heroParagraphs: [
    "With a background in mechanical engineering, manufacturing, and international industrial work experience, I approach technical sales through product knowledge, practical engineering, and commercial thinking.",
    "Beyond my professional career, I build independent projects involving software development, audio DSP, sales workflow tooling, AI-assisted systems, and procedural creative production.",
  ],
  closingPrinciple:
    "I believe the best solutions emerge when technical understanding meets structured thinking and practical execution.",
  seo: {
    defaultTitle:
      "Hirganov — Turning Complex Problems Into Practical Systems",
    defaultDescription:
      "Independent consulting and digital solutions studio focused on practical business systems, workflow optimization, AI automation, and technical problem-solving.",
  },
  resume: {
    pdfAvailable: false,
    pdfPath: null as string | null,
    statusNote:
      "An ATS-friendly PDF version of the resume is being finalized and will be linked here once supplied.",
  },
} as const;

export const MAIN_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROFILE_LINKS = [
  {
    label: "Technical Sales Engineer",
    description: "Industrial machinery, B2B sales & career record",
    href: "/sales",
    subdomain: "sales.hirganov.my.id",
  },
  {
    label: "Software & AI",
    description: "Systems architecture, Python/JS & AI workflows",
    href: "/ai",
    subdomain: "ai.hirganov.my.id",
  },
  {
    label: "Structured Resume",
    description: "Web CV, certifications & qualifications",
    href: "/resume",
    subdomain: "hirganov.my.id/resume",
  },
] as const;

// Preserved alias for backward compatibility
export const NAV_ITEMS = MAIN_NAV_ITEMS;

export const BUSINESS_PROBLEMS = [
  {
    code: "PROB-01",
    title: "Fragmented Sales Operations",
    description:
      "Leads, quotations, and customer follow-ups scattered across spreadsheets, chat threads, and inboxes with no pipeline visibility.",
  },
  {
    code: "PROB-02",
    title: "Manual Reporting & Admin Overhead",
    description:
      "Hours lost every week compiling repetitive status summaries, quotation margins, and operational reports by hand.",
  },
  {
    code: "PROB-03",
    title: "Disconnected Internal Workflows",
    description:
      "Engineering specs, commercial proposals, and delivery tracking living in separate tools that do not talk to each other.",
  },
  {
    code: "PROB-04",
    title: "Unstructured Customer Follow-Up",
    description:
      "Long B2B technical sales cycles stalling because overdue follow-ups and technical requirements lack a single source of truth.",
  },
  {
    code: "PROB-05",
    title: "Repetitive Production & Content Tasks",
    description:
      "Recurring documentation, media, or data-processing steps done ad hoc instead of through repeatable, quality-checked pipelines.",
  },
  {
    code: "PROB-06",
    title: "Technical Ideas Stuck as Concepts",
    description:
      "Practical internal tool ideas that never move from whiteboard notes to a working, tested utility your team can actually use.",
  },
] as const;

export const SOLUTION_CATEGORIES = [
  {
    code: "SOL-01",
    title: "Business Systems",
    summary:
      "Focused internal tools that organize commercial operations, pipeline tracking, and decision-ready reporting.",
    items: [
      "Custom CRM & sales pipeline workflows",
      "Quotation & margin calculation tools",
      "Operational & commercial dashboards",
      "Spreadsheet & reporting automation",
      "Internal team productivity utilities",
    ],
  },
  {
    code: "SOL-02",
    title: "AI & Automation",
    summary:
      "Structured, verifiable AI-assisted workflows designed around explicit data contracts rather than brittle prompts.",
    items: [
      "AI-assisted operational workflow design",
      "Structured document & brief processing",
      "Deterministic creative production pipelines",
      "Internal AI advisory & grading utilities",
      "Context-engineered agent workflows (ICM)",
    ],
  },
  {
    code: "SOL-03",
    title: "Technical Solutions",
    summary:
      "Practical engineering utilities and documentation systems grounded in manufacturing and mechanical domain knowledge.",
    items: [
      "Technical specification & documentation systems",
      "Engineering workflow & diagnostic tools",
      "Industrial & mechanical problem structuring",
      "Modular Python / TypeScript local utilities",
      "Automated validation & quality-control gates",
    ],
  },
] as const;

export const PROCESS_STAGES = [
  {
    step: "01",
    title: "Discover",
    description:
      "Map the real operational bottleneck, constraints, existing tools, and commercial requirements before writing code.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Define clean data structures, workflow architecture, and a realistic implementation plan with clear scope boundaries.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Develop practical, modular software, automation, or workflow tools focused on daily usability over unnecessary bloat.",
  },
  {
    step: "04",
    title: "Validate",
    description:
      "Verify outputs against real scenarios, document known limitations honestly, and refine based on observed results.",
  },
] as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    label: "Direct Email",
    value: "contactme@hirganov.my.id",
    href: "mailto:contactme@hirganov.my.id",
    verified: true,
    note: "Verified direct email address.",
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
    note: "Public profile URL pending confirmation (verified repo linked on PRJ-02).",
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

import type { CapabilityGroup } from "@/lib/types";

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "mechanical-industrial",
    code: "CAP-01",
    title: "Mechanical & Industrial Engineering",
    description:
      "Shop-floor and academic engineering foundation across CNC machining, SolidWorks CAD, precision assembly, and manufacturing operations.",
    items: [
      "CNC Lathe, CNC Milling & 5-axis grinding operations (G-code)",
      "SolidWorks 3D CAD (CSWA Certified) & technical drawing",
      "Mechanical assembly, machine fitting & heavy machinery maintenance",
      "SAP ERP (MM/PP), production planning & inventory control",
      "Precision measurement (dial indicator, block gauge, micrometer)",
      "ISO and DIN standards & European QC familiarity",
      "Fanuc CNC control & tooling/jigs familiarity",
    ],
    relatedProjectSlugs: [
      "gedee-weiler-lathe-cut-research",
      "macbook-thermal-bridge",
    ],
  },
  {
    id: "technical-sales",
    code: "CAP-02",
    title: "Technical Sales, Project Management & Analytics",
    description:
      "Bridging technical product specifications with industrial customer requirements, TCO proposals, CNC commissioning, and data-driven execution.",
    items: [
      "B2B technical consultative sales & high-value closing (€206k+ CNC deal)",
      "Total Cost of Ownership (TCO) pitching & proposal preparation",
      "CNC installation logistics, foundation specs & commissioning",
      "Project management & stakeholder alignment (Google Certified)",
      "Data analytics, SQL & spreadsheet reporting (Google Certified)",
      "Sales pipeline design & aftersales service coordination",
    ],
    relatedProjectSlugs: [
      "personal-sales-crm",
      "local-quest",
      "business-model-research",
    ],
  },
  {
    id: "software-automation",
    code: "CAP-03",
    title: "Software, DSP & Automation",
    description:
      "Independent software development focused on modular pipelines, audio signal processing, structured data, and local web tools.",
    items: [
      "Python (modular packages, CLI tools, Pytest)",
      "Audio DSP (librosa, SciPy, NumPy, MIDI export)",
      "Node.js & Vanilla JavaScript local web apps",
      "Django & relational data modeling exploration",
      "Excel & VBA workflow support",
      "JSON Schema & structured project data contracts",
    ],
    relatedProjectSlugs: [
      "music-analyzer",
      "pixel-story-engine",
      "js-senior-mentor-lab",
      "personal-sales-crm",
    ],
  },
  {
    id: "ai-system-design",
    code: "CAP-04",
    title: "AI & System Design",
    description:
      "Designing structured, verifiable workflows where AI agents operate on explicit context files, schemas, and validation gates.",
    items: [
      "AI-assisted software & workflow development",
      "Google Gemini API integration",
      "Context engineering & ICM workspaces",
      "Agent workflows & task specifications",
      "Structured project documentation & QC gates",
      "Creative production automation",
    ],
    relatedProjectSlugs: [
      "ai-agent-workflow",
      "js-senior-mentor-lab",
      "ai-creative-production",
    ],
  },
  {
    id: "creative-production",
    code: "CAP-05",
    title: "Procedural Creative & Video Systems",
    description:
      "Code-driven animation, pixel-art production pipelines, procedural audio mixing, and deterministic FFmpeg rendering.",
    items: [
      "Storyboarding & scene/timing specifications",
      "Pixel-art & Pen-and-Wash procedural rendering",
      "HTML5 Canvas, Pillow & FFmpeg video pipelines",
      "Procedural audio synthesis & -14 LUFS mastering",
      "Automated visual, audio & timeline QC",
    ],
    relatedProjectSlugs: [
      "pixel-story-engine",
      "procedural-film-studio",
      "ai-creative-production",
    ],
  },
];

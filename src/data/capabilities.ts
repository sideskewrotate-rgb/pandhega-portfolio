import type { CapabilityGroup } from "@/lib/types";

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "mechanical-industrial",
    code: "CAP-01",
    title: "Mechanical & Industrial Engineering",
    description:
      "Shop-floor and academic engineering foundation across CNC machining, precision assembly, and manufacturing operations.",
    items: [
      "CNC Lathe & CNC Milling operations",
      "CAM programming fundamentals",
      "Mechanical assembly & machine fitting",
      "Manufacturing process familiarity",
      "Precision measurement (dial indicator, block gauge, micrometer)",
      "ISO and DIN standards familiarity",
      "Fanuc CNC control familiarity",
    ],
    relatedProjectSlugs: ["macbook-thermal-bridge"],
  },
  {
    id: "technical-sales",
    code: "CAP-02",
    title: "Technical Sales & Business",
    description:
      "Bridging technical product specifications with industrial customer requirements, quotations, and long-cycle follow-ups.",
    items: [
      "B2B technical sales",
      "Industrial machinery & machine tools context",
      "Technical product knowledge & requirement clarification",
      "Customer relationship management",
      "Sales pipeline & follow-up workflow design",
      "Aftersales service coordination",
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

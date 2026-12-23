import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { CONTACT_CHANNELS } from "@/data/site";
import { MetadataLabel, SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";

export const metadata: Metadata = {
  title: "Software & AI Systems — Pandhega Gesahirganov",
  description:
    "Software & AI engineering portfolio of Pandhega Gesahirganov: Python DSP, Next.js B2B CRM, AI-assisted workflows, and deterministic video pipelines.",
  alternates: { canonical: "/ai" },
};

const AI_FEATURED_SLUGS = [
  "pixel-story-engine",
  "personal-sales-crm",
  "music-analyzer",
  "js-senior-mentor-lab",
  "procedural-film-studio",
  "ai-agent-workflow",
] as const;

const CORE_STACK = [
  {
    group: "Languages & Runtimes",
    items: ["Python 3.12", "TypeScript / JavaScript", "Node.js", "HTML5 / CSS3"],
  },
  {
    group: "Frameworks & Libraries",
    items: ["Next.js 15 (App Router)", "React 19", "Tailwind CSS", "Pillow / NumPy / SciPy / librosa"],
  },
  {
    group: "AI, Data & Media Pipelines",
    items: ["Google Gemini API", "ICM Context Engineering", "FFmpeg & ffprobe QC", "JSON Schema & Pytest"],
  },
  {
    group: "Tooling & Working Familiarity",
    items: ["Git & GitHub", "REST API Design", "Repository Pattern", "Excel / VBA & Django (Exploration)"],
  },
] as const;

const ARCHITECTURE_PATTERNS = [
  {
    project: "Personal Technical Sales CRM (PRJ-02)",
    pattern: "Layered Next.js App Router + Repository Pattern",
    detail:
      "Decouples UI and 16 REST routes from storage via src/repositories/* so local JSON persistence swaps cleanly to Postgres/Supabase.",
  },
  {
    project: "Pixel Story Engine (PRJ-01)",
    pattern: "Contract-First Pipeline + Reversible Patch Engine",
    detail:
      "Enforces JSON Schema validation, content-hashed asset registries, conflict-checked patches with rollback, and automated QC gates.",
  },
  {
    project: "Music Analyzer DSP Engine (PRJ-09)",
    pattern: "Deterministic Multi-Stage Signal Pipeline",
    detail:
      "Combines HPSS, Chroma CENS key detection, 4th-order Butterworth bandpass + pYIN bass tracking, and multi-track DAW MIDI export.",
  },
  {
    project: "AI Agent Workflow (PRJ-03)",
    pattern: "Interpretable Context Methodology (ICM)",
    detail:
      "Uses scoped CONTEXT.md routing files and explicit validation checklists to curb AI context drift and prevent fabricated completion claims.",
  },
] as const;

export default function AiMicrositePage() {
  const featuredWork = AI_FEATURED_SLUGS.map((slug) =>
    getProjectBySlug(slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const softwareProjects = PROJECTS.filter((p) =>
    [
      "pixel-story-engine",
      "personal-sales-crm",
      "music-analyzer",
      "js-senior-mentor-lab",
      "procedural-film-studio",
      "ai-agent-workflow",
      "ai-creative-production",
    ].includes(p.slug)
  );

  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === "email");

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#363B42] bg-cad-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <MetadataLabel className="mb-4 text-[#F28C28]">
              <span className="h-2 w-2 rounded-full bg-[#F28C28]" aria-hidden="true" />
              AI.HIRGANOV.MY.ID // SOFTWARE &amp; AI SYSTEMS
            </MetadataLabel>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#D8DEE5] sm:text-5xl leading-[1.1]">
              Engineering Systems. Building Practical Software &amp; AI Solutions.
            </h1>

            <p className="mt-5 text-lg text-[#AEB5BD] leading-relaxed">
              I build practical software tools, structured AI workflows, and
              modular systems that solve real problems through engineering,
              automation, and iterative implementation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-[#17191C] transition-colors hover:bg-[#ff9d3d]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore Technical Work</span>
              </a>

              <a
                href="https://github.com/sideskewrotate-rgb/tech-sales-crm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#24282D] px-5 py-2.5 text-sm font-medium text-[#D8DEE5] transition-colors hover:border-[#F28C28]/60"
              >
                <GitBranch className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>View Verified Repo</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#828B96]" aria-hidden="true" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#1D2024] px-4 py-2.5 text-sm text-[#AEB5BD] hover:border-[#F28C28]/50 hover:text-[#D8DEE5]"
              >
                <FileText className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>View CV</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Stack */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          code="01 // VERIFIED STACK"
          title="Core Technologies"
          description="Only technologies used in documented implementations—experimental tools are labeled explicitly."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_STACK.map((tier) => (
            <div
              key={tier.group}
              className="rounded-sm border border-[#363B42] bg-[#24282D] p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F28C28] mb-3">
                {tier.group}
              </p>
              <ul className="space-y-2 text-sm text-[#D8DEE5]">
                {tier.items.map((tech) => (
                  <li key={tech} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
                      aria-hidden="true"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Technical Work */}
      <section
        id="work"
        className="scroll-mt-20 border-y border-[#363B42] bg-[#1D2024]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            code="02 // TECHNICAL PORTFOLIO"
            title="Featured Software & AI Systems"
            description="Modular Python packages, Next.js full-stack apps, audio DSP tools, and structured AI workflows."
            action={
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F28C28] hover:text-[#ff9d3d]"
              >
                <span>All 12 projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredWork.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Engineering */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          code="03 // ARCHITECTURE & ENGINEERING"
          title="System Design Patterns"
          description="How complexity is isolated through explicit contracts, clean boundaries, and deterministic verification."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {ARCHITECTURE_PATTERNS.map((item) => (
            <div
              key={item.project}
              className="rounded-sm border border-[#363B42] bg-[#24282D] p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F28C28]">
                {item.project}
              </p>
              <h3 className="mt-1.5 flex items-center gap-2 text-base font-semibold text-[#D8DEE5]">
                <Cpu className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                <span>{item.pattern}</span>
              </h3>
              <p className="mt-2 text-sm text-[#AEB5BD] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testing & Validation Maturity */}
      <section className="border-t border-[#363B42] bg-[#1D2024]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            code="04 // TESTING & VALIDATION"
            title="Verification Maturity Ledger"
            description="Distinguishing implemented and tested systems from local builds, active development, and architectural exploration—no inflated production claims."
          />

          <div className="overflow-x-auto rounded-sm border border-[#363B42] bg-[#24282D]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#363B42] bg-[#17191C] font-mono text-[11px] uppercase tracking-wider text-[#828B96]">
                <tr>
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Maturity Status</th>
                  <th className="px-4 py-3">Verified Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#363B42]">
                {softwareProjects.map((project) => (
                  <tr key={project.slug} className="hover:bg-[#1D2024]/60">
                    <td className="px-4 py-3.5 font-medium text-[#D8DEE5]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#F28C28]"
                      >
                        {project.title}
                      </Link>
                      <p className="font-mono text-[10px] text-[#828B96]">
                        {project.id}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <ProjectStatusBadge status={project.status} compact />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#AEB5BD] max-w-md">
                      {project.statusDetail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Contact / Collaboration Bar */}
          <div className="mt-8 rounded-sm border border-[#363B42] bg-[#24282D] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C28]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#D8DEE5]">
                  Open to Software, AI Workflow &amp; Technical Systems Roles
                </p>
                <p className="mt-0.5 text-xs text-[#AEB5BD]">
                  Looking for consulting delivery? Visit the{" "}
                  <Link href="/" className="text-[#F28C28] hover:underline">
                    Hirganov Consulting Studio
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-4 py-2 text-sm font-semibold text-[#17191C] hover:bg-[#ff9d3d]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {emailChannel?.href && (
                <a
                  href={emailChannel.href}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#363B42] bg-[#17191C] px-4 py-2 font-mono text-xs text-[#D8DEE5] hover:border-[#F28C28]/60"
                >
                  <span>{emailChannel.value}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

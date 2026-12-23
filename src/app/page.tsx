import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Wrench,
} from "lucide-react";
import {
  BUSINESS_PROBLEMS,
  PROCESS_STAGES,
  SITE_CONFIG,
  SOLUTION_CATEGORIES,
} from "@/data/site";
import { getProjectBySlug } from "@/data/projects";
import { MetadataLabel, SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";

const SELECTED_SLUGS = [
  "personal-sales-crm",
  "pixel-story-engine",
  "music-analyzer",
] as const;

const SOLUTION_ICONS = [Layers, Cpu, Wrench] as const;

export default function HomePage() {
  const selectedProjects = SELECTED_SLUGS.map((slug) =>
    getProjectBySlug(slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* Section 1 — Hero */}
      <section className="relative border-b border-[#363B42] bg-cad-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <MetadataLabel className="mb-4 text-[#F28C28]">
                <span className="h-2 w-2 rounded-full bg-[#F28C28]" aria-hidden="true" />
                HIRGANOV // INDEPENDENT CONSULTING &amp; DIGITAL SYSTEMS
              </MetadataLabel>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#D8DEE5] sm:text-5xl lg:text-6xl leading-[1.08]">
                {SITE_CONFIG.studioHeadline}
              </h1>

              <p className="mt-6 max-w-2xl text-lg text-[#AEB5BD] leading-relaxed">
                {SITE_CONFIG.studioSubheadline}
              </p>

              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#828B96]">
                {SITE_CONFIG.studioSecondaryStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#17191C] transition-colors hover:bg-[#ff9d3d]"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#24282D] px-5 py-3 text-sm font-medium text-[#D8DEE5] transition-colors hover:border-[#F28C28]/60"
                >
                  <span>Explore Solutions</span>
                </a>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-[#AEB5BD] transition-colors hover:text-[#F28C28]"
                >
                  <span>View Selected Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Technical Studio Specification Panel */}
            <aside className="lg:col-span-4 rounded-sm border border-[#363B42] bg-[#1D2024]/95 p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F28C28] mb-3">
                STUDIO SCOPE // OVERVIEW
              </p>
              <dl className="space-y-3 text-xs">
                <div className="flex items-start justify-between gap-3 border-b border-[#363B42] pb-2.5">
                  <dt className="font-mono text-[#828B96]">FOCUS</dt>
                  <dd className="text-right text-[#D8DEE5]">
                    Business Systems, AI Workflows, Engineering Utilities
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-[#363B42] pb-2.5">
                  <dt className="font-mono text-[#828B96]">APPROACH</dt>
                  <dd className="text-right text-[#D8DEE5]">
                    Discover → Design → Build → Validate
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-[#363B42] pb-2.5">
                  <dt className="font-mono text-[#828B96]">VERIFICATION</dt>
                  <dd className="text-right text-[#34C759]">
                    Explicit status on every project
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[#828B96]">PROFILES</dt>
                  <dd className="text-right space-x-2">
                    <Link href="/sales" className="text-[#F28C28] hover:underline">
                      Sales
                    </Link>
                    <span className="text-[#363B42]">/</span>
                    <Link href="/ai" className="text-[#F28C28] hover:underline">
                      Software &amp; AI
                    </Link>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2 — Business Problems */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          code="01 // OPERATIONAL CHALLENGES"
          title="Business Problems Worth Fixing"
          description="Most operational drag does not need massive enterprise software—it needs clear workflow structure and focused internal tools."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_PROBLEMS.map((item) => (
            <div
              key={item.code}
              className="rounded-sm border border-[#363B42] bg-[#1D2024] p-5"
            >
              <p className="font-mono text-[11px] text-[#F28C28] mb-2">
                {item.code}
              </p>
              <h3 className="text-base font-semibold text-[#D8DEE5]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#AEB5BD] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3 — Solutions */}
      <section
        id="solutions"
        className="scroll-mt-20 border-y border-[#363B42] bg-[#1D2024]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            code="02 // CAPABILITIES & SOLUTIONS"
            title="Practical Consulting & System Delivery"
            description="Three focused areas where engineering discipline, commercial workflow experience, and software implementation intersect."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {SOLUTION_CATEGORIES.map((sol, idx) => {
              const Icon = SOLUTION_ICONS[idx];
              return (
                <div
                  key={sol.code}
                  className="flex flex-col justify-between rounded-sm border border-[#363B42] bg-[#24282D] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#F28C28]">
                        {sol.code}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#363B42] bg-[#17191C] text-[#F28C28]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#D8DEE5]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#AEB5BD] leading-relaxed">
                      {sol.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#363B42] pt-4 text-sm text-[#D8DEE5]/90">
                      {sol.items.map((entry) => (
                        <li key={entry} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
                            aria-hidden="true"
                          />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 — Selected Projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          code="03 // VERIFIED IMPLEMENTATION"
          title="Selected Case Studies"
          description="Working, tested systems built to solve concrete commercial, creative-production, and signal-processing workflows."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F28C28] hover:text-[#ff9d3d]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {selectedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </div>
      </section>

      {/* Section 5 — How I Work */}
      <section
        id="process"
        className="scroll-mt-20 border-y border-[#363B42] bg-[#1D2024]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            code="04 // CONSULTING PROCESS"
            title="How I Work"
            description="A transparent, four-stage delivery loop that keeps scope grounded in business value and measurable verification."
          />

          <ol className="grid gap-4 md:grid-cols-4">
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="relative rounded-sm border border-[#363B42] bg-[#24282D] p-5"
              >
                <p className="font-mono text-xs font-semibold text-[#F28C28]">
                  STAGE {stage.step}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#D8DEE5]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-[#AEB5BD] leading-relaxed">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 6 — Credibility & Professional Microsites */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-sm border border-[#363B42] bg-[#24282D] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <MetadataLabel className="mb-3 text-[#F28C28]">
              05 // CREDIBILITY &amp; BACKGROUND
            </MetadataLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#D8DEE5]">
              Industrial Engineering Discipline Meets Practical Software Delivery
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#AEB5BD] leading-relaxed">
              Hirganov combines mechanical engineering education (Politeknik ATMI
              Surakarta), European heavy-manufacturing experience (Škoda Group),
              B2B industrial technical sales, and hands-on software &amp; AI
              system development to approach business problems from both
              technical and commercial perspectives.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link
              href="/sales"
              className="group flex items-center justify-between rounded-sm border border-[#363B42] bg-[#1D2024] px-4 py-3.5 transition-colors hover:border-[#F28C28]/60"
            >
              <div>
                <p className="text-sm font-semibold text-[#D8DEE5] group-hover:text-[#F28C28]">
                  Technical Sales Engineer Profile
                </p>
                <p className="font-mono text-[11px] text-[#828B96]">
                  sales.hirganov.my.id · Career, CNC &amp; Industrial Track Record
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/ai"
              className="group flex items-center justify-between rounded-sm border border-[#363B42] bg-[#1D2024] px-4 py-3.5 transition-colors hover:border-[#F28C28]/60"
            >
              <div>
                <p className="text-sm font-semibold text-[#D8DEE5] group-hover:text-[#F28C28]">
                  Software &amp; AI Portfolio
                </p>
                <p className="font-mono text-[11px] text-[#828B96]">
                  ai.hirganov.my.id · Systems, Python/JS &amp; AI Workflows
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs uppercase tracking-wider text-[#AEB5BD] hover:text-[#F28C28]"
            >
              <span>Explore Professional Background</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7 — Contact / Project Inquiry */}
      <section
        id="contact"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8"
      >
        <SectionHeading
          code="06 // START A CONVERSATION"
          title="Have a Problem Worth Solving?"
          description="Let's discuss the workflow, system, or technical challenge you want to improve."
        />

        <ContactForm />
      </section>
    </div>
  );
}

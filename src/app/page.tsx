import Link from "next/link";
import { ArrowRight, Briefcase, FileText, Mail } from "lucide-react";
import { BRAND_PILLARS, SITE_CONFIG } from "@/data/site";
import { getFeaturedProjects } from "@/data/projects";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { CAPABILITY_GROUPS } from "@/data/capabilities";
import { MetadataLabel, SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative border-b border-[#232934] bg-cad-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <MetadataLabel className="mb-4 text-[#e68a2e]">
              <span className="h-2 w-2 rounded-full bg-[#e68a2e]" aria-hidden="true" />
              {SITE_CONFIG.headline}
            </MetadataLabel>

            <h1 className="text-4xl font-semibold tracking-tight text-[#eceff4] sm:text-5xl lg:text-6xl leading-[1.1]">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-5 text-xl sm:text-2xl font-medium text-[#eceff4]/90 tracking-tight">
              {SITE_CONFIG.coreStatement}
            </p>

            <div className="mt-6 space-y-4 text-base text-[#a7b0be] leading-relaxed">
              {SITE_CONFIG.heroParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded bg-[#e68a2e] px-5 py-2.5 text-sm font-semibold text-[#0b0d10] transition-colors hover:bg-[#f39c3d]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded border border-[#343d4d] bg-[#12151b] px-5 py-2.5 text-sm font-medium text-[#eceff4] transition-colors hover:border-[#e68a2e]/60 hover:bg-[#181c24]"
              >
                <FileText className="h-4 w-4 text-[#e68a2e]" aria-hidden="true" />
                <span>View Resume</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded border border-[#232934] bg-transparent px-5 py-2.5 text-sm font-medium text-[#a7b0be] transition-colors hover:border-[#343d4d] hover:text-[#eceff4]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </Link>
            </div>
          </div>

          {/* Positioning Pillars Strip */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-lg border border-[#232934] bg-[#12151b]/95 p-5"
              >
                <p className="font-mono text-xs text-[#e68a2e] mb-2">
                  PILLAR // {pillar.code}
                </p>
                <h2 className="text-sm font-semibold text-[#eceff4]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-xs text-[#a7b0be] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          code="SEC-01 // FEATURED WORK"
          title="Selected Projects & Systems"
          description="Implemented software, audio DSP tools, AI workflows, and technical systems—labeled transparently by verification status."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#e68a2e] hover:text-[#f39c3d]"
            >
              <span>View all projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Experience Snapshot */}
      <section className="border-y border-[#232934] bg-[#0f1217]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            code="SEC-02 // INDUSTRIAL BACKGROUND"
            title="Experience Snapshot"
            description="Career progression across oil & gas PPIC, B2B industrial technical sales, European manufacturing at Škoda Group, and AI-assisted systems."
            action={
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#e68a2e] hover:text-[#f39c3d]"
              >
                <span>Full experience</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-4 md:grid-cols-2">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#232934] bg-[#12151b] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#e68a2e]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] text-[#7b8698]">
                    {item.location}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#eceff4]">
                  {item.role}
                </h3>
                <p className="text-sm text-[#a7b0be] mt-0.5">{item.company}</p>
                <p className="mt-3 text-sm text-[#a7b0be] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Snapshot */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          code="SEC-03 // CORE DOMAINS"
          title="Capabilities Matrix"
          description="Grouped by working discipline and backed by industrial experience or documented project evidence—no arbitrary percentage bars."
          action={
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#e68a2e] hover:text-[#f39c3d]"
            >
              <span>Explore capabilities</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-lg border border-[#232934] bg-[#12151b] p-5"
            >
              <p className="font-mono text-[11px] text-[#e68a2e] mb-1.5">
                {group.code}
              </p>
              <h3 className="text-base font-semibold text-[#eceff4]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#a7b0be]">
                {group.items.slice(0, 4).map((skill) => (
                  <li key={skill} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e68a2e]"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-lg border border-[#343d4d] bg-[#12151b] bg-cad-dots p-8 sm:p-10">
          <div className="max-w-2xl">
            <MetadataLabel className="mb-3 text-[#e68a2e]">
              SEC-04 // COLLABORATION & ROLES
            </MetadataLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#eceff4]">
              Open to Technical Sales, Industrial Technology, and Systems Collaborations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a7b0be] leading-relaxed">
              {SITE_CONFIG.closingPrinciple}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded bg-[#e68a2e] px-5 py-2.5 text-sm font-semibold text-[#0b0d10] hover:bg-[#f39c3d] transition-colors"
              >
                <span>Go to Contact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded border border-[#343d4d] bg-[#0b0d10] px-5 py-2.5 text-sm font-medium text-[#eceff4] hover:border-[#e68a2e]/50 transition-colors"
              >
                <span>Read Background</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

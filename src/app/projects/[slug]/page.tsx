import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import {
  PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { BlueprintPlaceholder } from "@/components/BlueprintPlaceholder";
import { ProjectCard } from "@/components/ProjectCard";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

function CaseStudyList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB5BD] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project, 3);
  const verifiedLinks = project.links.filter((l) => l.verified);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      {/* Case Study Header */}
      <header className="border-b border-[#363B42] pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs text-[#828B96]">{project.id}</span>
          <span className="text-[#363B42]" aria-hidden="true">/</span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#F28C28]">
            {project.domain}
          </span>
          <ProjectStatusBadge status={project.status} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#D8DEE5]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#AEB5BD] leading-relaxed">
          {project.overview}
        </p>

        {/* Status Integrity Callout */}
        <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#363B42] bg-[#1D2024] px-4 py-3.5 text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden="true" />
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#D8DEE5]">
              Status Verification:{" "}
            </span>
            <span className="text-[#AEB5BD]">{project.statusDetail}</span>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-[#363B42] bg-[#24282D] px-2.5 py-1 font-mono text-xs text-[#D8DEE5]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Top Verified Action Links (e.g. Live Demo & Repo) */}
        {verifiedLinks.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {verifiedLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  idx === 0
                    ? "inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-4 py-2 text-sm font-semibold text-[#17191C] hover:bg-[#ff9d3d] transition-colors"
                    : "inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#24282D] px-4 py-2 text-sm text-[#D8DEE5] hover:border-[#F28C28] transition-colors"
                }
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Visual Evidence or Conceptual Frame */}
      <section className="my-8" aria-label="Visual Evidence">
        {project.images.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {project.images.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-sm border border-[#363B42] bg-[#24282D]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
                {img.caption && (
                  <figcaption className="border-t border-[#363B42] px-4 py-2.5 font-mono text-xs text-[#AEB5BD]">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <BlueprintPlaceholder
            projectId={project.id}
            domain={project.domain}
          />
        )}
      </section>

      {/* Case Study Body */}
      <div className="space-y-10 max-w-3xl">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-2">
            01 // Problem &amp; Context
          </h2>
          <p className="text-sm sm:text-base text-[#AEB5BD] leading-relaxed">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-2">
            02 // Objective
          </h2>
          <p className="text-sm sm:text-base text-[#AEB5BD] leading-relaxed">
            {project.objective}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
            03 // Solution Approach &amp; Design Decisions
          </h2>
          <CaseStudyList items={project.approach} />
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
            04 // System Architecture
          </h2>
          <CaseStudyList items={project.architecture} />
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
            05 // Implementation
          </h2>
          <CaseStudyList items={project.implementation} />
        </section>

        <section className="rounded-sm border border-[#363B42] bg-[#1D2024] p-5 sm:p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#34C759] mb-3">
            06 // Validation &amp; Verified Results
          </h2>
          <CaseStudyList items={project.evidence} />
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-sm border border-[#363B42] bg-[#24282D] p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#AEB5BD] mb-3">
              07 // Constraints &amp; Limitations
            </h2>
            <CaseStudyList items={project.limitations} />
          </section>

          <section className="rounded-sm border border-[#363B42] bg-[#24282D] p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
              08 // Lessons &amp; Next Steps
            </h2>
            <CaseStudyList items={project.nextSteps} />
          </section>
        </div>

        {/* Verified External Links */}
        {verifiedLinks.length > 0 && (
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
              09 // Verified Links
            </h2>
            <div className="flex flex-wrap gap-3">
              {verifiedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#24282D] px-4 py-2 text-sm text-[#D8DEE5] hover:border-[#F28C28] transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Case Study CTA */}
      <section className="mt-12 rounded-sm border border-[#363B42] bg-[#1D2024] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#F28C28]">
            Need a Similar System?
          </p>
          <p className="mt-1 text-base font-semibold text-[#D8DEE5]">
            Discuss how this architecture or workflow approach can fit your operation.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-[#17191C] hover:bg-[#ff9d3d] transition-colors"
        >
          <span>Discuss a Similar Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Back Link */}
      <div className="mt-10 pt-8 border-t border-[#363B42]">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F28C28] hover:text-[#ff9d3d]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Related Projects */}
      <section className="mt-12 pt-10 border-t border-[#363B42]">
        <h2 className="text-xl font-semibold text-[#D8DEE5] mb-6">
          Related Projects
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {relatedProjects.map((rel) => (
            <ProjectCard key={rel.slug} project={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}

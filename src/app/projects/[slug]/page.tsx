import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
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
  };
}

function CaseStudyList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm sm:text-base text-[#a7b0be] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e68a2e]"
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
      <header className="border-b border-[#232934] pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs text-[#7b8698]">{project.id}</span>
          <span className="text-[#343d4d]" aria-hidden="true">/</span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#e68a2e]">
            {project.domain}
          </span>
          <ProjectStatusBadge status={project.status} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#eceff4]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#a7b0be] leading-relaxed">
          {project.overview}
        </p>

        {/* Status Integrity Callout */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#232934] bg-[#12151b] px-4 py-3.5 text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#e68a2e]" aria-hidden="true" />
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#eceff4]">
              Status Verification:{" "}
            </span>
            <span className="text-[#a7b0be]">{project.statusDetail}</span>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#232934] bg-[#0b0d10] px-2.5 py-1 font-mono text-xs text-[#eceff4]/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Visual Evidence or Explicit Placeholder */}
      <section className="my-8" aria-label="Visual Evidence">
        {project.images.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {project.images.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-lg border border-[#232934] bg-[#12151b]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
                {img.caption && (
                  <figcaption className="border-t border-[#232934] px-4 py-2.5 font-mono text-xs text-[#7b8698]">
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
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-2">
            01 // Problem & Context
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0be] leading-relaxed">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-2">
            02 // Objective
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0be] leading-relaxed">
            {project.objective}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            03 // Approach
          </h2>
          <CaseStudyList items={project.approach} />
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            04 // Architecture & Design
          </h2>
          <CaseStudyList items={project.architecture} />
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            05 // Implementation
          </h2>
          <CaseStudyList items={project.implementation} />
        </section>

        <section className="rounded-lg border border-[#232934] bg-[#12151b] p-5 sm:p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-3">
            06 // Evidence & Documented Results
          </h2>
          <CaseStudyList items={project.evidence} />
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#a7b0be] mb-3">
              07 // Limitations & Risks
            </h2>
            <CaseStudyList items={project.limitations} />
          </section>

          <section className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
              08 // Next Steps
            </h2>
            <CaseStudyList items={project.nextSteps} />
          </section>
        </div>

        {/* Verified External Links (if any) */}
        {verifiedLinks.length > 0 && (
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
              09 // Verified Links
            </h2>
            <div className="flex flex-wrap gap-3">
              {verifiedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[#343d4d] bg-[#12151b] px-4 py-2 text-sm text-[#eceff4] hover:border-[#e68a2e] transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#e68a2e]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Back Link */}
      <div className="mt-12 pt-8 border-t border-[#232934]">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] hover:text-[#f39c3d]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Related Projects */}
      <section className="mt-14 pt-10 border-t border-[#232934]">
        <h2 className="text-xl font-semibold text-[#eceff4] mb-6">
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

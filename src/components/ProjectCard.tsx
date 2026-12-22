import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col justify-between rounded-lg border border-[#232934] bg-[#12151b] p-5 sm:p-6 transition-colors hover:border-[#343d4d] hover:bg-[#151921]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <span className="font-mono text-xs text-[#7b8698]">{project.id}</span>
          <ProjectStatusBadge status={project.status} compact />
        </div>

        <p className="font-mono text-[11px] uppercase tracking-wider text-[#e68a2e]/90 mb-1.5">
          {project.category}
        </p>

        <h3 className="text-lg font-semibold tracking-tight text-[#eceff4] group-hover:text-[#f39c3d] transition-colors">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-none after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#a7b0be] leading-relaxed">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#232934]/80 flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#232934] bg-[#0b0d10] px-2 py-0.5 font-mono text-[11px] text-[#a7b0be]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded border border-[#232934] bg-[#0b0d10] px-2 py-0.5 font-mono text-[11px] text-[#7b8698]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#232934] bg-[#0b0d10] text-[#a7b0be] transition-colors group-hover:border-[#e68a2e]/50 group-hover:text-[#e68a2e]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

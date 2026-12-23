import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import type { Project } from "@/lib/types";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const previewImage = project.images[0];

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#363B42] bg-[#24282D] transition-colors hover:border-[#F28C28]/60 ${
        featured ? "sm:p-6 p-5" : "p-5"
      }`}
    >
      <div>
        {featured && (
          <div className="mb-4 overflow-hidden rounded-sm border border-[#363B42] bg-[#17191C]">
            {previewImage ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewImage.src}
                  alt={previewImage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-2 right-2 rounded-sm border border-[#363B42] bg-[#17191C]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#34C759]">
                  Verified UI
                </span>
              </div>
            ) : (
              <div className="relative flex aspect-[16/9] flex-col justify-between bg-cad-grid p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F28C28]">
                    {project.id} // SYSTEM SPEC
                  </span>
                  <Layers className="h-4 w-4 text-[#828B96]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  {project.architecture.slice(0, 2).map((line) => (
                    <p
                      key={line}
                      className="truncate rounded-sm border border-[#363B42] bg-[#1D2024]/90 px-2.5 py-1 font-mono text-[11px] text-[#AEB5BD]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[#828B96]">
                  Architecture summary — no unverified mockup
                </span>
              </div>
            )}
          </div>
        )}

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#828B96]">{project.id}</span>
          <ProjectStatusBadge status={project.status} compact />
        </div>

        <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F28C28]">
          {project.category}
        </p>

        <h3
          className={`font-display font-semibold tracking-tight text-[#D8DEE5] transition-colors group-hover:text-[#F28C28] ${
            featured ? "text-xl" : "text-lg"
          }`}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-none after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#AEB5BD] leading-relaxed">
          {project.shortDescription}
        </p>

        {featured && (
          <p className="mt-3 border-l-2 border-[#363B42] pl-3 text-xs text-[#828B96] leading-relaxed line-clamp-2">
            <span className="font-mono uppercase text-[#AEB5BD]">Problem: </span>
            {project.problem}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#363B42] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-[#363B42] bg-[#1D2024] px-2 py-0.5 font-mono text-[11px] text-[#AEB5BD]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-sm border border-[#363B42] bg-[#1D2024] px-2 py-0.5 font-mono text-[11px] text-[#828B96]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#363B42] bg-[#1D2024] text-[#AEB5BD] transition-colors group-hover:border-[#F28C28]/60 group-hover:text-[#F28C28]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

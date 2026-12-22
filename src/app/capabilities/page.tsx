import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITY_GROUPS } from "@/data/capabilities";
import { getProjectBySlug } from "@/data/projects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Mechanical engineering, B2B technical sales, Python & audio DSP, AI system design, and procedural creative capabilities backed by project evidence.",
};

export default function CapabilitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Capabilities" }]}
      />

      <SectionHeading
        as="h1"
        code="CAPABILITIES // EVIDENCE-BACKED"
        title="Technical & Commercial Capabilities"
        description="Organized by working domain and linked directly to documented projects and industrial context—avoiding arbitrary skill percentage bars."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {CAPABILITY_GROUPS.map((group) => {
          const relatedProjects = group.relatedProjectSlugs
            .map((slug) => getProjectBySlug(slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <section
              key={group.id}
              className="flex flex-col justify-between rounded-lg border border-[#232934] bg-[#12151b] p-6"
            >
              <div>
                <p className="font-mono text-xs text-[#e68a2e] mb-1.5">
                  {group.code}
                </p>
                <h2 className="text-xl font-semibold text-[#eceff4]">
                  {group.title}
                </h2>
                <p className="mt-2 text-sm text-[#a7b0be] leading-relaxed">
                  {group.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#232934] pt-4 text-sm text-[#eceff4]/90">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e68a2e]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedProjects.length > 0 && (
                <div className="mt-6 border-t border-[#232934] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7b8698] mb-2.5">
                    Related Project Evidence
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 rounded border border-[#232934] bg-[#0b0d10] px-2.5 py-1 font-mono text-xs text-[#a7b0be] hover:border-[#e68a2e]/50 hover:text-[#eceff4] transition-colors"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#e68a2e]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

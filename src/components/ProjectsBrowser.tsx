"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const STATUS_FILTERS: Array<"All" | ProjectStatus> = [
  "All",
  "Implemented & Tested",
  "Implemented",
  "In Development",
  "Concept",
  "Research",
  "Exploration",
];

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;
      return matchesCategory && matchesStatus;
    });
  }, [projects, selectedCategory, selectedStatus]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 space-y-4 rounded-lg border border-[#232934] bg-[#12151b] p-4 sm:p-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#7b8698] mb-2.5">
            Filter by Domain
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              aria-pressed={selectedCategory === "All"}
              className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedCategory === "All"
                  ? "border border-[#e68a2e] bg-[#e68a2e]/15 text-[#eceff4]"
                  : "border border-[#232934] bg-[#0b0d10] text-[#a7b0be] hover:border-[#343d4d] hover:text-[#eceff4]"
              }`}
            >
              All Domains ({projects.length})
            </button>
            {PROJECT_CATEGORIES.map((category) => {
              const count = projects.filter((p) => p.category === category).length;
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border border-[#e68a2e] bg-[#e68a2e]/15 text-[#eceff4]"
                      : "border border-[#232934] bg-[#0b0d10] text-[#a7b0be] hover:border-[#343d4d] hover:text-[#eceff4]"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#232934] pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#7b8698] mb-2.5">
            Filter by Verification Status
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by status">
            {STATUS_FILTERS.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  aria-pressed={active}
                  className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border border-[#e68a2e] bg-[#e68a2e]/15 text-[#eceff4]"
                      : "border border-[#232934] bg-[#0b0d10] text-[#a7b0be] hover:border-[#343d4d] hover:text-[#eceff4]"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-5 flex items-center justify-between font-mono text-xs text-[#7b8698]">
        <p aria-live="polite">
          Showing <span className="text-[#eceff4]">{filtered.length}</span> of{" "}
          {projects.length} documented projects
        </p>
        {(selectedCategory !== "All" || selectedStatus !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
            }}
            className="text-[#e68a2e] hover:text-[#f39c3d] underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-[#232934] bg-[#12151b] p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#7b8698]">
            No Matching Records
          </p>
          <p className="mt-2 text-sm text-[#a7b0be]">
            No projects match the current combination of domain and status filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
            }}
            className="mt-4 rounded border border-[#e68a2e]/50 bg-[#e68a2e]/10 px-4 py-2 font-mono text-xs text-[#eceff4] hover:bg-[#e68a2e]/20 transition-colors"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}

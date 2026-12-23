"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");

  const isFiltering =
    query.trim() !== "" || selectedCategory !== "All" || selectedStatus !== "All";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;
      const matchesQuery =
        q === "" ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.domain.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [projects, query, selectedCategory, selectedStatus]);

  const featuredProjects = useMemo(
    () => filtered.filter((p) => p.featured),
    [filtered]
  );
  const supportingProjects = useMemo(
    () => filtered.filter((p) => !p.featured),
    [filtered]
  );

  function resetFilters() {
    setQuery("");
    setSelectedCategory("All");
    setSelectedStatus("All");
  }

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mb-8 space-y-4 rounded-sm border border-[#363B42] bg-[#1D2024] p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#828B96]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by title, domain, or technology (e.g. Next.js, Python, CRM, DSP)..."
            aria-label="Search projects"
            className="w-full rounded-sm border border-[#363B42] bg-[#17191C] py-2.5 pl-10 pr-10 text-sm text-[#D8DEE5] placeholder:text-[#828B96] focus:border-[#F28C28] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AEB5BD] hover:text-[#D8DEE5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="border-t border-[#363B42] pt-4">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#828B96]">
            Filter by Domain
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              aria-pressed={selectedCategory === "All"}
              className={`rounded-sm px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedCategory === "All"
                  ? "border border-[#F28C28] bg-[#F28C28]/15 text-[#D8DEE5]"
                  : "border border-[#363B42] bg-[#17191C] text-[#AEB5BD] hover:border-[#F28C28]/50 hover:text-[#D8DEE5]"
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
                  className={`rounded-sm px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border border-[#F28C28] bg-[#F28C28]/15 text-[#D8DEE5]"
                      : "border border-[#363B42] bg-[#17191C] text-[#AEB5BD] hover:border-[#F28C28]/50 hover:text-[#D8DEE5]"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#363B42] pt-4">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#828B96]">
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
                  className={`rounded-sm px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border border-[#F28C28] bg-[#F28C28]/15 text-[#D8DEE5]"
                      : "border border-[#363B42] bg-[#17191C] text-[#AEB5BD] hover:border-[#F28C28]/50 hover:text-[#D8DEE5]"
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
      <div className="mb-5 flex items-center justify-between font-mono text-xs text-[#828B96]">
        <p aria-live="polite">
          Showing <span className="text-[#D8DEE5]">{filtered.length}</span> of{" "}
          {projects.length} documented projects
        </p>
        {isFiltering && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#F28C28] hover:text-[#ff9d3d] underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#363B42] bg-[#1D2024] p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#828B96]">
            No Matching Records
          </p>
          <p className="mt-2 text-sm text-[#AEB5BD]">
            No projects match the current search or filter criteria.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-sm border border-[#F28C28]/60 bg-[#F28C28]/15 px-4 py-2 font-mono text-xs text-[#D8DEE5] hover:bg-[#F28C28]/25 transition-colors"
          >
            Show all projects
          </button>
        </div>
      ) : !isFiltering ? (
        <div className="space-y-12">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[#F28C28]">
              Featured Case Studies ({featuredProjects.length})
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} featured />
              ))}
            </div>
          </div>

          <div className="border-t border-[#363B42] pt-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[#AEB5BD]">
              Supporting Projects, Research & Explorations ({supportingProjects.length})
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {supportingProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={project.featured}
            />
          ))}
        </div>
      )}
    </div>
  );
}

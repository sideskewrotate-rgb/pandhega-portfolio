import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies across software engineering, audio DSP, industrial sales CRM, AI workflows, procedural video, hardware exploration, and business concepts.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <SectionHeading
        as="h1"
        code="ARCHIVE // CASE STUDIES"
        title="Projects & Technical Explorations"
        description="Every project carries an explicit verification status so implemented and tested software is clearly distinguished from concepts, research, and explorations."
      />

      <ProjectsBrowser projects={PROJECTS} />
    </div>
  );
}

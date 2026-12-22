export type ProjectStatus =
  | "Implemented & Tested"
  | "Implemented"
  | "In Development"
  | "Concept"
  | "Research"
  | "Exploration";

export type ProjectCategory =
  | "Software & Audio DSP"
  | "Industrial Sales & CRM"
  | "AI & System Design"
  | "Creative Systems"
  | "Engineering & Hardware"
  | "Business & Product";

export interface ProjectLink {
  label: string;
  href: string;
  verified: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  domain: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusDetail: string;
  featured: boolean;
  role: string;
  overview: string;
  problem: string;
  objective: string;
  approach: string[];
  architecture: string[];
  implementation: string[];
  evidence: string[];
  limitations: string[];
  nextSteps: string[];
  technologies: string[];
  links: ProjectLink[];
  images: ProjectImage[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  context: string;
  focusAreas: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  academicFocus: string[];
}

export interface CertificationItem {
  title: string;
  type: "Formal Certification" | "Technical Familiarity";
  detail: string;
}

export interface CapabilityGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  items: string[];
  relatedProjectSlugs: string[];
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string | null;
  href: string | null;
  verified: boolean;
  note: string;
}

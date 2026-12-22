import type { Metadata } from "next";
import { Download, ExternalLink, FileText, Info } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  CERTIFICATIONS_AND_QUALIFICATIONS,
  EDUCATION_ITEM,
  EXPERIENCE_ITEMS,
  LANGUAGES,
} from "@/data/experience";
import { CAPABILITY_GROUPS } from "@/data/capabilities";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Structured resume overview for Pandhega Gesahirganov — Technical Sales Engineer with mechanical engineering, manufacturing, and software/AI project background.",
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Resume" }]}
      />

      <SectionHeading
        as="h1"
        code="DOCUMENT // CURRICULUM VITAE"
        title="Resume & Career Summary"
        description="Structured summary of documented industrial experience, mechanical engineering education, and supporting technical capabilities."
      />

      {/* PDF Download Panel — Honest State */}
      <section
        aria-label="Resume PDF status"
        className="mb-10 rounded-lg border border-[#343d4d] bg-[#12151b] p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#232934] bg-[#0b0d10] text-[#e68a2e]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#eceff4]">
                ATS-Friendly PDF Resume
              </h2>
              <p className="mt-1 text-sm text-[#a7b0be] max-w-xl">
                {SITE_CONFIG.resume.statusNote}
              </p>
            </div>
          </div>

          {SITE_CONFIG.resume.pdfAvailable && SITE_CONFIG.resume.pdfPath ? (
            <a
              href={SITE_CONFIG.resume.pdfPath}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded bg-[#e68a2e] px-5 py-2.5 text-sm font-semibold text-[#0b0d10] hover:bg-[#f39c3d] transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-2 rounded border border-[#232934] bg-[#0b0d10] px-4 py-2.5 font-mono text-xs text-[#7b8698]">
              <Info className="h-4 w-4 text-[#e68a2e]" aria-hidden="true" />
              <span>PDF Pending Upload</span>
            </div>
          )}
        </div>
      </section>

      {/* Structured Web Resume */}
      <div className="space-y-8 rounded-lg border border-[#232934] bg-[#12151b] p-6 sm:p-8">
        {/* Header */}
        <div className="border-b border-[#232934] pb-6">
          <h2 className="text-2xl font-semibold text-[#eceff4]">
            {SITE_CONFIG.name}
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#e68a2e]">
            {SITE_CONFIG.headline}
          </p>
          <p className="mt-3 text-sm text-[#a7b0be] leading-relaxed max-w-3xl">
            {SITE_CONFIG.positioning}
          </p>
        </div>

        {/* Experience */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-4">
            Professional Experience
          </h3>
          <div className="space-y-5">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="border-l-2 border-[#232934] pl-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <p className="text-base font-semibold text-[#eceff4]">
                    {item.role} — <span className="text-[#a7b0be] font-normal">{item.company}</span>
                  </p>
                  <span className="font-mono text-xs text-[#7b8698]">
                    {item.period}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#7b8698] mt-0.5">
                  {item.location}
                </p>
                <p className="mt-2 text-sm text-[#a7b0be]">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="border-t border-[#232934] pt-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            Education
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <p className="text-base font-semibold text-[#eceff4]">
              {EDUCATION_ITEM.institution}
            </p>
            <span className="font-mono text-xs text-[#7b8698]">
              {EDUCATION_ITEM.period}
            </span>
          </div>
          <p className="text-sm text-[#a7b0be] mt-0.5">
            {EDUCATION_ITEM.degree} — {EDUCATION_ITEM.field}
          </p>
        </section>

        {/* Certifications & Familiarity */}
        <section className="border-t border-[#232934] pt-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            Certifications & Technical Familiarity
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS_AND_QUALIFICATIONS.map((item) => (
              <div
                key={item.title}
                className="rounded border border-[#232934] bg-[#0b0d10] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#7b8698]">
                    {item.type}
                  </p>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[#e68a2e] hover:text-[#f39c3d]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[#eceff4]">
                  {item.title}
                </p>
                {(item.issuer || item.period) && (
                  <p className="mt-0.5 font-mono text-[11px] text-[#7b8698]">
                    {[item.issuer, item.period].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section className="border-t border-[#232934] pt-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            Languages
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.language}
                className="rounded border border-[#232934] bg-[#0b0d10] p-3.5"
              >
                <p className="text-sm font-semibold text-[#eceff4]">
                  {lang.language}
                </p>
                <p className="mt-0.5 text-xs text-[#a7b0be]">
                  {lang.proficiency}
                </p>
                {lang.note && (
                  <p className="mt-1 font-mono text-[10px] text-[#7b8698]">
                    {lang.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical & Commercial Skills */}
        <section className="border-t border-[#232934] pt-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-3">
            Core Skills & Domains
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="text-sm font-semibold text-[#eceff4]">
                  {group.title}
                </p>
                <p className="mt-1 text-xs text-[#a7b0be] leading-relaxed">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

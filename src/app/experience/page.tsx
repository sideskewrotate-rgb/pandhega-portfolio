import type { Metadata } from "next";
import {
  Award,
  Briefcase,
  ExternalLink,
  Globe,
  GraduationCap,
  MapPin,
  Quote,
  Wrench,
} from "lucide-react";
import {
  CERTIFICATIONS_AND_QUALIFICATIONS,
  EDUCATION_ITEM,
  EXPERIENCE_ITEMS,
  LANGUAGES,
  RECOMMENDATIONS,
} from "@/data/experience";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Industrial career history across Technical Sales Engineering, PPIC in oil & gas manufacturing, and European mechanical assembly and machine fitting.",
};

export default function ExperiencePage() {
  const formalCerts = CERTIFICATIONS_AND_QUALIFICATIONS.filter(
    (c) => c.type === "Formal Certification"
  );
  const technicalFamiliarity = CERTIFICATIONS_AND_QUALIFICATIONS.filter(
    (c) => c.type === "Technical Familiarity"
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Experience" }]}
      />

      <SectionHeading
        as="h1"
        code="CAREER // TRACK RECORD"
        title="Industrial & Engineering Experience"
        description="Documented work experience spanning industrial technical sales, production planning in oil & gas manufacturing, and hands-on mechanical assembly in Europe."
      />

      {/* Experience Timeline */}
      <div className="space-y-6">
        {EXPERIENCE_ITEMS.map((item, idx) => (
          <article
            key={item.id}
            className="rounded-lg border border-[#232934] bg-[#12151b] p-6 sm:p-7"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#232934] pb-4">
              <div>
                <p className="font-mono text-xs text-[#e68a2e] mb-1">
                  ROLE 0{idx + 1} // {item.period}
                </p>
                <h2 className="text-xl font-semibold text-[#eceff4]">
                  {item.role}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#a7b0be]">
                  {item.company}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 self-start rounded border border-[#232934] bg-[#0b0d10] px-3 py-1.5 font-mono text-xs text-[#a7b0be]">
                <MapPin className="h-3.5 w-3.5 text-[#e68a2e]" aria-hidden="true" />
                <span>{item.location}</span>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#a7b0be] leading-relaxed">
              <p className="text-[#eceff4]/90">{item.summary}</p>
              <p>{item.context}</p>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#7b8698] mb-2.5 flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#e68a2e]" aria-hidden="true" />
                <span>Core Scope & Responsibilities</span>
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[#a7b0be]">
                {item.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e68a2e]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Education */}
      <section className="mt-14">
        <SectionHeading
          code="EDUCATION // TECHNICAL FOUNDATION"
          title="Academic Background"
        />
        <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#343d4d] bg-[#0b0d10] text-[#e68a2e]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-[#e68a2e] mb-1">
                {EDUCATION_ITEM.period}
              </p>
              <h3 className="text-lg font-semibold text-[#eceff4]">
                {EDUCATION_ITEM.institution}
              </h3>
              <p className="mt-0.5 text-sm text-[#a7b0be]">
                {EDUCATION_ITEM.degree} — {EDUCATION_ITEM.field}
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-[#a7b0be]">
                {EDUCATION_ITEM.academicFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e68a2e]"
                      aria-hidden="true"
                    />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications vs Technical Familiarity (Explicitly separated per ICM rules) */}
      <section className="mt-14">
        <SectionHeading
          code="QUALIFICATIONS // VERIFIED DISTINCTION"
          title="Certifications & Standards Familiarity"
          description="Formal certifications are listed separately from practical standards and controller familiarity."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-4">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Formal Certifications</span>
            </p>
            <ul className="space-y-4">
              {formalCerts.map((cert) => (
                <li key={cert.title} className="border-l-2 border-[#e68a2e]/50 pl-3.5">
                  <p className="text-sm font-semibold text-[#eceff4]">
                    {cert.title}
                  </p>
                  {(cert.issuer || cert.period) && (
                    <p className="mt-0.5 font-mono text-[11px] text-[#7b8698]">
                      {[cert.issuer, cert.period].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[#a7b0be] leading-relaxed">
                    {cert.detail}
                  </p>
                  {(cert.credentialId || cert.credentialUrl) && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[11px]">
                      {cert.credentialId && (
                        <span className="text-[#7b8698]">
                          ID: {cert.credentialId}
                        </span>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#e68a2e] hover:text-[#f39c3d] transition-colors"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#a7b0be] mb-4">
              <Wrench className="h-4 w-4 text-[#e68a2e]" aria-hidden="true" />
              <span>Technical & Standards Familiarity</span>
            </p>
            <ul className="space-y-4">
              {technicalFamiliarity.map((item) => (
                <li key={item.title} className="border-l-2 border-[#343d4d] pl-3.5">
                  <p className="text-sm font-semibold text-[#eceff4]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#a7b0be] leading-relaxed">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Languages & Recommendations */}
      <section className="mt-14 grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-4">
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Languages</span>
          </p>
          <ul className="space-y-3.5">
            {LANGUAGES.map((lang) => (
              <li
                key={lang.language}
                className="border-l-2 border-[#343d4d] pl-3.5"
              >
                <p className="text-sm font-semibold text-[#eceff4]">
                  {lang.language}
                </p>
                <p className="mt-0.5 text-xs text-[#a7b0be]">
                  {lang.proficiency}
                </p>
                {lang.note && (
                  <p className="mt-0.5 font-mono text-[11px] text-[#7b8698]">
                    {lang.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-4">
            <Quote className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn Recommendation</span>
          </p>
          <div className="space-y-4">
            {RECOMMENDATIONS.map((rec) => (
              <blockquote
                key={rec.author}
                className="border-l-2 border-[#e68a2e]/50 pl-3.5"
              >
                <p className="text-sm italic text-[#eceff4]/90 leading-relaxed">
                  &ldquo;{rec.quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[11px] text-[#7b8698]">
                  — {rec.author} · {rec.date} ({rec.source})
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

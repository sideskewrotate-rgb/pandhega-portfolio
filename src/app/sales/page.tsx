import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Quote,
} from "lucide-react";
import { CONTACT_CHANNELS, SITE_CONFIG } from "@/data/site";
import {
  CERTIFICATIONS_AND_QUALIFICATIONS,
  EDUCATION_ITEM,
  EXPERIENCE_ITEMS,
  LANGUAGES,
  RECOMMENDATIONS,
} from "@/data/experience";
import { MetadataLabel, SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Technical Sales Engineer — Pandhega Gesahirganov",
  description:
    "Technical Sales Engineer profile of Pandhega Gesahirganov: mechanical engineering foundation, European manufacturing experience, and B2B industrial machinery sales.",
  alternates: { canonical: "/sales" },
};

const COMMERCIAL_ACHIEVEMENTS = [
  {
    metric: "€206,000+",
    scope: "Single Deal Led · PT. Jaya Metal Teknika",
    detail:
      "Secured a custom 3-axis Taiwanese CNC machine deal by pitching Total Cost of Ownership (TCO) and principal technical support.",
  },
  {
    metric: "95% / +30%",
    scope: "Account & Pipeline Impact · PT. Jaya Metal Teknika",
    detail:
      "Achieved 95% customer satisfaction and 30% B2B lead pipeline expansion across automotive and oil & gas industrial accounts.",
  },
  {
    metric: "+25% / -20%",
    scope: "Operations & PPIC · PT. Revolutek Dananjaya Mandiri",
    detail:
      "Boosted operational efficiency by 25% via SAP ERP (MM/PP), cut overtime by 20%, reduced stock discrepancies by 15%, and raised OTIF by 10%.",
  },
  {
    metric: "0 Incidents",
    scope: "European Industrial Shop Floor · Škoda Group",
    detail:
      "Executed heavy machinery mechanical assembly, precision fitments, and root-cause diagnostics across Finland & Czechia with zero safety incidents.",
  },
] as const;

const SALES_COMPETENCIES = [
  "Technical Sales (B2B Industrial)",
  "Industrial Machinery & CNC Tools",
  "Total Cost of Ownership (TCO) Pitching",
  "Technical Quotation & Proposal Prep",
  "B2B Business Development & Pipeline",
  "Customer Relationship Management (CRM)",
  "Negotiation & Account Expansion",
  "CNC Commissioning & After-Sales Support",
  "Manufacturing Operations & PPIC (SAP MM/PP)",
  "Mechanical Engineering & SolidWorks (CSWA)",
] as const;

export default function SalesMicrositePage() {
  const formalCerts = CERTIFICATIONS_AND_QUALIFICATIONS.filter(
    (c) => c.type === "Formal Certification"
  );
  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === "email");
  const linkedinChannel = CONTACT_CHANNELS.find((c) => c.id === "linkedin");

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#363B42] bg-cad-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <MetadataLabel className="mb-4 text-[#F28C28]">
              <span className="h-2 w-2 rounded-full bg-[#F28C28]" aria-hidden="true" />
              SALES.HIRGANOV.MY.ID // TECHNICAL SALES ENGINEER
            </MetadataLabel>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#D8DEE5] sm:text-5xl leading-[1.1]">
              Technical Expertise. Commercial Execution. Industrial Solutions.
            </h1>

            <p className="mt-5 text-lg text-[#AEB5BD] leading-relaxed">
              Technical Sales Engineer with a mechanical engineering background,
              manufacturing experience, and expertise in industrial machinery,
              technical customer engagement, and B2B commercial processes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-[#17191C] transition-colors hover:bg-[#ff9d3d]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View CV / Resume</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#24282D] px-5 py-2.5 text-sm font-medium text-[#D8DEE5] transition-colors hover:border-[#F28C28]/60"
              >
                <Mail className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>Contact Candidate</span>
              </Link>

              <a
                href="#timeline"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-[#AEB5BD] hover:text-[#F28C28]"
              >
                <span>Explore Experience</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial & Operational Achievements */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          code="01 // VERIFIED TRACK RECORD"
          title="Commercial & Operational Achievements"
          description="Verified figures synced from career history, explicitly attributed by deal scope and operational role."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMERCIAL_ACHIEVEMENTS.map((item) => (
            <div
              key={item.scope}
              className="rounded-sm border border-[#363B42] bg-[#24282D] p-5"
            >
              <p className="font-mono text-2xl font-semibold text-[#F28C28]">
                {item.metric}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#D8DEE5]">
                {item.scope}
              </p>
              <p className="mt-3 text-xs text-[#AEB5BD] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Competencies */}
      <section className="border-y border-[#363B42] bg-[#1D2024]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            code="02 // COMMERCIAL & INDUSTRIAL CAPABILITIES"
            title="Core Competencies"
            description="Combining shop-floor mechanical credibility with structured B2B commercial execution."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SALES_COMPETENCIES.map((skill) => (
              <div
                key={skill}
                className="rounded-sm border border-[#363B42] bg-[#24282D] px-4 py-3 text-sm font-medium text-[#D8DEE5]"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section
        id="timeline"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <SectionHeading
          code="03 // CAREER TIMELINE"
          title="Industrial & Commercial Experience"
          description="Chronological record across B2B CNC machinery sales, European heavy manufacturing, oil & gas PPIC, and digital tooling."
        />

        <div className="space-y-5">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-sm border border-[#363B42] bg-[#24282D] p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#363B42] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#F28C28]">
                    ROLE 0{idx + 1} // {item.period}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#D8DEE5]">
                    {item.role}
                  </h3>
                  <p className="text-sm text-[#AEB5BD]">{item.company}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start rounded-sm border border-[#363B42] bg-[#17191C] px-3 py-1 font-mono text-xs text-[#AEB5BD]">
                  <MapPin className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                  <span>{item.location}</span>
                </span>
              </div>

              <p className="mt-4 text-sm text-[#D8DEE5]/90 leading-relaxed">
                {item.summary}
              </p>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-[#AEB5BD]">
                {item.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <Briefcase
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F28C28]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-8 rounded-sm border border-[#363B42] bg-[#1D2024] p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#363B42] bg-[#24282D] text-[#F28C28]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-[#F28C28]">
                EDUCATION // {EDUCATION_ITEM.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#D8DEE5]">
                {EDUCATION_ITEM.institution}
              </h3>
              <p className="text-sm text-[#AEB5BD]">
                {EDUCATION_ITEM.degree} — {EDUCATION_ITEM.field}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-xs text-[#AEB5BD]">
                {EDUCATION_ITEM.academicFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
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

      {/* Certifications, Languages & Recommendation */}
      <section className="border-t border-[#363B42] bg-[#1D2024]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-sm border border-[#363B42] bg-[#24282D] p-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-4">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Verified Certifications</span>
              </p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {formalCerts.map((cert) => (
                  <li
                    key={cert.title}
                    className="border-l-2 border-[#F28C28]/50 pl-3"
                  >
                    <p className="text-sm font-semibold text-[#D8DEE5]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#828B96]">
                      {[cert.issuer, cert.period].filter(Boolean).join(" · ")}
                    </p>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#F28C28] hover:underline"
                      >
                        <span>Verify credential</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="rounded-sm border border-[#363B42] bg-[#24282D] p-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Languages</span>
                </p>
                <ul className="space-y-2.5 text-sm">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.language}>
                      <span className="font-medium text-[#D8DEE5]">
                        {lang.language}
                      </span>{" "}
                      <span className="text-xs text-[#AEB5BD]">
                        — {lang.proficiency}
                      </span>
                      {lang.note && (
                        <p className="font-mono text-[10px] text-[#828B96]">
                          {lang.note}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#363B42] bg-[#24282D] p-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-3">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                  <span>Recommendation</span>
                </p>
                {RECOMMENDATIONS.map((rec) => (
                  <blockquote key={rec.author} className="border-l-2 border-[#F28C28]/50 pl-3">
                    <p className="text-xs italic text-[#D8DEE5]/90 leading-relaxed">
                      &ldquo;{rec.quote}&rdquo;
                    </p>
                    <footer className="mt-2 font-mono text-[10px] text-[#828B96]">
                      — {rec.author} · {rec.date}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* CV & Direct Contact Bar */}
          <div className="mt-8 rounded-sm border border-[#363B42] bg-[#24282D] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#F28C28]">
                CV &amp; Recruiter Contact
              </p>
              <p className="mt-1 text-sm text-[#AEB5BD]">
                {SITE_CONFIG.resume.statusNote}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {emailChannel?.href && (
                <a
                  href={emailChannel.href}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-4 py-2 text-sm font-semibold text-[#17191C] hover:bg-[#ff9d3d]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{emailChannel.value}</span>
                </a>
              )}
              {linkedinChannel?.href && (
                <a
                  href={linkedinChannel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#363B42] bg-[#17191C] px-4 py-2 text-sm text-[#D8DEE5] hover:border-[#F28C28]/60"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

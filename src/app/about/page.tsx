import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { BRAND_PILLARS, SITE_CONFIG } from "@/data/site";
import { EDUCATION_ITEM } from "@/data/experience";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, mechanical engineering foundation, technical sales perspective, and systems-thinking approach of Pandhega Gesahirganov.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <SectionHeading
        as="h1"
        code="PROFILE // OVERVIEW"
        title="About Pandhega Gesahirganov"
        description={SITE_CONFIG.positioning}
      />

      {/* Main Narrative */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-5 text-base text-[#a7b0be] leading-relaxed">
          <p className="text-[#eceff4] text-lg leading-relaxed">
            My professional background combines mechanical engineering,
            manufacturing operations, and technical sales.
          </p>
          <p>
            I started with a technical foundation in industrial mechanical
            technology, developing practical knowledge of machining, CNC
            operations, mechanical assembly, and manufacturing processes.
          </p>
          <p>
            My experience later expanded into production planning and inventory
            control (PPIC), international industrial work in Europe, and B2B
            technical sales for industrial machinery, machine tools, and spare
            parts.
          </p>
          <p>
            Working across shop floors, production planning, and customer-facing
            commercial environments shaped how I approach problems: understand
            the technical requirements, identify operational constraints,
            evaluate commercial implications, and structure a solution that
            works in practice.
          </p>
          <p>
            Outside my professional responsibilities, I build and document
            independent projects spanning Python audio DSP tools, local web
            learning apps with Gemini API integration, sales workflow tooling,
            AI-assisted agent systems, and procedural video production.
          </p>
          <p>
            My long-term direction is to combine technical credibility, business
            strategy, and structured system development into practical solutions
            that create measurable value.
          </p>
        </div>

        {/* Sidebar Spec Card */}
        <aside className="space-y-4">
          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-4">
              Profile Specification
            </p>
            <dl className="space-y-3 text-sm">
              <div className="border-b border-[#232934] pb-3">
                <dt className="font-mono text-[11px] uppercase text-[#7b8698]">
                  Primary Role
                </dt>
                <dd className="mt-1 text-[#eceff4] font-medium">
                  Technical Sales Engineer
                </dd>
              </div>
              <div className="border-b border-[#232934] pb-3">
                <dt className="font-mono text-[11px] uppercase text-[#7b8698]">
                  Engineering Base
                </dt>
                <dd className="mt-1 text-[#eceff4]">
                  Industrial Mechanical Technology & CNC Manufacturing
                </dd>
              </div>
              <div className="border-b border-[#232934] pb-3">
                <dt className="font-mono text-[11px] uppercase text-[#7b8698]">
                  Independent Focus
                </dt>
                <dd className="mt-1 text-[#eceff4]">
                  Software, Audio DSP, AI Workflows & Procedural Media
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#7b8698]">
                  Geographic Context
                </dt>
                <dd className="mt-1 text-[#eceff4]">
                  Indonesia & European Industrial Experience (Finland, Czech Republic)
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-2">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>
            <p className="text-sm font-semibold text-[#eceff4]">
              {EDUCATION_ITEM.institution}
            </p>
            <p className="mt-1 text-xs text-[#a7b0be]">
              {EDUCATION_ITEM.degree} — {EDUCATION_ITEM.field}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#7b8698]">
              {EDUCATION_ITEM.period}
            </p>
          </div>
        </aside>
      </div>

      {/* Approach / Principles */}
      <section className="mt-14 pt-12 border-t border-[#232934]">
        <SectionHeading
          code="METHOD // WORKING PRINCIPLES"
          title="How I Approach Technical & Commercial Work"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="rounded-lg border border-[#232934] bg-[#12151b] p-5"
            >
              <p className="font-mono text-xs text-[#e68a2e] mb-2">
                PRINCIPLE // {pillar.code}
              </p>
              <h3 className="text-base font-semibold text-[#eceff4]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-[#a7b0be] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Navigation */}
      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 rounded bg-[#e68a2e] px-5 py-2.5 text-sm font-semibold text-[#0b0d10] hover:bg-[#f39c3d] transition-colors"
        >
          <span>View Experience Timeline</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded border border-[#343d4d] bg-[#12151b] px-5 py-2.5 text-sm font-medium text-[#eceff4] hover:border-[#e68a2e]/50 transition-colors"
        >
          <span>Browse Project Case Studies</span>
        </Link>
      </div>
    </div>
  );
}

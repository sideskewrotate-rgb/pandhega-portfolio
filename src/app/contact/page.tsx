import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Info, Mail, ShieldCheck } from "lucide-react";
import { CONTACT_CHANNELS, SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Pandhega Gesahirganov regarding industrial technology, technical sales, engineering, software development, and AI systems.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <SectionHeading
        as="h1"
        code="CHANNELS // CONNECT"
        title="Let's Connect"
        description="I am interested in opportunities and collaborations involving industrial technology, technical sales, engineering, software development, and AI-driven systems."
      />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column: Collaboration Scope */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-6">
            <p className="text-base text-[#eceff4] leading-relaxed">
              Whether it is a technical challenge, an industrial business
              opportunity, or a structured system worth building, I am open to
              meaningful discussions.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 text-sm text-[#a7b0be]">
              <div className="rounded border border-[#232934] bg-[#0b0d10] p-4">
                <p className="font-mono text-[11px] uppercase text-[#e68a2e] mb-1">
                  Industrial & Commercial
                </p>
                <p>
                  Technical Sales Engineering, Sales Engineering, Industrial
                  Machinery & Business Development roles.
                </p>
              </div>
              <div className="rounded border border-[#232934] bg-[#0b0d10] p-4">
                <p className="font-mono text-[11px] uppercase text-[#e68a2e] mb-1">
                  Systems & Software
                </p>
                <p>
                  Practical Python/JS tools, workflow automation, AI-assisted
                  systems, and technical collaborations.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Channels */}
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#7b8698]">
              Direct Contact Channels
            </h2>
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-[#232934] bg-[#12151b] p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#232934] bg-[#0b0d10] text-[#e68a2e]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#eceff4]">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#a7b0be]">
                      {channel.verified && channel.value
                        ? channel.value
                        : channel.note}
                    </p>
                  </div>
                </div>

                {channel.verified && channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      channel.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#e68a2e]/50 bg-[#e68a2e]/10 px-4 py-2 font-mono text-xs text-[#eceff4] hover:bg-[#e68a2e]/20 transition-colors"
                  >
                    <span>Open Channel</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#e68a2e]" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#232934] bg-[#0b0d10] px-3 py-1.5 font-mono text-[11px] text-[#7b8698]">
                    <Info className="h-3.5 w-3.5 text-[#e68a2e]" aria-hidden="true" />
                    <span>Pending Verification</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Integrity Note */}
        <aside className="space-y-4">
          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e68a2e] mb-2.5">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Verified Links Policy</span>
            </div>
            <p className="text-xs text-[#a7b0be] leading-relaxed">
              This portfolio publishes only verified contact URLs and email
              addresses. Placeholder links are intentionally disabled until the
              owner confirms the final public endpoints.
            </p>
          </div>

          <div className="rounded-lg border border-[#232934] bg-[#12151b] p-5">
            <p className="text-sm font-semibold text-[#eceff4]">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#7b8698]">
              {SITE_CONFIG.headline}
            </p>
            <Link
              href="/projects"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#e68a2e] hover:text-[#f39c3d]"
            >
              <span>Review Project Case Studies</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

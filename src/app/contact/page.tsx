import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Info, Mail, ShieldCheck } from "lucide-react";
import { CONTACT_CHANNELS, SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss a consulting project, workflow system, or technical collaboration with Hirganov (Pandhega Gesahirganov).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <SectionHeading
        as="h1"
        code="CHANNELS // INQUIRY"
        title="Have a Problem Worth Solving?"
        description="Use the project inquiry form below or reach out directly via verified channels regarding consulting projects, industrial technical sales roles, or software & AI collaborations."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ContactForm />
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#828B96]">
              Direct Channels
            </h2>
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="rounded-sm border border-[#363B42] bg-[#24282D] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#363B42] bg-[#17191C] text-[#F28C28]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#D8DEE5]">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#AEB5BD] break-all">
                        {channel.verified && channel.value
                          ? channel.value
                          : channel.note}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  {channel.verified && channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        channel.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F28C28] hover:text-[#ff9d3d]"
                    >
                      <span>Open Channel</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#828B96]">
                      <Info className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                      <span>Pending Verification</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-sm border border-[#363B42] bg-[#1D2024] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F28C28] mb-2">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Honest Delivery Policy</span>
            </div>
            <p className="text-xs text-[#AEB5BD] leading-relaxed">
              No fake form backend is simulated. Submitting the form validates
              your brief and prepares a direct email to{" "}
              <span className="font-mono text-[#D8DEE5]">
                contactme@hirganov.my.id
              </span>
              .
            </p>
          </div>

          <div className="rounded-sm border border-[#363B42] bg-[#1D2024] p-5">
            <p className="text-sm font-semibold text-[#D8DEE5]">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#828B96]">
              {SITE_CONFIG.headline}
            </p>
            <div className="mt-4 flex flex-col gap-2 font-mono text-xs">
              <Link
                href="/sales"
                className="inline-flex items-center gap-1.5 text-[#F28C28] hover:text-[#ff9d3d]"
              >
                <span>Technical Sales Profile</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ai"
                className="inline-flex items-center gap-1.5 text-[#F28C28] hover:text-[#ff9d3d]"
              >
                <span>Software &amp; AI Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

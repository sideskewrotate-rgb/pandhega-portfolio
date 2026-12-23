import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MAIN_NAV_ITEMS, PROFILE_LINKS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#363B42] bg-[#1D2024]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#363B42] bg-[#24282D] font-mono text-[11px] font-semibold text-[#F28C28]">
                {SITE_CONFIG.monogram}
              </span>
              <span className="font-display text-sm font-semibold text-[#D8DEE5]">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-[#AEB5BD] leading-relaxed">
              {SITE_CONFIG.positioning}
            </p>
            <p className="mt-4 font-mono text-[11px] text-[#828B96]">
              Evidence-based studio // Verified implementations are distinguished from research, concepts, and explorations.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#828B96] mb-3">
              Studio
            </p>
            <ul className="space-y-2 text-sm">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#AEB5BD] hover:text-[#D8DEE5] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#828B96] mb-3">
              Professional Profiles
            </p>
            <ul className="space-y-2.5 text-sm">
              {PROFILE_LINKS.map((profile) => (
                <li key={profile.href}>
                  <Link
                    href={profile.href}
                    className="group inline-flex items-center gap-1 text-[#AEB5BD] hover:text-[#D8DEE5] transition-colors"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#F28C28] opacity-80 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                  <p className="font-mono text-[10px] text-[#828B96]">
                    {profile.subdomain}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#363B42] pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-[#828B96]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.name}). All rights reserved.
          </p>
          <p>hirganov.my.id // sales.hirganov.my.id // ai.hirganov.my.id</p>
        </div>
      </div>
    </footer>
  );
}

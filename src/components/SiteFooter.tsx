import Link from "next/link";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#232934] bg-[#0b0d10]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-[#343d4d] bg-[#12151b] font-mono text-[11px] font-semibold text-[#e68a2e]">
                {SITE_CONFIG.monogram}
              </span>
              <span className="text-sm font-semibold text-[#eceff4]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-3 max-w-xl text-sm text-[#a7b0be] leading-relaxed">
              {SITE_CONFIG.positioning}
            </p>
            <p className="mt-4 font-mono text-[11px] text-[#7b8698]">
              Evidence-based portfolio // Implemented work is distinguished from research, concepts, and explorations.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#7b8698] mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#a7b0be] hover:text-[#eceff4] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#232934] pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-[#7b8698]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>ICM-Structured Portfolio Architecture</p>
        </div>
      </div>
    </footer>
  );
}

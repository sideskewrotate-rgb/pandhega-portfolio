"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#232934] bg-[#0b0d10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#e68a2e]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#343d4d] bg-[#12151b] font-mono text-xs font-semibold text-[#e68a2e] transition-colors group-hover:border-[#e68a2e]/60">
            {SITE_CONFIG.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#eceff4]">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7b8698]">
              {SITE_CONFIG.roleTitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[#181c24] text-[#eceff4] font-medium border border-[#343d4d]"
                    : "text-[#a7b0be] hover:text-[#eceff4] hover:bg-[#12151b] border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#232934] bg-[#12151b] text-[#eceff4] hover:border-[#343d4d] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#232934] bg-[#0b0d10] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded px-3.5 py-2.5 text-sm transition-colors ${
                      active
                        ? "border border-[#e68a2e]/40 bg-[#181c24] text-[#eceff4] font-medium"
                        : "border border-transparent text-[#a7b0be] hover:bg-[#12151b] hover:text-[#eceff4]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#e68a2e]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

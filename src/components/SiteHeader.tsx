"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV_ITEMS, PROFILE_LINKS, SITE_CONFIG } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profilesOpen, setProfilesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isSales = pathname === "/sales" || pathname.startsWith("/sales/");
  const isAi = pathname === "/ai" || pathname.startsWith("/ai/");
  const isMicrosite = isSales || isAi;

  useEffect(() => {
    setMobileOpen(false);
    setProfilesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setProfilesOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProfilesOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  function isActive(href: string) {
    if (href.startsWith("/#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const brandSublabel = isSales
    ? "TECHNICAL SALES PROFILE"
    : isAi
      ? "SOFTWARE & AI PORTFOLIO"
      : SITE_CONFIG.brandTagline.toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-[#363B42] bg-[#17191C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={isSales ? "/sales" : isAi ? "/ai" : "/"}
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#F28C28]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#363B42] bg-[#24282D] font-mono text-xs font-semibold text-[#F28C28] transition-colors group-hover:border-[#F28C28]/70">
            {SITE_CONFIG.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-[#D8DEE5]">
              {isMicrosite ? SITE_CONFIG.name : SITE_CONFIG.brandName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#AEB5BD]">
              {brandSublabel}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {isMicrosite ? (
            <>
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-sm border border-transparent px-3 py-2 text-sm text-[#AEB5BD] transition-colors hover:bg-[#1D2024] hover:text-[#D8DEE5]"
              >
                <span>Consulting Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
              </Link>
              <Link
                href={isSales ? "/ai" : "/sales"}
                className="rounded-sm border border-transparent px-3 py-2 text-sm text-[#AEB5BD] transition-colors hover:bg-[#1D2024] hover:text-[#D8DEE5]"
              >
                {isSales ? "Software & AI" : "Technical Sales"}
              </Link>
              <Link
                href="/projects"
                className="rounded-sm border border-transparent px-3 py-2 text-sm text-[#AEB5BD] transition-colors hover:bg-[#1D2024] hover:text-[#D8DEE5]"
              >
                Projects
              </Link>
              <Link
                href="/resume"
                className="rounded-sm border border-transparent px-3 py-2 text-sm text-[#AEB5BD] transition-colors hover:bg-[#1D2024] hover:text-[#D8DEE5]"
              >
                Resume
              </Link>
              <Link
                href="/contact"
                className="ml-1 rounded-sm bg-[#F28C28] px-3.5 py-2 text-sm font-semibold text-[#17191C] transition-colors hover:bg-[#ff9d3d]"
              >
                Contact
              </Link>
            </>
          ) : (
            <>
              {MAIN_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-sm px-3 py-2 text-sm transition-colors ${
                      active
                        ? "border border-[#363B42] bg-[#24282D] font-medium text-[#D8DEE5]"
                        : "border border-transparent text-[#AEB5BD] hover:bg-[#1D2024] hover:text-[#D8DEE5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Professional Profiles Dropdown */}
              <div ref={dropdownRef} className="relative ml-2 pl-2 border-l border-[#363B42]">
                <button
                  type="button"
                  onClick={() => setProfilesOpen((prev) => !prev)}
                  aria-expanded={profilesOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#363B42] bg-[#1D2024] px-3 py-1.5 font-mono text-xs text-[#D8DEE5] transition-colors hover:border-[#F28C28]/60"
                >
                  <span>Profiles</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#F28C28] transition-transform ${
                      profilesOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {profilesOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-72 rounded-sm border border-[#363B42] bg-[#1D2024] p-1.5 shadow-xl"
                  >
                    <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#828B96]">
                      Professional Microsites
                    </p>
                    {PROFILE_LINKS.map((profile) => (
                      <Link
                        key={profile.href}
                        href={profile.href}
                        role="menuitem"
                        onClick={() => setProfilesOpen(false)}
                        className="block rounded-sm px-2.5 py-2 transition-colors hover:bg-[#24282D]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[#D8DEE5]">
                            {profile.label}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-[#F28C28]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 text-xs text-[#AEB5BD]">
                          {profile.description}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#828B96]">
                          {profile.subdomain}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#363B42] bg-[#1D2024] text-[#D8DEE5] hover:border-[#F28C28]/60 md:hidden"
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
          className="border-t border-[#363B42] bg-[#17191C] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm transition-colors ${
                      active
                        ? "border border-[#F28C28]/50 bg-[#24282D] font-medium text-[#D8DEE5]"
                        : "border border-transparent text-[#AEB5BD] hover:bg-[#1D2024] hover:text-[#D8DEE5]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#F28C28]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-[#363B42] pt-4">
            <p className="mb-2 px-3.5 font-mono text-[10px] uppercase tracking-wider text-[#828B96]">
              Professional Profiles
            </p>
            <ul className="flex flex-col gap-1">
              {PROFILE_LINKS.map((profile) => {
                const active = isActive(profile.href);
                return (
                  <li key={profile.href}>
                    <Link
                      href={profile.href}
                      className={`flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm transition-colors ${
                        active
                          ? "border border-[#F28C28]/50 bg-[#24282D] font-medium text-[#D8DEE5]"
                          : "border border-transparent text-[#AEB5BD] hover:bg-[#1D2024] hover:text-[#D8DEE5]"
                      }`}
                    >
                      <span>{profile.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}

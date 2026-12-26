"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_ITEMS, SOLUTION_NAV_CHILDREN } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mobileOpen && !desktopDropdownOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDesktopDropdownOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen, desktopDropdownOpen]);

  const ctaHref = pathname === "/" ? "#project-enquiry" : "/contact";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/97 backdrop-blur-sm border-b border-border-grey">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        <div className="flex h-20 sm:h-[88px] items-center justify-between gap-3 sm:gap-5">
          <div className="shrink-0">
            <BrandLogo variant="light" showDescriptor size="header" />
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)) ||
                (item.href === "/solutions" &&
                  pathname === "/compare-solutions");

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative shrink-0"
                    onMouseEnter={() => setDesktopDropdownOpen(true)}
                    onMouseLeave={() => setDesktopDropdownOpen(false)}
                  >
                    <div className="inline-flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative py-2 whitespace-nowrap text-[14px] font-medium tracking-[0.005em] transition-colors duration-200 ${
                          isActive
                            ? "text-navy font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-infra-blue"
                            : "text-graphite hover:text-navy"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={desktopDropdownOpen}
                        aria-haspopup="true"
                        aria-label="Toggle Solutions submenu"
                        onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                        className="p-1 text-graphite hover:text-navy transition-colors"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            desktopDropdownOpen ? "rotate-180 text-infra-blue" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {desktopDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[360px]">
                        <div className="bg-white border border-border-grey shadow-lg border-t-2 border-t-navy py-2">
                          {item.children.map((child, idx) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setDesktopDropdownOpen(false)}
                              className="block px-5 py-3.5 hover:bg-light-grey transition-colors group"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-heading text-[14px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                                  {child.label}
                                </span>
                                <span className="font-mono text-[11px] text-infra-blue">
                                  0{idx + 1}
                                </span>
                              </div>
                              <p className="mt-1 text-[13px] leading-snug text-graphite">
                                {child.description}
                              </p>
                            </Link>
                          ))}
                          <div className="mt-1 border-t border-border-grey px-5 pt-2.5 pb-1.5 flex items-center justify-between">
                            <Link
                              href="/compare-solutions"
                              onClick={() => setDesktopDropdownOpen(false)}
                              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-infra-blue transition-colors"
                            >
                              Compare Solutions
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                            <Link
                              href="/solutions"
                              onClick={() => setDesktopDropdownOpen(false)}
                              className="text-[13px] font-medium text-graphite hover:text-navy transition-colors"
                            >
                              All Solutions
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 whitespace-nowrap text-[14px] font-medium tracking-[0.005em] transition-colors duration-200 ${
                    isActive
                      ? "text-navy font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-infra-blue"
                      : "text-graphite hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Sticky Primary CTA Button (Orange reserved for primary actions) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={ctaHref}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-energy-orange px-4 lg:px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#D96E12]"
            >
              Discuss a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={ctaHref}
              className="sm:hidden inline-flex items-center justify-center whitespace-nowrap bg-energy-orange px-3 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#D96E12]"
            >
              Discuss
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex items-center justify-center p-2.5 text-navy border border-border-grey hover:bg-light-grey transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Tablet & Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-border-grey bg-white shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1380px] px-5 sm:px-8 py-5 flex flex-col divide-y divide-border-grey"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`));

              if (item.children) {
                return (
                  <div key={item.href} className="py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`py-3 text-[16px] font-medium transition-colors ${
                          isActive ? "text-navy font-semibold" : "text-graphite hover:text-navy"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                        aria-expanded={mobileSolutionsOpen}
                        aria-label="Expand Solutions links"
                        className="p-2 text-navy hover:bg-light-grey"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileSolutionsOpen ? "rotate-180 text-infra-blue" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {mobileSolutionsOpen && (
                      <div className="pb-3 pl-4 space-y-2 border-l-2 border-infra-blue ml-1">
                        {SOLUTION_NAV_CHILDREN.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-[15px] text-graphite hover:text-navy"
                          >
                            {child.label}
                          </Link>
                        ))}
                        <Link
                          href="/compare-solutions"
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-[15px] font-semibold text-infra-blue hover:text-navy"
                        >
                          Compare Solutions
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-3.5 text-[16px] font-medium flex items-center justify-between transition-colors ${
                    isActive ? "text-navy font-semibold" : "text-graphite hover:text-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 bg-infra-blue" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
            <div className="pt-5">
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-energy-orange px-5 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#D96E12]"
              >
                Request a Connectivity Discussion
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  NAV_ITEMS,
  SOLUTION_NAV_CHILDREN,
  ABOUT_NAV_CHILDREN,
} from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen, openDropdown]);

  const ctaHref = pathname === "/" ? "#project-enquiry" : "/contact";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/98 backdrop-blur-xs border-b border-border-grey">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex h-[76px] sm:h-[84px] items-center justify-between gap-6">
          <div className="shrink-0">
            <BrandLogo variant="light" showDescriptor size="header" />
          </div>

          {/* Simplified Desktop Navigation: Solutions | For Developers | Our Approach | About | Discuss a Project */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)) ||
                (item.href === "/solutions" &&
                  pathname === "/compare-solutions");
              const isDropdownOpen = openDropdown === item.label;

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`py-2 whitespace-nowrap text-[14.5px] font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-navy font-semibold"
                            : "text-graphite hover:text-navy"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        aria-label={`Toggle ${item.label} menu`}
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        className="p-0.5 text-graphite/75 hover:text-navy transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isDropdownOpen ? "rotate-180 text-infra-blue" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isDropdownOpen && (
                      <div className="absolute left-0 top-full pt-3 w-[360px]">
                        <div className="bg-white border border-border-grey border-t-2 border-t-navy py-2">
                          {item.children.map((child, idx) => {
                            const prevGroup =
                              idx > 0 ? item.children?.[idx - 1]?.group : undefined;
                            const showGroupHeader =
                              Boolean(child.group) && child.group !== prevGroup;
                            return (
                              <div key={child.href}>
                                {showGroupHeader && (
                                  <p
                                    className={`px-5 pt-2.5 pb-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-infra-blue ${
                                      idx > 0 ? "mt-1 border-t border-border-grey" : ""
                                    }`}
                                  >
                                    {child.group}
                                  </p>
                                )}
                                <Link
                                  href={child.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="block px-5 py-2.5 hover:bg-light-grey transition-colors group"
                                >
                                  <span className="block font-heading text-[14px] font-semibold text-navy group-hover:text-infra-blue transition-colors">
                                    {child.label}
                                  </span>
                                  <p className="mt-0.5 text-[12.5px] text-graphite">
                                    {child.description}
                                  </p>
                                </Link>
                              </div>
                            );
                          })}
                          {item.label === "Solutions" && (
                            <div className="mt-1 pt-2.5 pb-1.5 px-5 border-t border-border-grey flex items-center justify-between">
                              <Link
                                href="/compare-solutions"
                                onClick={() => setOpenDropdown(null)}
                                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-infra-blue hover:text-navy transition-colors"
                              >
                                Compare Solutions
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                              <Link
                                href="/solutions"
                                onClick={() => setOpenDropdown(null)}
                                className="text-[13px] text-graphite hover:text-navy transition-colors"
                              >
                                Full Catalogue
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-2 whitespace-nowrap text-[14.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-navy font-semibold"
                      : "text-graphite hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href={ctaHref}
              className="ml-2 inline-flex items-center whitespace-nowrap bg-energy-orange px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
            >
              Discuss a Project
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <Link
              href={ctaHref}
              className="inline-flex items-center whitespace-nowrap bg-energy-orange px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
            >
              Discuss
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center p-2 text-navy border border-border-grey hover:bg-light-grey transition-colors"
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-border-grey bg-white max-h-[calc(100vh-4.75rem)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1220px] px-5 sm:px-8 py-5 flex flex-col divide-y divide-border-grey"
          >
            {/* Solutions with simple toggle */}
            <div className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  href="/solutions"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[16px] font-medium text-navy"
                >
                  Solutions
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "solutions"}
                  aria-label="Toggle Solutions links"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "solutions" ? null : "solutions"
                    )
                  }
                  className="p-2 text-navy"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "solutions" ? "rotate-180 text-infra-blue" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {mobileExpanded === "solutions" && (
                <div className="pb-3 pl-4 space-y-2 border-l border-border-grey ml-1">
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
                    className="block py-1.5 text-[15px] font-medium text-infra-blue"
                  >
                    Compare Solutions
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/developers"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[16px] font-medium text-navy"
            >
              For Developers
            </Link>

            <Link
              href="/approach"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[16px] font-medium text-navy"
            >
              Our Approach
            </Link>

            {/* About with simple toggle */}
            <div className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[16px] font-medium text-navy"
                >
                  About
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "about"}
                  aria-label="Toggle About links"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "about" ? null : "about"
                    )
                  }
                  className="p-2 text-navy"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "about" ? "rotate-180 text-infra-blue" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {mobileExpanded === "about" && (
                <div className="pb-3 pl-4 space-y-2 border-l border-border-grey ml-1">
                  {ABOUT_NAV_CHILDREN.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-[15px] text-graphite hover:text-navy"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-5">
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center bg-energy-orange px-5 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
              >
                Discuss a Project
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

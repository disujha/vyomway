"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_ITEMS } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(
    null
  );
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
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
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  // Private developer proposal pages render a clean editorial presentation without site nav chrome
  if (pathname?.startsWith("/proposal/")) {
    return null;
  }

  const checkIsActive = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname?.startsWith(`${href}/`)) ||
    (href === "/atlas" &&
      (pathname?.startsWith("/stations") ||
        pathname?.startsWith("/opportunities") ||
        pathname?.startsWith("/corridors")));

  return (
    <header className="sticky top-0 z-50 w-full bg-white/96 backdrop-blur-xs border-b border-border-grey">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex h-[72px] sm:h-[78px] items-center justify-between gap-6">
          <div className="shrink-0">
            <BrandLogo variant="light" showDescriptor size="header" />
          </div>

          {/* Primary Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = checkIsActive(item.href);

              if (item.children && item.children.length > 0) {
                const isOpen = openDropdown === item.href;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpenDropdown(null)}
                        className={`relative py-2 whitespace-nowrap text-[14px] tracking-[-0.005em] transition-colors duration-200 ${
                          isActive
                            ? "text-navy font-semibold"
                            : "text-graphite hover:text-navy font-medium"
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-navy"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-label={`Toggle ${item.label} menu`}
                        className="p-1 text-graphite/75 hover:text-navy transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-navy" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[310px] z-50">
                        <div className="bg-white border border-border-grey shadow-[0_14px_34px_rgba(8,43,85,0.12)] py-2">
                          {item.children.map((sub, idx) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-4 py-2.5 transition-colors hover:bg-light-grey ${
                                idx === 0
                                  ? "border-b border-border-grey mb-1"
                                  : idx === item.children!.length - 1
                                    ? "border-t border-border-grey mt-1"
                                    : ""
                              }`}
                            >
                              <span className="block text-[13.5px] font-semibold text-navy">
                                {sub.label}
                              </span>
                              {sub.note && (
                                <span className="block text-[11.5px] text-graphite/80">
                                  {sub.note}
                                </span>
                              )}
                            </Link>
                          ))}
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
                  className={`relative py-2 whitespace-nowrap text-[14px] tracking-[-0.005em] transition-colors duration-200 inline-flex items-center gap-2 ${
                    item.featured
                      ? isActive
                        ? "text-navy font-bold"
                        : "text-navy font-semibold hover:text-infra-blue"
                      : isActive
                        ? "text-navy font-semibold"
                        : "text-graphite hover:text-navy font-medium"
                  }`}
                >
                  {item.featured && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-urban-green" : "bg-infra-blue"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-[1px] h-[2px] ${
                        item.featured ? "bg-urban-green" : "bg-navy"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="ml-1 inline-flex items-center whitespace-nowrap bg-energy-orange px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
            >
              Discuss a Project
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center whitespace-nowrap bg-energy-orange px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
            >
              Discuss a Project
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center p-2.5 text-navy border border-border-grey hover:bg-light-grey transition-colors cursor-pointer"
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
          className="lg:hidden border-t border-border-grey bg-white max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1380px] px-5 sm:px-8 py-6 flex flex-col divide-y divide-border-grey"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = checkIsActive(item.href);

              if (item.children && item.children.length > 0) {
                const subOpen = mobileSubmenuOpen === item.href;
                return (
                  <div key={item.href} className="py-3">
                    <div className="flex items-center justify-between gap-3">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`py-1 font-heading text-[20px] tracking-[-0.02em] ${
                          isActive
                            ? "font-bold text-navy"
                            : "font-medium text-graphite hover:text-navy"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenuOpen((prev) =>
                            prev === item.href ? null : item.href
                          )
                        }
                        aria-expanded={subOpen}
                        aria-label={`Expand ${item.label}`}
                        className="p-2 text-navy border border-border-grey cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            subOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {subOpen && (
                      <div className="mt-2 pl-3 border-l-2 border-border-grey flex flex-col gap-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-[14.5px] text-graphite hover:text-navy"
                          >
                            {sub.label}
                          </Link>
                        ))}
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
                  className={`py-4 font-heading text-[20px] tracking-[-0.02em] flex items-center gap-2.5 ${
                    item.featured
                      ? "font-bold text-navy"
                      : isActive
                        ? "font-bold text-navy"
                        : "font-medium text-graphite hover:text-navy"
                  }`}
                >
                  {item.featured && (
                    <span
                      className="h-2 w-2 rounded-full bg-urban-green shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="py-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-graphite">
              <Link
                href="/participate"
                onClick={() => setMobileOpen(false)}
                className="hover:text-navy font-medium"
              >
                For Communities
              </Link>
              <Link
                href="/atlas#station-studies"
                onClick={() => setMobileOpen(false)}
                className="hover:text-navy font-medium"
              >
                Station Studies
              </Link>
            </div>

            <div className="pt-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center bg-energy-orange px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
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

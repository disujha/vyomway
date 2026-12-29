"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_ITEMS } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Private developer proposal pages render a clean editorial presentation without site nav chrome
  if (pathname?.startsWith("/proposal/")) {
    return null;
  }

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

          {/* Simplified Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)) ||
                (item.href === "/atlas" &&
                  (pathname?.startsWith("/stations") ||
                    pathname?.startsWith("/opportunities") ||
                    pathname?.startsWith("/corridors")));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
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
              );
            })}

            <Link
              href="/contact"
              className="ml-2 inline-flex items-center whitespace-nowrap bg-energy-orange px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
            >
              Discuss a Development
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center whitespace-nowrap bg-energy-orange px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
            >
              Discuss a Development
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

      {/* Minimal Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-border-grey bg-white"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1380px] px-5 sm:px-8 py-6 flex flex-col divide-y divide-border-grey"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-4 font-heading text-[20px] tracking-[-0.02em] ${
                    isActive ? "font-bold text-navy" : "font-medium text-graphite hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center bg-energy-orange px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
              >
                Discuss a Development
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

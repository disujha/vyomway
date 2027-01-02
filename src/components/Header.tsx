"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  DraftingCompass,
  Footprints,
  GitBranch,
  Handshake,
  Home,
  Landmark,
  Layers,
  Map as MapIcon,
  MapPin,
  Menu,
  Network,
  Route,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
  Waypoints,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  NAV_ITEMS,
  type NavIconKey,
  type NavItem,
} from "@/lib/site-config";

const NAV_ICON_MAP: Record<NavIconKey, LucideIcon> = {
  home: Home,
  solutions: Layers,
  fobs: Route,
  building: Building2,
  walkway: Footprints,
  corridor: Waypoints,
  process: GitBranch,
  shared: Network,
  funding: Wallet,
  atlas: MapIcon,
  stations: MapPin,
  opportunities: Compass,
  developers: Building2,
  authorities: Landmark,
  communities: Users,
  partners: Handshake,
  about: ShieldCheck,
  company: Landmark,
  metrolink: DraftingCompass,
  governance: Scale,
};

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(
    "Solutions"
  );
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 130);
  };

  const closeMenuImmediately = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        closeMenuImmediately();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeMenuImmediately();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  if (pathname?.startsWith("/proposal/")) {
    return null;
  }

  const checkIsActive = (item: NavItem) => {
    if (!pathname) return false;
    if (item.href === "/") return pathname === "/";
    if (pathname === item.href) return true;
    const prefixes = item.matchPrefixes ?? [item.href];
    return prefixes.some(
      (prefix) =>
        prefix !== "/" &&
        (pathname === prefix || pathname.startsWith(`${prefix}/`))
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/97 backdrop-blur-md border-b border-border-grey">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex h-[74px] sm:h-[82px] items-center justify-between gap-4">
          <div className="shrink-0">
            <BrandLogo variant="light" showDescriptor size="header" />
          </div>

          {/* Primary Desktop Navigation — Compact, Clean Dropdowns (No Bloated Mega-Menu) */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = checkIsActive(item);
              const isOpen = openDropdown === item.label;
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const alignRight = item.align === "right";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => (hasChildren ? openMenu(item.label) : closeMenuImmediately())}
                  onMouseLeave={hasChildren ? scheduleCloseMenu : undefined}
                >
                  <div className="flex items-center gap-0.5">
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={closeMenuImmediately}
                      className={`relative py-2.5 whitespace-nowrap text-[14px] tracking-[-0.005em] transition-colors duration-200 ${
                        isActive || isOpen
                          ? "text-navy font-semibold"
                          : "text-graphite hover:text-navy font-medium"
                      }`}
                    >
                      {item.label}
                      {(isActive || isOpen) && (
                        <span
                          className={`absolute inset-x-0 -bottom-[1px] h-[2px] transition-opacity ${
                            isActive ? "bg-navy" : "bg-navy/50"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          isOpen
                            ? closeMenuImmediately()
                            : openMenu(item.label)
                        }
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-1 text-graphite/65 hover:text-navy transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-navy" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {/* Clean Architectural Single-Column Dropdown */}
                  {hasChildren && item.children && (
                    <div
                      onMouseEnter={() => openMenu(item.label)}
                      onMouseLeave={scheduleCloseMenu}
                      className={`absolute top-full pt-3 z-50 transition-all duration-150 ease-out ${
                        alignRight ? "right-0" : "left-0"
                      } ${
                        isOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-1 pointer-events-none"
                      }`}
                    >
                      <div className="w-[340px] bg-white border border-[#D8E1EB] border-t-2 border-t-navy shadow-[0_20px_48px_-14px_rgba(8,43,85,0.18)] p-3">
                        {item.eyebrow && (
                          <p className="px-2.5 pb-2 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-steel-grey">
                            {item.eyebrow}
                          </p>
                        )}
                        <div className="space-y-0.5">
                          {item.children.map((sub) => {
                            const Icon = NAV_ICON_MAP[sub.icon];
                            return (
                              <Link
                                key={`${item.label}-${sub.href}-${sub.label}`}
                                href={sub.href}
                                onClick={closeMenuImmediately}
                                className="group flex items-start gap-3 p-2.5 transition-colors duration-150 hover:bg-[#F5F7FA]"
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#DCE3EC] bg-[#F7F9FB] text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                                  <Icon
                                    className="h-[16px] w-[16px]"
                                    strokeWidth={1.65}
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="flex-1 min-w-0">
                                  <span className="flex items-center justify-between gap-2">
                                    <span className="font-heading text-[14px] font-semibold text-navy leading-snug">
                                      {sub.label}
                                    </span>
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 shrink-0 text-navy/0 transition-all group-hover:text-infra-blue"
                                      aria-hidden="true"
                                    />
                                  </span>
                                  {sub.note && (
                                    <span className="mt-0.5 block text-[12px] leading-[1.42] text-graphite/80">
                                      {sub.note}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/contact"
              className="ml-2 inline-flex items-center whitespace-nowrap bg-energy-orange px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
            >
              Discuss a Project
            </Link>
          </nav>

          {/* Tablet / Mobile Controls — Primary CTA Always Prominent */}
          <div className="flex xl:hidden items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center whitespace-nowrap bg-energy-orange px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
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

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-border-grey bg-white max-h-[calc(100vh-74px)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1380px] px-5 sm:px-8 py-5 flex flex-col divide-y divide-border-grey"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = checkIsActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const subOpen = mobileSubmenuOpen === item.label;

              return (
                <div key={item.label} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`py-1 font-heading text-[18px] tracking-[-0.02em] ${
                        isActive
                          ? "font-bold text-navy"
                          : "font-semibold text-graphite hover:text-navy"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenuOpen((prev) =>
                            prev === item.label ? null : item.label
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
                    )}
                  </div>

                  {hasChildren && item.children && subOpen && (
                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {item.children.map((sub) => {
                        const Icon = NAV_ICON_MAP[sub.icon];
                        return (
                          <Link
                            key={`${item.label}-${sub.href}-${sub.label}`}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-start gap-3 p-2.5 bg-light-grey/50 hover:bg-light-grey transition-colors"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-border-grey bg-white text-navy">
                              <Icon
                                className="h-[16px] w-[16px]"
                                strokeWidth={1.65}
                                aria-hidden="true"
                              />
                            </span>
                            <span>
                              <span className="block font-heading text-[14.5px] font-semibold text-navy">
                                {sub.label}
                              </span>
                              {sub.note && (
                                <span className="block text-[12px] text-graphite/80 mt-0.5 leading-snug">
                                  {sub.note}
                                </span>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-5">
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

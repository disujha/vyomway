"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const EXPLORE_LINKS = [
  { label: "Connectivity Atlas", href: "/atlas" },
  { label: "Metro Stations", href: "/stations" },
  { label: "Published Opportunities", href: "/opportunities" },
  { label: "Connectivity Solutions", href: "/solutions" },
  { label: "Documented Precedents", href: "/precedents" },
];

const AUDIENCE_LINKS = [
  { label: "For Developers", href: "/developers" },
  { label: "For Communities", href: "/participate" },
  { label: "Public Infrastructure Context", href: "/public-infrastructure" },
  { label: "Project Development Process", href: "/project-development" },
  { label: "Specialist Collaboration", href: "/partnerships" },
];

const INITIATIVE_LINKS = [
  { label: "About VYOMWAY", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Compare Solutions", href: "/compare-solutions" },
  { label: "Discuss a Development", href: "/contact" },
];

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/proposal/")) {
    return null;
  }

  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6 pr-4">
            <BrandLogo variant="dark" showDescriptor size="footer" />
            <p className="font-heading text-[22px] font-semibold leading-[1.3] text-white max-w-sm">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-white/70 max-w-sm">
              Better connections between Metro stations and the places people
              need to reach across Mumbai.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {SITE_CONFIG.parentAttribution}
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              Explore
            </h2>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Audiences */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              Working Together
            </h2>
            <ul className="space-y-3">
              {AUDIENCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Initiative & Direct Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                Initiative
              </h2>
              <ul className="space-y-3">
                {INITIATIVE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/12 space-y-2">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
                Direct Enquiries
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white hover:text-[#79C4EC] transition-colors break-all"
              >
                <span>{SITE_CONFIG.contactEmail}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Independence & Legal Bar */}
        <div className="mt-16 pt-8 border-t border-white/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12.5px] text-white/55">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {year} {SITE_CONFIG.brand}. All rights reserved.
            </span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
          <p className="max-w-xl md:text-right leading-relaxed">
            VYOMWAY is an independent urban connectivity initiative by{" "}
            {SITE_CONFIG.parentCompany} and is not an agency of MMRDA, BMC, or
            any government body.
          </p>
        </div>
      </div>
    </footer>
  );
}

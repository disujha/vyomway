"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppContactButton } from "@/components/WhatsAppContactButton";
import { DOWNLOADABLE_RESOURCES, SITE_CONFIG } from "@/lib/site-config";

const SOLUTIONS_AND_HOW_LINKS = [
  { label: "Metro Access Solutions", href: "/solutions" },
  { label: "Pedestrian FOBs", href: "/solutions#fobs" },
  { label: "Building-Integrated Connections", href: "/solutions#building-links" },
  { label: "How VyomWay Works", href: "/#how-it-works" },
  { label: "Shared Beneficiary Model", href: "/#shared-model" },
  { label: "MetroLink ML-01 Reference", href: "/metrolink" },
];

const OPPORTUNITIES_AND_AUDIENCE_LINKS = [
  { label: "Connectivity Atlas", href: "/atlas" },
  { label: "Station Assessments", href: "/atlas#station-studies" },
  { label: "Developers & Property Owners", href: "/developers" },
  { label: "Public Authorities", href: "/public-authorities" },
  { label: "Housing Societies & Communities", href: "/participate" },
  { label: "Engineering & EPC Partners", href: "/about#partnerships" },
];

const COMPANY_LINKS = [
  { label: "About VyomWay", href: "/about" },
  { label: "Company & Governance", href: "/about#organisation" },
  { label: "Role Boundaries", href: "/about#governance" },
  { label: "Discuss a Project", href: "/contact" },
];

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/proposal/")) {
    return null;
  }

  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5 pr-4">
            <BrandLogo variant="dark" showDescriptor size="footer" />
            <p className="font-heading text-[21px] font-semibold leading-[1.3] text-white max-w-sm">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-white/75 max-w-sm">
              {SITE_CONFIG.positioning}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
              {SITE_CONFIG.parentAttribution}
            </p>
          </div>

          {/* Solutions & Process */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              Solutions &amp; Process
            </h2>
            <ul className="space-y-2.5">
              {SOLUTIONS_AND_HOW_LINKS.map((item) => (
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

          {/* Opportunities & Stakeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              Opportunities &amp; Stakeholders
            </h2>
            <ul className="space-y-2.5">
              {OPPORTUNITIES_AND_AUDIENCE_LINKS.map((item) => (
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

          {/* About, Downloads & Direct Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                About &amp; Briefs
              </h2>
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {DOWNLOADABLE_RESOURCES.map((res) => (
                  <li key={res.id}>
                    <a
                      href={res.href}
                      download
                      className="text-[13px] text-[#8CD9BE] hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>{res.title} ({res.version})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/12 space-y-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
                Direct Contact
              </p>
              <div className="space-y-1.5 text-[14px]">
                <a
                  href={`mailto:${SITE_CONFIG.founderEmail}`}
                  className="flex items-center gap-2 font-semibold text-white hover:text-[#79C4EC] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-[#79C4EC] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.founderEmail}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="flex items-center gap-2 font-semibold text-white/90 hover:text-[#79C4EC] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-[#79C4EC] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
                <a
                  href={SITE_CONFIG.contactPhoneHref}
                  className="flex items-center gap-2 font-mono text-[13.5px] font-medium text-white/90 hover:text-[#79C4EC] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8CD9BE] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactPhone}</span>
                </a>
              </div>
              <div className="pt-1">
                <WhatsAppContactButton variant="compact" label="WhatsApp (with consent)" />
              </div>
            </div>
          </div>
        </div>

        {/* Independence & Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12.5px] text-white/55">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {year} {SITE_CONFIG.brand} ({SITE_CONFIG.parentCompany}). All rights reserved.
            </span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
          <p className="max-w-xl md:text-right leading-relaxed">
            VyomWay is an independent private initiative of{" "}
            {SITE_CONFIG.parentCompany} and does not claim government
            endorsement, existing concessions, or completed infrastructure
            deliveries.
          </p>
        </div>
      </div>
    </footer>
  );
}

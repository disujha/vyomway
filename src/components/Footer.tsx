import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Approach", href: "/approach" },
  { label: "For Developers", href: "/developers" },
  { label: "Public Infrastructure", href: "/public-infrastructure" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_SOLUTIONS = [
  { label: "Elevated Walkways & Skywalks", href: "/solutions#elevated-walkways" },
  { label: "Integrated Access Infrastructure", href: "/solutions#integrated-access" },
  { label: "Automated Passenger Systems", href: "/solutions#automated-systems" },
  { label: "Custom Connectivity Infrastructure", href: "/solutions#custom-infrastructure" },
];

const ENQUIRY_PATHWAYS = [
  {
    label: "For Developers & Townships",
    href: "/contact?orgType=real_estate_developer&requirement=metro_connectivity",
  },
  {
    label: "For Public Authorities",
    href: "/contact?orgType=government_public_authority&requirement=metro_connectivity",
  },
  {
    label: "For Engineering & EPC Partners",
    href: "/contact?orgType=epc_contractor&requirement=engineering_epc_partnership",
  },
  {
    label: "General Project Enquiry",
    href: "/contact",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo variant="dark" showDescriptor />
            <p className="text-[15px] leading-relaxed text-white/80 max-w-sm">
              {SITE_CONFIG.tagline} Urban infrastructure and mobility project
              development connecting residential developments, commercial
              destinations, and transport networks.
            </p>
            <p className="text-[12.5px] tracking-[0.06em] text-white/65 uppercase">
              {SITE_CONFIG.parentAttribution}
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.map((item) => (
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

          {/* Solution Domains */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">
              Solutions
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_SOLUTIONS.map((item) => (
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

          {/* Structured Enquiry Pathways */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">
              Project Enquiries
            </h2>
            <ul className="space-y-2.5">
              {ENQUIRY_PATHWAYS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[14px] text-white/85 hover:text-[#79C4EC] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-energy-orange shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-[12.5px] leading-relaxed text-white/60">
              All project enquiries are structured through our dedicated online
              assessment desk on vyomway.com.
            </p>
          </div>
        </div>

        {/* Bottom Institutional Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <p>
            &copy; {year} {SITE_CONFIG.brand} &middot;{" "}
            {SITE_CONFIG.parentAttribution} All rights reserved.
          </p>
          <p className="text-white/55">
            All infrastructure options are subject to site-specific feasibility,
            engineering verification, and statutory approvals.
          </p>
        </div>
      </div>
    </footer>
  );
}

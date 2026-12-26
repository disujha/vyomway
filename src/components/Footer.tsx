import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Approach", href: "/approach" },
  { label: "For Developers", href: "/developers" },
  { label: "Public Infrastructure", href: "/public-infrastructure" },
  { label: "About Us", href: "/about" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_SOLUTIONS = [
  { label: "Elevated Walkways & Skywalks", href: "/solutions#elevated-walkways" },
  { label: "Integrated Access Infrastructure", href: "/solutions#integrated-access" },
  { label: "Automated Passenger Systems", href: "/solutions#automated-systems" },
  { label: "Custom Connectivity Infrastructure", href: "/solutions#custom-infrastructure" },
];

const CONTACT_CHANNELS = [
  { label: "General Enquiries", email: SITE_CONFIG.emails.info },
  { label: "Developer Projects", email: SITE_CONFIG.emails.projects },
  { label: "Government & Public Authorities", email: SITE_CONFIG.emails.government },
  { label: "Engineering & EPC Partners", email: SITE_CONFIG.emails.partners },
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
              {SITE_CONFIG.tagline} Urban infrastructure and mobility solutions
              connecting metro stations, public transport networks, residential
              townships, commercial developments, and urban destinations.
            </p>
            <p className="text-[13px] tracking-[0.04em] text-white/60 uppercase">
              An initiative of {SITE_CONFIG.parentCompany}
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
              Connectivity Domains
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
            <div className="pt-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#79C4EC] hover:text-white transition-colors"
              >
                Discuss a Connectivity Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Institutional Contact Desks */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">
              Institutional Desks
            </h2>
            <ul className="space-y-3">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.email} className="space-y-0.5">
                  <span className="block text-[11.5px] uppercase tracking-[0.08em] text-white/55">
                    {channel.label}
                  </span>
                  <a
                    href={`mailto:${channel.email}`}
                    className="inline-flex items-center gap-1.5 text-[14px] text-white/90 hover:text-[#79C4EC] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-energy-orange shrink-0" aria-hidden="true" />
                    {channel.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Institutional Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <p>
            &copy; {year} {SITE_CONFIG.brand} ({SITE_CONFIG.parentCompany}). All rights reserved.
          </p>
          <p className="text-white/55">
            All infrastructure concepts are subject to site-specific feasibility, engineering, and regulatory assessment.
          </p>
        </div>
      </div>
    </footer>
  );
}

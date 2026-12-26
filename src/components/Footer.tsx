import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_SOLUTIONS = [
  { label: "Elevated Walkways & Skywalks", href: "/solutions#elevated-walkways" },
  { label: "Integrated Access Infrastructure", href: "/solutions#integrated-access" },
  { label: "Automated Passenger Systems", href: "/solutions#automated-systems" },
  { label: "Ropeways & Guided Transport", href: "/solutions#ropeways-guided" },
  { label: "Hybrid & Custom Infrastructure", href: "/solutions#custom-infrastructure" },
  { label: "Compare Solutions", href: "/compare-solutions" },
];

const FOOTER_EXPLORE = [
  { label: "For Developers", href: "/developers" },
  { label: "Our Approach", href: "/approach" },
  { label: "Public Infrastructure", href: "/public-infrastructure" },
  { label: "About VYOMWAY", href: "/about" },
  { label: "Partnerships", href: "/partnerships" },
];

const FOOTER_ENQUIRIES = [
  {
    label: "Discuss a Development",
    href: "/contact?orgType=real_estate_developer&requirement=metro_connectivity",
  },
  {
    label: "Public Infrastructure Enquiry",
    href: "/contact?orgType=government_public_authority&requirement=metro_connectivity",
  },
  {
    label: "Engineering & EPC Partnerships",
    href: "/contact?orgType=epc_contractor&requirement=engineering_epc_partnership",
  },
  {
    label: "General Enquiry",
    href: "/contact",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-16 lg:py-20">
        {/* Five-Column Institutional Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: VYOMWAY */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5 pr-4">
            <BrandLogo variant="dark" showDescriptor={false} size="footer" />
            <p className="font-heading text-[16px] font-semibold text-white">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-[14.5px] leading-[1.7] text-white/72 max-w-xs">
              Urban infrastructure and mobility solutions connecting
              developments with the wider city.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
              {SITE_CONFIG.parentAttribution}
            </p>
          </div>

          {/* Column 2: Solutions */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
              Solutions
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_SOLUTIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] leading-snug text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
              Explore
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] leading-snug text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Project Enquiries */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
              Project Enquiries
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_ENQUIRIES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[14px] leading-snug text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact (Verified channels only) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
              Contact
            </h2>
            <div className="space-y-2.5">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="block text-[14px] font-semibold text-white hover:text-[#79C4EC] transition-colors break-all"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="text-[13.5px] leading-[1.6] text-white/70">
                Direct email for project briefs, authority discussions and
                partnership introductions.
              </p>
            </div>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/85 hover:text-white transition-colors"
              >
                Project Enquiry Form
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="mt-14 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {year} {SITE_CONFIG.brand}. All rights reserved.
            </span>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
          <p className="text-white/55">
            {SITE_CONFIG.parentAttribution}
          </p>
        </div>
      </div>
    </footer>
  );
}

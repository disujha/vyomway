import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How VYOMWAY collects, uses, and protects project enquiry information submitted through vyomway.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
          Legal &middot; Privacy
        </p>
        <h1 className="mt-4 font-heading text-[36px] sm:text-[44px] font-bold text-navy leading-[1.12]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[16px] text-graphite leading-[1.75]">
          {SITE_CONFIG.brand} ({SITE_CONFIG.parentAttribution}) respects the
          confidentiality of project information and business contact details
          submitted through {SITE_CONFIG.domain}.
        </p>

        <div className="mt-12 space-y-10 border-t border-border-grey pt-10 text-[16px] leading-[1.78] text-graphite">
          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              1. Information You Submit
            </h2>
            <p className="mt-3">
              When you submit a connectivity discussion request or project
              enquiry, we collect only the details you enter—such as your name,
              organisation, designation, work email, contact number, site
              location, and project description.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              2. How We Use Project Enquiries
            </h2>
            <p className="mt-3">
              Submitted information is used solely to review your connectivity
              requirement, coordinate an initial discussion, and evaluate
              potential engineering or project collaboration. We do not sell or
              rent business contact information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              3. Data Storage &amp; Access Controls
            </h2>
            <p className="mt-3">
              Enquiries are stored in access-controlled cloud infrastructure
              with write-only public submission rules so submitted project
              details cannot be viewed by external visitors.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              4. Requests &amp; Updates
            </h2>
            <p className="mt-3">
              To request correction or removal of a prior enquiry submission,
              please write to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-navy font-semibold underline decoration-infra-blue underline-offset-4 hover:text-infra-blue"
              >
                {SITE_CONFIG.contactEmail}
              </a>{" "}
              or submit a notice through our{" "}
              <Link
                href="/contact"
                className="text-navy font-semibold underline decoration-infra-blue underline-offset-4 hover:text-infra-blue"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

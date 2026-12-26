import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the VYOMWAY corporate website and illustrative urban infrastructure concepts.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
          Legal &middot; Terms
        </p>
        <h1 className="mt-4 font-heading text-[36px] sm:text-[44px] font-bold text-navy leading-[1.12]">
          Terms of Use
        </h1>
        <p className="mt-4 text-[16px] text-graphite leading-[1.75]">
          By accessing {SITE_CONFIG.domain}, operated by {SITE_CONFIG.brand} (
          {SITE_CONFIG.parentAttribution}), you agree to the following general
          terms.
        </p>

        <div className="mt-12 space-y-10 border-t border-border-grey pt-10 text-[16px] leading-[1.78] text-graphite">
          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              1. Informational &amp; Illustrative Content
            </h2>
            <p className="mt-3">
              All architectural imagery, diagrams, solution pathways, and
              process descriptions on this website are provided for general
              informational and illustrative purposes. They do not constitute a
              binding engineering specification, feasibility guarantee, or offer
              to construct infrastructure.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              2. Feasibility, Approvals &amp; Specialist Roles
            </h2>
            <p className="mt-3">
              Any real-world infrastructure connection is subject to
              site-specific technical feasibility, land and right-of-way
              permissions, statutory authority approvals, and separate written
              agreements engaging qualified engineering consultants and EPC
              contractors where required.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              3. Intellectual Property
            </h2>
            <p className="mt-3">
              The VYOMWAY name, logo mark, diagrams, and original content on
              this site are owned by {SITE_CONFIG.parentCompany} and may not be
              reproduced for commercial use without prior written consent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

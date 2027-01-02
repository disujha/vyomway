import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How VYOMWAY collects, uses, retains, and protects public participation feedback and project enquiry information submitted through vyomway.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
          Legal &middot; Privacy Notice
        </p>
        <h1 className="mt-4 font-heading text-[36px] sm:text-[44px] font-bold text-navy leading-[1.12]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[16px] text-graphite leading-[1.75]">
          {SITE_CONFIG.brand} ({SITE_CONFIG.parentAttribution}) respects the
          privacy of residents, commuters, housing societies, developers,
          consultants, and public authorities submitting feedback or project
          enquiries through {SITE_CONFIG.domain}.
        </p>

        <div className="mt-6 border-l-4 border-energy-orange bg-light-grey p-4 text-[14px] leading-relaxed text-navy">
          <strong>Legal Review Notice:</strong> This privacy notice documents
          actual data handling implemented on {SITE_CONFIG.domain} and is
          structured around India&apos;s Digital Personal Data Protection
          (DPDP) principles. Independent legal counsel review is recommended
          prior to large-scale public campaigns.
        </div>

        <div className="mt-12 space-y-10 border-t border-border-grey pt-10 text-[16px] leading-[1.78] text-graphite">
          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              1. Personal Data We Collect
            </h2>
            <p className="mt-3">
              We collect only the information you voluntarily submit through our
              forms:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-1.5 text-[15px]">
              <li>
                <strong>Resident &amp; Commuter Feedback (`/participate`):</strong>{" "}
                Selected station/opportunity reference, access observations,
                accessibility concerns, and optional contact name, email, or
                phone number (general feedback does not require personal contact
                details).
              </li>
              <li>
                <strong>
                  Project Enquiry, Public Authority Engagement &amp; Technical
                  Partnership Submissions (`/contact`, `/developers` &amp;
                  `/participate`):
                </strong>{" "}
                Contact name, organisation or society name, role/designation,
                email, phone number, property/corridor location, nearest metro
                station, enquiry context, and optional reference file metadata
                (file name, format, and size).
              </li>
              <li>
                <strong>Optional WhatsApp Contact:</strong> Opening WhatsApp
                from our website is strictly opt-in and requires explicit user
                confirmation. WhatsApp messages are processed under
                WhatsApp&apos;s own privacy terms outside {SITE_CONFIG.domain}.
              </li>
              <li>
                <strong>Abuse Prevention Metadata:</strong> One-way cryptographic
                hashes of IP addresses and submission fingerprints are processed
                temporarily (up to 15 minutes) to prevent automated spam and
                duplicate flooding. Raw IP addresses are not stored in
                submission records.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              2. Purpose of Processing
            </h2>
            <p className="mt-3">
              Submitted data is processed exclusively to: (a) review on-ground
              pedestrian and Metro connectivity feedback, (b) evaluate whether a
              preliminary connectivity assessment is appropriate, (c) respond to
              requested discussions or information requests, and (d) send
              submission acknowledgements when an email address is provided. We
              never sell, rent, or publicly display personal contact details.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              3. Storage, Security &amp; Access Controls
            </h2>
            <p className="mt-3">
              All public submissions and project enquiries are written strictly
              through authenticated server-side APIs into access-controlled
              Cloud Firestore collections (`publicSubmissions` and `enquiries`)
              with public read access disabled. Only authorised VYOMWAY
              administrators and project-development staff may review
              submissions inside our private internal workspace.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              4. Data Retention
            </h2>
            <p className="mt-3">
              Enquiries and participation records are retained only for as long
              as reasonably required to evaluate the relevant urban connectivity
              corridor or respond to your request, or until you request erasure,
              subject to applicable legal obligations.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-navy">
              5. Your Rights (Access, Correction, Erasure &amp; Withdrawal of
              Consent)
            </h2>
            <p className="mt-3">
              Consistent with Indian Digital Personal Data Protection (DPDP)
              principles, you may request access to, correction of, or erasure
              of personal data you submitted, or withdraw consent for further
              follow-up at any time by writing to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-navy font-semibold underline decoration-infra-blue underline-offset-4 hover:text-infra-blue"
              >
                {SITE_CONFIG.contactEmail}
              </a>{" "}
              (or{" "}
              <a
                href={`mailto:${SITE_CONFIG.founderEmail}`}
                className="text-navy font-semibold underline decoration-infra-blue underline-offset-4 hover:text-infra-blue"
              >
                {SITE_CONFIG.founderEmail}
              </a>
              , telephone{" "}
              <a
                href={SITE_CONFIG.contactPhoneHref}
                className="font-mono text-navy font-semibold hover:text-infra-blue"
              >
                {SITE_CONFIG.contactPhone}
              </a>
              ) quoting your submission Reference ID (e.g., `VW-PART-...` or
              `VW-...`), or via our{" "}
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

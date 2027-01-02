import type { Metadata } from "next";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { ContactHubForm } from "@/components/ContactHubForm";
import { WhatsAppContactButton } from "@/components/WhatsAppContactButton";
import { DownloadableResources } from "@/components/DownloadableResources";
import {
  AUTHORITY_ENGAGEMENT_TOPICS,
  type AuthorityEngagementTopicValue,
  type EnquiryRouteValue,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Discuss a Project — Project Enquiry, Authority & Partner Desk",
  description:
    "Connect with VyomWay through three structured routes: Project Enquiry for developers and societies, Public Authority Engagement, or Technical Partnership.",
  alternates: { canonical: "/contact" },
};

function resolveInitialRoute(sp: {
  route?: string;
  orgType?: string;
  category?: string;
}): EnquiryRouteValue {
  if (
    sp.route === "project_enquiry" ||
    sp.route === "public_authority" ||
    sp.route === "technical_partnership"
  ) {
    return sp.route;
  }
  if (
    sp.orgType === "government_public_authority" ||
    sp.orgType === "metro_transport_organisation" ||
    sp.category === "government"
  ) {
    return "public_authority";
  }
  if (
    sp.orgType === "epc_contractor" ||
    sp.orgType === "engineering_consultant" ||
    sp.category === "partnership"
  ) {
    return "technical_partnership";
  }
  return "project_enquiry";
}

export default async function ContactPage(props: {
  searchParams: Promise<{
    route?: string;
    orgType?: string;
    category?: string;
    topic?: string;
    station?: string;
  }>;
}) {
  const sp = await props.searchParams;
  const initialRoute = resolveInitialRoute(sp);
  const initialTopic =
    (AUTHORITY_ENGAGEMENT_TOPICS.find((t) => t.value === sp.topic)?.value as
      | AuthorityEngagementTopicValue
      | undefined) ?? "introductory_meeting";

  return (
    <>
      {/* Header Strip */}
      <section className="bg-navy text-white py-18 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#8CD9BE]">
              <span
                className="h-[2px] w-7 bg-energy-orange"
                aria-hidden="true"
              />
              <span>Contact VyomWay</span>
            </div>
            <h1 className="mt-5 font-heading text-[36px] sm:text-[50px] lg:text-[58px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Let&apos;s Identify the Next Connectivity Opportunity.
            </h1>
            <p className="mt-4 text-[17px] sm:text-[18.5px] leading-[1.65] text-white/84 max-w-2xl">
              Choose the entry route that fits your organisation below. Initial
              conversations are lightweight—detailed feasibility studies are
              scoped separately only when site conditions warrant it.
            </p>
          </div>
        </div>
      </section>

      {/* Main 3-Route Enquiry Hub + Direct Contact Sidebar */}
      <section className="bg-light-grey py-16 lg:py-22 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <ContactHubForm
                defaultRoute={initialRoute}
                defaultAuthorityTopic={initialTopic}
                defaultMetroStation={sp.station ?? ""}
              />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              {/* Prominent Direct Contact Details */}
              <div className="bg-white border border-border-grey border-t-3 border-t-navy p-7 space-y-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-infra-blue font-semibold">
                    Direct Contact
                  </p>
                  <h2 className="mt-1 font-heading text-[21px] font-bold text-navy">
                    Reach VyomWay Directly
                  </h2>
                </div>

                <div className="space-y-3.5 text-[14.5px]">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel-grey block">
                      Founder &amp; CEO ({SITE_CONFIG.founderName})
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.founderEmail}`}
                      className="inline-flex items-center gap-2 font-semibold text-navy hover:text-infra-blue transition-colors break-all"
                    >
                      <Mail
                        className="h-4 w-4 text-infra-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{SITE_CONFIG.founderEmail}</span>
                    </a>
                  </div>

                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel-grey block">
                      General &amp; Project Enquiries
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="inline-flex items-center gap-2 font-semibold text-navy hover:text-infra-blue transition-colors break-all"
                    >
                      <Mail
                        className="h-4 w-4 text-infra-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{SITE_CONFIG.contactEmail}</span>
                    </a>
                  </div>

                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel-grey block">
                      Telephone
                    </span>
                    <a
                      href={SITE_CONFIG.contactPhoneHref}
                      className="inline-flex items-center gap-2 font-mono text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      <Phone
                        className="h-4 w-4 text-urban-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{SITE_CONFIG.contactPhone}</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-border-grey space-y-2.5">
                  <WhatsAppContactButton
                    variant="light"
                    label="Contact via WhatsApp"
                  />
                  <p className="text-[12px] leading-relaxed text-steel-grey">
                    WhatsApp requires explicit consent before opening and is
                    intended for introductory coordination only.
                  </p>
                </div>
              </div>

              {/* Staged Engagement Expectations */}
              <div className="bg-navy text-white p-7 space-y-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8CD9BE] font-semibold">
                  Staged Engagement Process
                </p>
                <ol className="space-y-3.5 text-[14px] leading-relaxed text-white/85">
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      01
                    </span>
                    <span>
                      Initial enquiry logged with your route, location, and
                      access objective.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      02
                    </span>
                    <span>
                      Brief introductory call to review the station catchment
                      and neighbouring beneficiary context.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      03
                    </span>
                    <span>
                      Detailed site walkthrough and formal feasibility scoping
                      occur as a separate second stage only if warranted.
                    </span>
                  </li>
                </ol>

                <div className="pt-4 border-t border-white/15 flex items-start gap-2.5 text-[12px] text-white/72">
                  <ShieldCheck
                    className="h-4 w-4 text-[#8CD9BE] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    VyomWay ({SITE_CONFIG.parentAttribution}). Submissions are
                    stored in an access-controlled Cloud Firestore project
                    register via server-side APIs with public read access
                    disabled.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Downloadable Brochures Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <DownloadableResources variant="light" />
        </div>
      </section>
    </>
  );
}

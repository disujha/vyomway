import type { Metadata } from "next";
import { Building2, Landmark, Handshake, ShieldCheck, Mail } from "lucide-react";
import { DeveloperMeetingForm } from "@/components/DeveloperMeetingForm";
import {
  ORGANISATION_TYPES,
  type OrganisationTypeValue,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Discuss a Project — Metro Access Infrastructure Enquiries",
  description:
    "Explore a shared metro-access infrastructure project, developer discussion, public-authority briefing, or engineering collaboration with VYOMWAY.",
  alternates: { canonical: "/contact" },
};

const ENQUIRY_AUDIENCES = [
  {
    icon: Building2,
    title: "Real Estate & Township Developers",
    detail:
      "Evaluating metro station access, elevated pedestrian connections, or integrated access terminals for planned or existing developments.",
  },
  {
    icon: Landmark,
    title: "Public Authorities & Transit Agencies",
    detail:
      "Initiating preliminary technical conversations around station-area pedestrian connectivity, multimodal access, or private-interface models.",
  },
  {
    icon: Handshake,
    title: "Engineering, Consulting & EPC Partners",
    detail:
      "Introducing structural, civil, architectural, MEP, automated mobility, or safety capabilities for future project collaboration.",
  },
];

export default async function ContactPage(props: {
  searchParams: Promise<{ orgType?: string }>;
}) {
  const sp = await props.searchParams;
  const matchedOrgType = ORGANISATION_TYPES.find(
    (o) => o.value === sp.orgType
  )?.value as OrganisationTypeValue | undefined;

  return (
    <>
      {/* Header Strip */}
      <section className="bg-navy text-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
              <span
                className="h-[2px] w-7 bg-energy-orange"
                aria-hidden="true"
              />
              <span>Contact VYOMWAY</span>
            </div>
            <h1 className="mt-5 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Let&apos;s Explore the Connectivity Opportunity.
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.7] text-white/82 max-w-2xl">
              Share your development context, transit proximity, or partnership
              discipline below. Every enquiry is reviewed through a structured
              site-and-connectivity perspective.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Structured Discussion Guide */}
      <section className="bg-light-grey py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Developer & Project Enquiry Workflow */}
            <div className="lg:col-span-7 xl:col-span-8">
              <DeveloperMeetingForm
                defaultOrganisationType={matchedOrgType ?? "real_estate_developer"}
                heading="Discuss a Metro Access Project With VYOMWAY"
                subheading="Share your development or institutional context, nearest metro station, and shared-infrastructure interest to arrange an initial conversation or preliminary assessment."
              />
            </div>

            {/* Institutional Discussion Guide */}
            <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
              <div className="bg-white border border-border-grey border-t-2 border-t-navy p-7 sm:p-8">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-infra-blue">
                  Direct Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="mt-2 inline-flex items-center gap-2.5 font-heading text-[21px] font-bold text-navy hover:text-infra-blue transition-colors break-all"
                >
                  <Mail className="h-5 w-5 text-infra-blue shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-graphite">
                  Write directly for development connectivity enquiries,
                  public-sector discussions, or engineering and EPC partnership
                  introductions.
                </p>
              </div>

              <div className="bg-white border border-border-grey p-7 sm:p-8">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Who Should Connect
                </p>
                <h2 className="mt-1 font-heading text-[22px] font-bold text-navy">
                  Structured Project Conversations
                </h2>

                <div className="mt-6 divide-y divide-border-grey">
                  {ENQUIRY_AUDIENCES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="py-5 first:pt-2 last:pb-0">
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className="h-4 w-4 text-infra-blue shrink-0"
                            aria-hidden="true"
                          />
                          <h3 className="font-heading text-[15.5px] font-bold text-navy">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-graphite">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-navy text-white p-7 sm:p-8">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  Initial Review Process
                </p>
                <ol className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-white/85">
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      01
                    </span>
                    <span>
                      Your enquiry is logged with your project location, stage,
                      and connectivity requirement.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      02
                    </span>
                    <span>
                      Our team reviews the surrounding transit context and
                      preliminary corridor characteristics.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">
                      03
                    </span>
                    <span>
                      We coordinate an introductory discussion to assess whether
                      a formal site and feasibility evaluation makes sense.
                    </span>
                  </li>
                </ol>

                <div className="mt-6 pt-5 border-t border-white/15 flex items-start gap-2.5 text-[12.5px] text-white/70">
                  <ShieldCheck
                    className="h-4 w-4 text-[#79C4EC] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {SITE_CONFIG.brand} &middot; {SITE_CONFIG.parentAttribution}{" "}
                    Submissions are persisted to our encrypted project register
                    in Firebase Cloud Firestore when activated.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

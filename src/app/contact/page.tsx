import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Building2, Landmark, Handshake, Info } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with VYOMWAY regarding developer township connectivity, public infrastructure discussions, engineering and EPC partnerships, or general enquiries.",
  alternates: { canonical: "/contact" },
};

const EMAIL_DESKS = [
  {
    icon: Building2,
    title: "Developer / Township Projects",
    email: SITE_CONFIG.emails.projects,
    description:
      "For residential townships, commercial campuses, and mixed-use developments evaluating metro or urban connectivity.",
  },
  {
    icon: Landmark,
    title: "Government & Public Infrastructure",
    email: SITE_CONFIG.emails.government,
    description:
      "For metro corporations, urban development authorities, and municipal engineering teams initiating technical discussions.",
  },
  {
    icon: Handshake,
    title: "Engineering & EPC Partnerships",
    email: SITE_CONFIG.emails.partners,
    description:
      "For bridge contractors, EPC firms, structural consultants, architects, and specialist mobility technology providers.",
  },
  {
    icon: Info,
    title: "General Enquiries",
    email: SITE_CONFIG.emails.info,
    description:
      "For institutional correspondence, media queries, and general information about VYOMWAY.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Architectural Header Strip */}
      <section className="bg-navy text-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
              <span className="h-[2px] w-7 bg-energy-orange" aria-hidden="true" />
              <span>Contact VYOMWAY</span>
            </div>
            <h1 className="mt-5 font-heading text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Let&apos;s Explore a Better Connection.
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.7] text-white/82 max-w-2xl">
              Whether you are planning transit access for a major urban
              development, reviewing public corridor connectivity, or proposing
              an engineering partnership, share your requirements below.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Institutional Email Desks */}
      <section className="bg-light-grey py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Suspense
                fallback={
                  <div className="bg-white border border-border-grey p-10 text-[15px] text-graphite">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Direct Institutional Desks */}
            <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
              <div className="bg-white border border-border-grey p-7 sm:p-8">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Direct Email Desks
                </p>
                <h2 className="mt-1 font-heading text-[22px] font-bold text-navy">
                  Dedicated Institutional Channels
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-graphite">
                  You may also write directly to the relevant VYOMWAY desk for
                  your enquiry category.
                </p>

                <div className="mt-6 divide-y divide-border-grey">
                  {EMAIL_DESKS.map((desk) => {
                    const Icon = desk.icon;
                    return (
                      <div key={desk.email} className="py-5 first:pt-2 last:pb-0">
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className="h-4 w-4 text-infra-blue shrink-0"
                            aria-hidden="true"
                          />
                          <h3 className="font-heading text-[15px] font-bold text-navy">
                            {desk.title}
                          </h3>
                        </div>
                        <a
                          href={`mailto:${desk.email}`}
                          className="mt-1.5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-infra-blue hover:text-navy transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5 text-energy-orange" aria-hidden="true" />
                          {desk.email}
                        </a>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite">
                          {desk.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-navy text-white p-7 sm:p-8">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-white/85">
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">01</span>
                    <span>
                      Your submission is logged and routed to the appropriate
                      project, institutional, or partnership desk.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">02</span>
                    <span>
                      We review your site context, corridor location, and
                      connectivity requirement.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-energy-orange font-bold">03</span>
                    <span>
                      We coordinate an introductory technical conversation to
                      evaluate next steps.
                    </span>
                  </li>
                </ol>
                <p className="mt-6 pt-5 border-t border-white/15 text-[12.5px] text-white/60">
                  {SITE_CONFIG.brand} &middot; An initiative of{" "}
                  {SITE_CONFIG.parentCompany}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

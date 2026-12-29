import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About VYOMWAY — Urban Connectivity Project Development & Delivery",
  description:
    "VYOMWAY is an urban infrastructure and mobility initiative combining location intelligence, urban planning, infrastructure concepts, and project-development coordination to connect Mumbai with the Metro.",
  alternates: { canonical: "/about" },
};

const FOUR_CAPABILITIES = [
  {
    code: "01",
    phase: "CONSULT",
    title: "Urban connectivity assessment",
    detail:
      "Evaluating real walking routes, crossing friction, feeder-vehicle dependence, station interfaces, and surrounding development context on the ground.",
  },
  {
    code: "02",
    phase: "DESIGN",
    title: "Infrastructure concept and design coordination",
    detail:
      "Comparing at-grade streets, covered walkways, direct links, and elevated bridges objectively — and preparing architectural concepts, feasibility briefs, and cost frameworks with qualified specialists.",
  },
  {
    code: "03",
    phase: "DELIVER",
    title: "Engineering and project-development coordination",
    detail:
      "Structuring owner-side technical briefs, authority interface pathways, procurement preparation, and delivery coordination with licensed engineers and qualified EPC partners.",
  },
  {
    code: "04",
    phase: "ENABLE",
    title: "Technology-enabled infrastructure planning and delivery",
    detail:
      "Applying geospatial location intelligence to identify high-value station access opportunities, and embedding durability, accessibility, maintenance, and practical monitoring principles into project planning.",
  },
];

const ROLE_BOUNDARIES = [
  {
    role: "VYOMWAY",
    scope: "Project-development & delivery coordination partner",
    detail:
      "Identifies connectivity opportunities, assesses site conditions, develops preliminary infrastructure concepts, structures feasibility studies, and coordinates specialists, property owners, and statutory interfaces.",
  },
  {
    role: "Licensed Engineers, Architects & Traffic Specialists",
    scope: "Independent technical design & certification",
    detail:
      "Appropriately qualified structural engineers, architects, surveyors, and transport planners perform formal engineering calculations, working drawings, safety audits, and professional sign-offs.",
  },
  {
    role: "Qualified EPC & Fabrication Partners",
    scope: "Fabrication, civil construction & erection",
    detail:
      "Independent civil and bridge contractors execute off-site fabrication, foundation work, on-site installation, quality assurance, and construction safety compliance.",
  },
  {
    role: "Metro & Statutory Authorities",
    scope: "Statutory review, NOCs & approvals",
    detail:
      "MMRDA, MMMOCL, MMRC, municipal corporations (such as BMC), and traffic agencies retain full statutory jurisdiction, review authority, and approval rights.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[480px] sm:min-h-[560px] flex items-end">
          <Image
            src="/images/redesign/institutional-collaboration.webp"
            alt="Urban planners and architects reviewing printed Mumbai transit corridor maps and site plans in a studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051B38]/74"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/65 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              About {SITE_CONFIG.brand} &middot; {SITE_CONFIG.parentCompany}
            </p>
            <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[74px] font-extrabold leading-[1.01] tracking-[-0.03em] text-white max-w-4xl">
              We build the missing walk.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.58] text-white/88 max-w-3xl">
              An urban connectivity project-development and delivery partner
              focused on connecting Mumbai&apos;s neighbourhoods and commercial
              developments with the Metro network.
            </p>
          </div>
        </div>
      </section>

      {/* Core Positioning Statement */}
      <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                  What VYOMWAY Does
                </p>
                <h2 className="font-heading text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-navy">
                  Turning pedestrian access gaps into practical, buildable
                  projects.
                </h2>
                <div className="pt-5 border-t border-border-grey space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite/70">
                    Parent Organisation
                  </p>
                  <p className="font-heading text-[18px] font-bold text-navy">
                    {SITE_CONFIG.parentAttribution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="font-heading text-[22px] sm:text-[26px] font-semibold leading-[1.38] tracking-[-0.02em] text-navy">
                  VYOMWAY is an urban infrastructure and mobility initiative
                  focused on improving how people connect with public transport.
                  We combine location intelligence, urban planning,
                  infrastructure concepts and project-development coordination
                  to help turn pedestrian connectivity opportunities into
                  practical projects.
                </p>
                <p className="text-[17px] leading-[1.72] text-graphite">
                  We are not a conventional bridge contractor proposing a
                  standard structure for every site, nor a standalone GIS
                  consultancy stopping at desktop maps. We start by
                  understanding the actual pedestrian journey on the street —
                  and work alongside property owners, licensed specialists,
                  delivery partners, and public authorities to develop the right
                  connection for each place.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Capabilities */}
      <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              Four Capabilities
            </p>
            <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
              From location intelligence to delivery coordination.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FOUR_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="bg-white border border-border-grey border-t-2 border-t-navy p-8 sm:p-10 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-energy-orange">
                    {cap.code} &middot; {cap.phase}
                  </span>
                </div>
                <h3 className="font-heading text-[24px] sm:text-[28px] font-bold leading-[1.15] text-navy">
                  {cap.title}
                </h3>
                <p className="text-[15.5px] leading-[1.7] text-graphite">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clear Role & Governance Boundaries */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              Transparency &amp; Institutional Integrity
            </p>
            <h2 className="font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Clear boundaries across planning, engineering, construction, and
              approvals.
            </h2>
            <p className="text-[17px] leading-[1.65] text-white/80">
              Credible urban infrastructure requires clarity on who holds
              design, construction, and statutory responsibility. VYOMWAY does
              not represent itself as a government agency, licensed structural
              engineering firm, or civil EPC contractor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROLE_BOUNDARIES.map((item) => (
              <div
                key={item.role}
                className="border border-white/15 bg-white/5 p-7 sm:p-8 space-y-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-energy-orange">
                  {item.scope}
                </p>
                <h3 className="font-heading text-[22px] font-bold text-white">
                  {item.role}
                </h3>
                <p className="text-[15px] leading-[1.68] text-white/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-[14px] leading-relaxed text-white/70 max-w-2xl">
              VYOMWAY does not claim completed infrastructure projects,
              proprietary construction systems, formal government endorsements,
              or in-house engineering certifications. Every site concept shown
              on this website is illustrative until assessed, engineered, and
              approved by the appropriate specialists and authorities.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-energy-orange px-7 py-4 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
            >
              Discuss a Connectivity Opportunity
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

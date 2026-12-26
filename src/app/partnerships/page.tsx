import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { EngineeringDisciplinesDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Partnerships — Engineering, Architecture & EPC Collaboration",
  description:
    "VYOMWAY invites collaboration with structural and bridge engineers, civil EPC contractors, architects, MEP specialists, automated mobility providers, and safety consultants.",
  alternates: { canonical: "/partnerships" },
};

const SIX_PARTNER_CATEGORIES = [
  {
    code: "01",
    title: "Structural & Bridge Engineering",
    scope:
      "Design consultants and bridge engineering specialists experienced in steel, composite, and concrete elevated pedestrian structures, long spans, seismic detailing, and proof-checking.",
  },
  {
    code: "02",
    title: "Civil Engineering & EPC Contractors",
    scope:
      "Turnkey civil, bridge, and elevated-structure EPC contractors capable of foundation works, heavy steel fabrication, modular urban erection, and disciplined site execution.",
  },
  {
    code: "03",
    title: "Architecture & Urban Planning",
    scope:
      "Architectural and urban design practices shaping contextual civic aesthetics, solar shading, natural ventilation, station-area integration, and barrier-free pedestrian spaces.",
  },
  {
    code: "04",
    title: "MEP & Building Services",
    scope:
      "Mechanical, electrical, and vertical-transport specialists covering passenger lifts, heavy-duty escalators, travellators, power systems, architectural lighting, and drainage.",
  },
  {
    code: "05",
    title: "Automated Mobility & Transportation Systems",
    scope:
      "Established automated people-mover, guided transit, ropeway, and industrial automation providers able to support technical feasibility studies and compliant system engineering.",
  },
  {
    code: "06",
    title: "Safety, Compliance & Specialist Consultants",
    scope:
      "Independent specialists supporting fire life-safety, universal accessibility codes, geotechnical and utility surveys, traffic impact review, and statutory approval documentation.",
  },
];

const VYOMWAY_ROLE = [
  "Connectivity problem definition and corridor feasibility structuring",
  "Technology-neutral evaluation of infrastructure alternatives",
  "Developer, landowner, and authority interface alignment",
  "Multidisciplinary project coordination and systems integration",
];

const PARTNER_ROLE = [
  "Licensed civil, structural, architectural, and MEP engineering",
  "Precision structural steel, vertical transport, and mobility equipment supply",
  "Civil EPC construction, heavy erection, and site quality control",
  "Testing, statutory commissioning, and lifecycle maintenance support",
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering & Implementation Partnerships"
        headline="Bringing the Right Expertise Together."
        description="Connectivity infrastructure requires multiple engineering disciplines and specialist capabilities. VYOMWAY seeks to work with experienced organisations that can contribute to the planning, design, engineering and implementation of suitable projects."
        imageSrc="/images/structural-engineering.webp"
        imageAlt="Structural engineering detail of bridge steel girders, bolted splice plates, and seismic bearings atop a concrete pier"
        ctaLabel="Explore Partnership Opportunities"
        ctaHref="/contact?orgType=epc_contractor&requirement=engineering_epc_partnership"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />

      {/* Six Categories of Potential Collaborators */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Specialist Collaborator Categories"
              title="Six Disciplines Essential to Delivering Connected Urban Infrastructure."
              description="VYOMWAY invites capability introductions from qualified consultants, EPC contractors, and specialist technology providers across these six domains."
              accentDot
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SIX_PARTNER_CATEGORIES.map((partner) => (
                <div
                  key={partner.code}
                  className="bg-light-grey/70 border border-border-grey p-7 sm:p-8 flex flex-col"
                >
                  <span className="font-mono text-[12px] font-bold text-infra-blue">
                    CATEGORY {partner.code}
                  </span>
                  <h3 className="mt-3 font-heading text-[20px] font-bold text-navy leading-snug">
                    {partner.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.72] text-graphite">
                    {partner.scope}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-8 flex items-start gap-3 border border-border-grey bg-light-grey px-6 py-4 text-[13.5px] leading-relaxed text-graphite">
              <Info
                className="h-5 w-5 text-infra-blue shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-navy">
                  Collaboration Scope Note:
                </strong>{" "}
                The six categories above represent the types of specialist
                organisations VYOMWAY seeks to collaborate with on project
                opportunities — not an existing roster of confirmed or
                contracted partners. Project teams are assembled according to
                site-specific technical and commercial requirements.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Role Clarity & Eight Disciplines Diagram */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow="Collaborative Structure"
              title="Clear Alignment Between Project Integration and Specialist Execution."
            />
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-navy text-white p-8 sm:p-10">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  Solution Development &amp; Coordination
                </p>
                <h3 className="mt-3 font-heading text-[24px] font-bold text-white">
                  VYOMWAY Focus
                </h3>
                <ul className="mt-6 space-y-4">
                  {VYOMWAY_ROLE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-white/85"
                    >
                      <CheckCircle2
                        className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-border-grey p-8 sm:p-10">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Design, Manufacturing &amp; Delivery
                </p>
                <h3 className="mt-3 font-heading text-[24px] font-bold text-navy">
                  Specialist Partner Contribution
                </h3>
                <ul className="mt-6 space-y-4">
                  {PARTNER_ROLE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-graphite"
                    >
                      <CheckCircle2
                        className="h-5 w-5 text-infra-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <EngineeringDisciplinesDiagram />
          </Reveal>
        </div>
      </section>

      {/* Editorial Collaboration Split */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px]">
            <Image
              src="/images/engineering-integration.webp"
              alt="Civil engineers and architects reviewing structural bridge drawings and an elevated walkway model"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Partner Introduction
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                Introduce Your Engineering, Technology, or EPC Capability.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                Share your organisation&apos;s domain expertise, regional
                delivery presence, and technical areas of focus so our project
                team can engage relevant specialists as connectivity
                opportunities develop.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact?orgType=epc_contractor&requirement=engineering_epc_partnership"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  Explore Partnership Opportunities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Partnerships Desk"
        headline="Interested in Collaborating on Urban Connectivity Projects?"
        description="Connect with VYOMWAY to share your firm's engineering, manufacturing, consulting, or EPC capabilities."
        primaryLabel="Discuss Partnership"
        primaryHref="/contact?orgType=epc_contractor&requirement=engineering_epc_partnership"
        secondaryLabel="View Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}

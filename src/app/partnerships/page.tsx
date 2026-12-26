import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { EngineeringDisciplinesDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "VYOMWAY invites collaboration with EPC contractors, bridge builders, structural consultants, architects, vertical transport specialists, automated mobility providers, and safety consultants.",
  alternates: { canonical: "/partnerships" },
};

const PARTNER_CATEGORIES = [
  {
    code: "01",
    title: "EPC contractors",
    scope:
      "Turnkey civil, structural, and multidisciplinary urban infrastructure delivery teams capable of disciplined site execution.",
  },
  {
    code: "02",
    title: "Bridge contractors",
    scope:
      "Specialists in steel, composite, and precast concrete pedestrian bridges and elevated spans over active urban roadways.",
  },
  {
    code: "03",
    title: "Elevated-structure specialists",
    scope:
      "Fabricators and erection teams experienced in modular elevated steelwork, piers, foundations, and constrained urban staging.",
  },
  {
    code: "04",
    title: "Structural engineering consultants",
    scope:
      "Design engineers specialising in seismic resilience, wind dynamics, foundation engineering, and long-span pedestrian or guideway structures.",
  },
  {
    code: "05",
    title: "Architects and urban planners",
    scope:
      "Practices shaping contextual civic design, shading, natural ventilation, station-area integration, and barrier-free public realms.",
  },
  {
    code: "06",
    title: "Mechanical and electrical contractors",
    scope:
      "Specialists in vertical access lifts, heavy-duty escalators, moving walkways, power distribution, lighting, and life-safety systems.",
  },
  {
    code: "07",
    title: "Automated transportation providers",
    scope:
      "Established people-mover and guided transit manufacturers able to support feasibility assessments and compliant system engineering.",
  },
  {
    code: "08",
    title: "Ropeway specialists",
    scope:
      "Aerial and cable-propelled urban mobility engineering specialists for corridors where terrain or right-of-way warrants evaluation.",
  },
  {
    code: "09",
    title: "Industrial automation integrators",
    scope:
      "Controls, signalling, telemetry, access management, and building-management system integration specialists.",
  },
  {
    code: "10",
    title: "Safety and regulatory consultants",
    scope:
      "Independent experts supporting fire life-safety, accessibility compliance, structural proof-checking, and statutory approvals.",
  },
];

const VYOMWAY_ROLE = [
  "Connectivity problem definition and corridor feasibility structuring",
  "Technology-neutral evaluation of infrastructure alternatives",
  "Developer, masterplan, and institutional interface coordination",
  "Multidisciplinary project coordination and systems integration",
];

const PARTNER_ROLE = [
  "Specialist civil, structural, architectural, and M&E engineering",
  "Precision structural steel, glass, and mobility equipment manufacturing",
  "On-site EPC construction, heavy erection, and quality assurance",
  "Testing, statutory commissioning, and lifecycle technical support",
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering & Delivery Ecosystem"
        headline="Bringing the Right Expertise Together to Deliver Better Infrastructure."
        description="Complex urban connectivity requires deep domain capability across structural engineering, architecture, vertical transport, mobility technology, and civil execution. VYOMWAY invites collaboration with specialist firms across the infrastructure value chain."
        imageSrc="/images/structural-engineering.webp"
        imageAlt="Structural engineering close-up of deep-navy bridge steel girders, bolted splice plates, and seismic bearings on a concrete pier"
        ctaLabel="Become an Engineering Partner"
        ctaHref="/contact?category=partnership"
        secondaryLabel="Explore Our Approach"
        secondaryHref="/approach"
      />

      {/* Division of Responsibilities */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Collaborative Model"
              title="Clear Roles Between Systems Integration and Specialist Execution."
              description="VYOMWAY focuses on solution development, project coordination, and systems integration — while specialist partners contribute engineering, manufacturing, construction, and commissioning expertise."
              accentDot
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-navy text-white p-8 sm:p-10">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  Solution Development &amp; Integration
                </p>
                <h3 className="mt-3 font-heading text-[24px] font-bold text-white">
                  VYOMWAY Focus
                </h3>
                <ul className="mt-6 space-y-4">
                  {VYOMWAY_ROLE.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-white/85">
                      <CheckCircle2
                        className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-light-grey border border-border-grey p-8 sm:p-10">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Domain Execution &amp; Delivery
                </p>
                <h3 className="mt-3 font-heading text-[24px] font-bold text-navy">
                  Specialist Partner Contribution
                </h3>
                <ul className="mt-6 space-y-4">
                  {PARTNER_ROLE.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-graphite">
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

          <Reveal delayMs={120}>
            <div className="mt-12">
              <EngineeringDisciplinesDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ten Specialist Partner Categories */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Collaborate With"
              title="Ten Specialist Disciplines We Invite to Partner."
              description="We welcome capability introductions from established engineering firms, contractors, and specialist technology providers interested in collaborating on urban connectivity opportunities."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PARTNER_CATEGORIES.map((partner) => (
                <div
                  key={partner.code}
                  className="bg-white border border-border-grey p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[12px] font-bold text-infra-blue">
                      DISCIPLINE {partner.code}
                    </span>
                    <h3 className="mt-3 font-heading text-[20px] font-bold text-navy">
                      {partner.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-graphite">
                      {partner.scope}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Split Collaboration Section */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[460px]">
            <Image
              src="/images/engineering-integration.webp"
              alt="Civil engineers and architects collaborating around bridge blueprints and an elevated transit model"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Partner Onboarding
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                Share Your Firm&apos;s Engineering &amp; Execution Capabilities.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                As VYOMWAY evaluates urban connectivity projects across metro
                corridors and township developments, we build project-specific
                engineering and delivery teams matched to each site&apos;s
                structural, mechanical, and regulatory needs.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact?category=partnership"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  Become an Engineering Partner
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
        description="Introduce your engineering consultancy, EPC organisation, or specialist technology capability to our partnerships desk."
        primaryLabel="Become an Engineering Partner"
        primaryHref="/contact?category=partnership"
        secondaryLabel="View Our Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}

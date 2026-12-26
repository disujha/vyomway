import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import {
  ConnectivityAssessmentFlowDiagram,
  StakeholderEcosystemDiagram,
  EngineeringDisciplinesDiagram,
} from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Our Approach — Problem-First Infrastructure Project Development",
  description:
    "How VYOMWAY moves from connectivity challenge to implementable urban infrastructure through six disciplined stages, stakeholder coordination, and multidisciplinary engineering integration.",
  alternates: { canonical: "/approach" },
};

const SIX_STAGES_DETAILED = [
  {
    stage: "STAGE 01",
    title: "Discovery",
    summary:
      "Understand the development, connectivity gap, project objectives and stakeholder requirements.",
    deliverables: [
      "Clarify development scale, occupancy phasing, and surrounding transit corridors",
      "Identify key origin–destination pain points and user groups",
      "Align project sponsor priorities and decision milestones",
    ],
  },
  {
    stage: "STAGE 02",
    title: "Site & Connectivity Assessment",
    summary:
      "Evaluate site conditions, possible routes, surrounding infrastructure, pedestrian access and physical constraints.",
    deliverables: [
      "Review intervening arterial roads, railway corridors, drains, and urban blocks",
      "Inspect existing metro station entry points, elevations, and clearances",
      "Map preliminary alignment corridors and land interface boundaries",
    ],
  },
  {
    stage: "STAGE 03",
    title: "Solution Feasibility",
    summary:
      "Assess suitable infrastructure options, including technical feasibility, passenger requirements, indicative cost and implementation considerations.",
    deliverables: [
      "Benchmark elevated walkways, integrated access, hybrid, or guided concepts",
      "Evaluate indicative capital, operating, and long-term maintenance implications",
      "Compare risk profiles, staging feasibility, and realistic implementation timelines",
    ],
  },
  {
    stage: "STAGE 04",
    title: "Engineering Coordination",
    summary:
      "Coordinate relevant structural, architectural, civil, mechanical, electrical and specialist engineering inputs.",
    deliverables: [
      "Integrate structural spans, foundations, vertical transport, and urban architecture",
      "Coordinate safety, fire egress, accessibility, and utility interface studies",
      "Align specialist engineering consultants into a unified technical brief",
    ],
  },
  {
    stage: "STAGE 05",
    title: "Approvals & Implementation Planning",
    summary:
      "Identify relevant landowners, authorities, statutory requirements, approval dependencies, specialist contractors and delivery arrangements.",
    deliverables: [
      "Map statutory clearances, land easements, and transit interface permissions",
      "Structure technical packages for qualified engineering, OEM, and EPC bidders",
      "Define maintenance, operations, and governance responsibilities early",
    ],
  },
  {
    stage: "STAGE 06",
    title: "Project Implementation",
    summary:
      "Coordinate with qualified engineering, technology and EPC partners to support project delivery.",
    deliverables: [
      "Support technical coordination across fabrication, site erection, and systems integration",
      "Track multidisciplinary interfaces between civil structures and M&E access systems",
      "Facilitate structured testing, commissioning, and operational readiness handover",
    ],
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        headline="From Connectivity Challenge to Implementable Infrastructure."
        description="Every location has its own geography, constraints, stakeholders and passenger requirements. We don't start with a product — we start with the connectivity problem."
        imageSrc="/images/engineering-integration.webp"
        imageAlt="Engineering professionals and urban architects reviewing bridge blueprints and an infrastructure site plan"
        ctaLabel="Discuss a Site Assessment"
        ctaHref="/contact"
        secondaryLabel="Explore Solutions"
        secondaryHref="/solutions"
      />

      {/* Core Philosophy Split */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Problem-First Discipline"
                  title="We Don't Start With a Product. We Start With the Connectivity Problem."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite">
                  Urban connectivity initiatives struggle when hardware is
                  chosen before site realities, land boundaries, passenger
                  behaviour, and maintenance obligations are understood.
                </p>
                <p className="mt-4 text-[16px] leading-[1.78] text-graphite">
                  VYOMWAY structures each engagement as an engineering-led
                  project development process — evaluating technical options
                  objectively and coordinating qualified specialist consultants,
                  technology providers, and EPC contractors where required.
                </p>
                <div className="mt-6 border-l-4 border-navy bg-light-grey px-5 py-4 text-[14px] leading-relaxed text-graphite">
                  <strong className="font-semibold text-navy">
                    Transparent Delivery Role:
                  </strong>{" "}
                  VYOMWAY does not claim to independently execute every licensed
                  engineering design, statutory approval, or civil construction
                  package. Qualified specialist consultants and EPC contractors
                  perform licensed design and construction scopes aligned to
                  project requirements.
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grey">
                  <Image
                    src="/images/structural-engineering.webp"
                    alt="Architectural close-up of deep-navy structural steel bridge girders, bolted connections, and concrete pier engineering"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Six-Stage Deep Breakdown */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Project Development Framework"
              title="Six Disciplined Stages From Scoping to Delivery."
              description="A transparent, staged roadmap that helps developers and authorities de-risk technical, land, and commercial decisions before major capital commitments."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SIX_STAGES_DETAILED.map((item) => (
                <div
                  key={item.stage}
                  className="bg-white border border-border-grey p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                      {item.stage}
                    </span>
                    <h3 className="mt-2.5 font-heading text-[21px] font-bold text-navy leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
                      {item.summary}
                    </p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-border-grey space-y-2.5 text-[13.5px] text-graphite">
                    {item.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span
                          className="h-1.5 w-1.5 bg-energy-orange shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-12">
              <ConnectivityAssessmentFlowDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Diagrams 03 & 05: Stakeholder Ecosystem & Eight Engineering Disciplines */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          <Reveal>
            <SectionHeading
              eyebrow="Stakeholder & Engineering Integration"
              title="Aligning Sponsors, Authorities, and Specialist Engineering Disciplines."
              description="Delivering elevated or multimodal urban connectivity requires synchronising landowners, public authorities, design consultants, and execution contractors."
            />
            <div className="mt-10">
              <StakeholderEcosystemDiagram />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <EngineeringDisciplinesDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Start Stage 01"
        headline="Begin With a Structured Connectivity Assessment."
        description="Share your development location and surrounding transport context to explore practical infrastructure options."
        primaryLabel="Discuss a Connectivity Project"
        primaryHref="/contact"
        secondaryLabel="Engineering Partnerships"
        secondaryHref="/partnerships"
      />
    </>
  );
}

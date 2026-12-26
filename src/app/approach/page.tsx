import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import {
  ConnectivityAssessmentDiagram,
  ProjectDevelopmentDiagram,
  EngineeringDisciplinesDiagram,
} from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "VYOMWAY starts with the connectivity problem — assessing site constraints, passenger demand, engineering feasibility, and lifecycle operations before recommending infrastructure.",
  alternates: { canonical: "/approach" },
};

const EIGHT_FACTORS = [
  {
    code: "01",
    title: "Passenger Demand",
    detail:
      "Daily directional movement patterns, peak commuting windows, residential vs. office trip profiles, and future occupancy growth.",
  },
  {
    code: "02",
    title: "Distance",
    detail:
      "Actual station-to-destination walking length and whether assisted horizontal movement or alternative mobility should be assessed.",
  },
  {
    code: "03",
    title: "Land Availability",
    detail:
      "Right-of-way boundaries, pier placement corridors, terminal footprints, and integration within private or municipal land parcels.",
  },
  {
    code: "04",
    title: "Elevation & Grade",
    detail:
      "Metro concourse heights, arterial road vertical clearances, existing flyovers, terrain slopes, and podium entry levels.",
  },
  {
    code: "05",
    title: "Surrounding Infrastructure",
    detail:
      "Underground utilities, stormwater drains, overhead power lines, traffic geometry, and planned civic corridor expansions.",
  },
  {
    code: "06",
    title: "Accessibility",
    detail:
      "Barrier-free design for senior citizens, families with strollers, persons with reduced mobility, and comfortable all-weather transit.",
  },
  {
    code: "07",
    title: "Capital Cost",
    detail:
      "Realistic structural, electromechanical, land interface, and phasing budgets calibrated against long-term development value.",
  },
  {
    code: "08",
    title: "Operations & Maintenance",
    detail:
      "Long-term upkeep of lifts, escalators, glazing, lighting, security, housekeeping, and institutional ownership clarity.",
  },
];

const FOUR_STAGES = [
  {
    step: "Stage 01",
    title: "Understand the connectivity problem",
    body: "Clarify how residents, office commuters, and visitors currently move — and where physical barriers, road crossings, or weather exposure break the journey.",
  },
  {
    step: "Stage 02",
    title: "Evaluate the site",
    body: "Inspect physical, structural, utility, and interface realities across the transit hub, intervening road corridors, and development perimeter.",
  },
  {
    step: "Stage 03",
    title: "Identify the appropriate infrastructure",
    body: "Benchmark elevated walkways, integrated access terminals, moving walkways, or conceptual guided systems without technology bias.",
  },
  {
    step: "Stage 04",
    title: "Coordinate engineering and implementation",
    body: "Align specialist consultants, architects, regulatory workflows, and EPC contractors so the concept translates into a buildable asset.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Methodology"
        headline="We Don't Start With a Product. We Start With the Connectivity Problem."
        description="Every urban corridor presents distinct physical, operational, and institutional realities. VYOMWAY applies disciplined engineering assessment and technology-neutral evaluation before recommending infrastructure."
        imageSrc="/images/engineering-integration.webp"
        imageAlt="Infrastructure engineers and urban architects reviewing bridge blueprints and scale models"
        ctaLabel="Discuss a Site Assessment"
        ctaHref="/contact"
        secondaryLabel="Explore Solutions"
        secondaryHref="/solutions"
      />

      {/* Philosophy Split */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Central Philosophy"
                  title="Different Sites. Different Challenges. One Integrated Approach."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite">
                  Urban connectivity projects frequently stall or underperform
                  when a single equipment type is proposed before understanding
                  the corridor. A skywalk without reliable vertical access goes
                  unused; an over-engineered system for a short walking span
                  creates unnecessary capital and maintenance burden.
                </p>
                <p className="mt-4 text-[16px] leading-[1.78] text-graphite">
                  VYOMWAY works as a solution developer and infrastructure
                  integrator — structuring the right technical pathway first,
                  and then coordinating the specialist consultants, technology
                  providers, and EPC contractors required to deliver it.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                  <Image
                    src="/images/structural-engineering.webp"
                    alt="Close-up architectural photography of structural steel girders, bolted splice plates, seismic bearings, and concrete pier"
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

      {/* Four Core Stages */}
      <section className="bg-navy text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Core Sequence"
              title="Four Disciplined Stages to an Implementable Solution."
              theme="dark"
            />
          </Reveal>
          <Reveal delayMs={80}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15">
              {FOUR_STAGES.map((item) => (
                <div key={item.step} className="bg-navy p-7 sm:p-8">
                  <span className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#79C4EC]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-heading text-[20px] font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-white/75">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eight Site Factors + Assessment Diagram */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Evaluation Criteria"
              title="Eight Factors That Determine the Right Infrastructure."
              description="Before any structural or mobility concept is recommended, each corridor is evaluated systematically across physical, human, and financial parameters."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {EIGHT_FACTORS.map((item) => (
                <div
                  key={item.code}
                  className="bg-white border border-border-grey p-6 sm:p-7"
                >
                  <span className="font-mono text-[12px] font-bold text-infra-blue">
                    {item.code}
                  </span>
                  <h3 className="mt-3 font-heading text-[18px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-graphite">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-12">
              <ConnectivityAssessmentDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Six-Stage Lifecycle & Engineering Disciplines */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          <Reveal>
            <SectionHeading
              eyebrow="Project Execution Structure"
              title="Coordinating Multidisciplinary Expertise Across Six Development Stages."
              description="Connecting a public transit network to a private or civic destination requires synchronized inputs across civil engineering, architecture, vertical transport, safety, and construction partners."
            />
            <div className="mt-10">
              <ProjectDevelopmentDiagram />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <EngineeringDisciplinesDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Early-Stage Feasibility"
        headline="Begin With an Objective Connectivity Assessment."
        description="Engage VYOMWAY during masterplanning, expansion, or transit corridor integration to evaluate practical infrastructure pathways."
        primaryLabel="Discuss a Connectivity Project"
        primaryHref="/contact"
        secondaryLabel="Engineering Partnerships"
        secondaryHref="/partnerships"
      />
    </>
  );
}

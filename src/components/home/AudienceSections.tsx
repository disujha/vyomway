import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SharedInfrastructureVisual } from "@/components/visuals/SharedInfrastructureVisual";
import {
  CommercialOperationsSupportDiagram,
  SharedInfrastructureSimpleModel,
} from "@/components/visuals/SharedInfrastructureModelDiagram";

const CONNECTIVITY_PROBLEMS = [
  {
    index: "01",
    title: "Disconnected developments",
    detail:
      "Residential and commercial buildings sit close to metro stations on the map yet remain separated from direct pedestrian entry.",
  },
  {
    index: "02",
    title: "Difficult pedestrian crossings and detours",
    detail:
      "Busy multi-lane arterial roads and fenced medians force indirect walks that deter daily public-transit use.",
  },
  {
    index: "03",
    title: "Inadequate direct and step-free station access",
    detail:
      "Broken footpaths, missing weather shelter, and unassisted level changes make station approaches difficult for commuters of all ages.",
  },
];

const VYOMWAY_PROCESS_STAGES = [
  {
    step: "01",
    phase: "IDENTIFY",
    title: "Identify Opportunities",
    summary:
      "Screen metro corridors and surrounding residential and commercial catchments to pinpoint where shared access infrastructure can bridge everyday walking gaps.",
    imageSrc: "/images/vw-process-identify.webp",
    imageAlt:
      "Elevated aerial view of an urban metro station surrounded by residential towers, commercial buildings, and arterial avenues illustrating connectivity assessment",
    caption: "Illustrative aerial context",
  },
  {
    step: "02",
    phase: "STRUCTURE",
    title: "Structure Collaborative Projects",
    summary:
      "Convene neighbouring property owners, architects, and engineers to align site concepts, shared participation frameworks, and approval pathways.",
    imageSrc: "/images/vw-process-structure.webp",
    imageAlt:
      "Urban planners, engineers, and property stakeholders reviewing architectural site plans and a physical connectivity model around a studio table",
    caption: "Illustrative planning workshop",
  },
  {
    step: "03",
    phase: "DEVELOP",
    title: "Develop Infrastructure",
    summary:
      "Coordinate licensed engineering design, statutory clearances, fabrication, and qualified EPC construction with disciplined urban safety supervision.",
    imageSrc: "/images/vw-process-develop.webp",
    imageAlt:
      "Illustrative urban construction scene showing a modular steel pedestrian walkway segment being hoisted onto concrete piers under engineering supervision beside a metro corridor",
    caption: "Illustrative construction activity",
  },
  {
    step: "04",
    phase: "MANAGE",
    title: "Manage Operations",
    summary:
      "Coordinate ongoing structural inspections, lift uptime monitoring, lighting, drainage, and housekeeping so completed connections stay dependable.",
    imageSrc: "/images/metrolink/smart-monitoring.webp",
    imageAlt:
      "Field-mounted weatherproof structural monitoring enclosure, conduit, recessed soffit LED lighting, and security camera installed along an operational pedestrian walkway girder",
    caption: "Illustrative operational monitoring hardware",
  },
];

const SOLUTION_CATEGORIES = [
  {
    number: "01",
    title: "Pedestrian Foot Overbridges",
    description:
      "Grade-separated arterial crossings with glazed lifts and covered stair cores where busy roads divide neighbourhoods from stations.",
    imageSrc: "/images/metrolink/model-urban.webp",
    imageAlt:
      "Concept visualisation of a contemporary pedestrian foot overbridge crossing a multi-lane urban arterial road with glazed lift cores",
    href: "/solutions#fobs",
    caption: "Concept visualisation",
  },
  {
    number: "02",
    title: "Building-Integrated Connections",
    description:
      "Direct elevated corridors linking residential podiums and commercial towers cleanly into metro station concourses.",
    imageSrc: "/images/vw-solutions-building-link.webp",
    imageAlt:
      "Concept visualisation of a residential and commercial building podium linked directly to an elevated metro station through a covered walkway",
    href: "/solutions#building-links",
    caption: "Concept visualisation",
  },
  {
    number: "03",
    title: "Covered Pedestrian Walkways",
    description:
      "Monsoon-ready, naturally ventilated walkways offering continuous rain shelter, shade, and clear evening illumination.",
    imageSrc: "/images/metrolink/interior-perspective.webp",
    imageAlt:
      "Concept visualisation of a bright, naturally ventilated covered pedestrian walkway with open-sided perforated screens and tactile paving",
    href: "/solutions#covered-walkways",
    caption: "Concept visualisation",
  },
  {
    number: "04",
    title: "Integrated Urban Pedestrian Connections",
    description:
      "Coordinated street plazas, step-free vertical access cores, and elevated links uniting multiple plots with public transit.",
    imageSrc: "/images/vw-solutions-pedestrian-corridor.webp",
    imageAlt:
      "Illustrative architectural rendering of an integrated urban pedestrian corridor connecting tree-lined plazas, mixed-use towers, and elevated metro transit",
    href: "/solutions#urban-corridors",
    caption: "Illustrative architectural rendering",
  },
];

const OPERATIONS_CAPABILITIES = [
  "Infrastructure inspections",
  "Housekeeping and cleaning",
  "Lighting and electrical maintenance",
  "Lift availability",
  "Drainage and monsoon preparedness",
  "Structural condition monitoring",
];

/**
 * SECTION 2 — THE MISSING LINK IN URBAN MOBILITY (White)
 */
export function ConnectivityProblemSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                The Urban Accessibility Gap
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                The Missing Link in Urban Mobility.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-[17px] sm:text-[18.5px] leading-[1.62] text-graphite max-w-[600px]">
                Metro networks are expanding, but the connection between
                stations and surrounding buildings is often incomplete.
                Pedestrians still face busy roads, detours and inadequate access
                infrastructure.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Documentary Photograph + Adjoining Editable Route Diagram */}
        <Reveal delayMs={60}>
          <div className="border border-border-grey bg-light-grey/40 overflow-hidden">
            <figure>
              <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-light-grey">
                <Image
                  src="/images/vw-home-urban-connectivity.webp"
                  alt="Documentary-style Indian metropolitan street view showing commuters on narrow conventional footpaths separated from an elevated metro station by a wide busy arterial road"
                  fill
                  sizes="(max-width: 1380px) 100vw, 1380px"
                  className="object-cover object-center"
                />

                {/* Editable Pedestrian-Route Gap Overlay (Desktop & Tablet, external to photograph) */}
                <svg
                  viewBox="0 0 1000 476"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="hidden md:block absolute inset-0 h-full w-full pointer-events-none"
                >
                  {/* Interrupted pedestrian path from building edge across arterial road to station */}
                  <path
                    d="M 175 348 Q 375 390 568 242"
                    fill="none"
                    stroke="#F58220"
                    strokeWidth="3.2"
                    strokeDasharray="9 7"
                  />
                  {/* Building edge node */}
                  <circle
                    cx="175"
                    cy="348"
                    r="6.5"
                    fill="#082B55"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  {/* Road barrier marker */}
                  <circle
                    cx="392"
                    cy="340"
                    r="6.5"
                    fill="#F58220"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  {/* Metro station node */}
                  <circle
                    cx="568"
                    cy="242"
                    r="6.5"
                    fill="#1E6B52"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </svg>

                <div className="hidden md:block absolute inset-0 pointer-events-none">
                  <div className="absolute left-[11%] bottom-[29%] bg-[#051D3B]/90 border border-white/25 px-3 py-1.5 text-white shadow-md">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#79C4EC] block">
                      Origin
                    </span>
                    <span className="font-heading text-[12.5px] font-bold">
                      Adjacent Buildings
                    </span>
                  </div>

                  <div className="absolute left-[33%] bottom-[13%] bg-[#051D3B]/92 border border-energy-orange px-3 py-1.5 text-white shadow-md">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-energy-orange block">
                      Access Barrier
                    </span>
                    <span className="font-heading text-[12.5px] font-bold">
                      Busy Arterial Road &amp; Detour
                    </span>
                  </div>

                  <div className="absolute left-[54%] top-[33%] bg-urban-green/95 border border-white/30 px-3 py-1.5 text-white shadow-md">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/80 block">
                      Destination
                    </span>
                    <span className="font-heading text-[12.5px] font-bold">
                      Metro Station
                    </span>
                  </div>
                </div>

                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/90">
                  Illustrative metropolitan street context
                </span>
              </div>
            </figure>

            {/* Editable HTML/SVG Explanatory Route Diagram (External to the photo) */}
            <div className="bg-white border-t border-border-grey px-5 sm:px-8 py-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-steel-grey shrink-0">
                  Typical Everyday Friction
                </span>
                <ol className="flex flex-wrap items-center gap-2 sm:gap-3 text-[13px] sm:text-[13.5px]">
                  <li className="border border-navy/25 bg-light-grey px-3 py-1.5 font-heading font-bold text-navy">
                    Building
                  </li>
                  <li className="text-steel-grey font-mono" aria-hidden="true">
                    &rarr;
                  </li>
                  <li className="border border-border-grey bg-white px-3 py-1.5 text-graphite font-medium">
                    Existing pedestrian route
                  </li>
                  <li className="text-energy-orange font-mono font-bold" aria-hidden="true">
                    &rarr;
                  </li>
                  <li className="border border-energy-orange/60 bg-[#FFF8F1] px-3 py-1.5 font-semibold text-navy">
                    Road or access obstruction
                  </li>
                  <li className="text-steel-grey font-mono" aria-hidden="true">
                    &rarr;
                  </li>
                  <li className="bg-navy px-3 py-1.5 font-heading font-bold text-white">
                    Metro station
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Clear, Concise Problem Statements */}
        <Reveal delayMs={95}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 border-t border-border-grey">
            {CONNECTIVITY_PROBLEMS.map((item) => (
              <div key={item.index} className="space-y-2.5">
                <span className="font-mono text-[11.5px] font-semibold text-energy-orange">
                  {item.index}
                </span>
                <h3 className="font-heading text-[21px] sm:text-[23px] font-bold leading-[1.2] text-navy">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.62] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 3 — BETTER METRO ACCESS. BUILT TOGETHER. (Light Grey)
 */
export function SharedInfrastructureSection() {
  return (
    <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                Shared Metro Access Infrastructure
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                Better Metro Access. Built Together.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1 space-y-3">
              <p className="text-[17px] leading-[1.62] text-graphite max-w-[600px]">
                A single pedestrian connection can serve multiple neighbouring
                developments — allowing property owners to distribute investment
                and deliver wider public transit access.
              </p>
              <Link
                href="/developers#shared-model"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors"
              >
                Explore the developer participation model
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Signature Large Isometric Architectural Visual */}
        <Reveal delayMs={60}>
          <SharedInfrastructureVisual />
        </Reveal>

        {/* Streamlined 3-Step Process + Two Distinct Financial Stages */}
        <Reveal delayMs={95}>
          <SharedInfrastructureSimpleModel />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 4 — FROM CONNECTIVITY OPPORTUNITY TO MANAGED INFRASTRUCTURE (White)
 */
export function VyomwayProcessSection() {
  return (
    <section
      id="vyomway-process"
      className="bg-white py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                The VYOMWAY Approach
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                From Connectivity Opportunity to Managed Infrastructure.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.62] text-graphite">
                VYOMWAY coordinates each stage of a metro-access project — from
                identifying high-value gaps to structuring stakeholder
                agreements, delivering the link, and managing operations.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Coherent 4-Stage Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VYOMWAY_PROCESS_STAGES.map((stage, idx) => (
            <Reveal key={stage.phase} delayMs={idx * 45}>
              <article className="border border-border-grey bg-light-grey/35 h-full flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                  <Image
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-navy px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                    {stage.step} &middot; {stage.phase}
                  </span>
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    {stage.caption}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-2 flex-1">
                  <h3 className="font-heading text-[24px] font-bold leading-snug tracking-[-0.02em] text-navy">
                    {stage.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-graphite">
                    {stage.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 5 — DIFFERENT PLACES. DIFFERENT CONNECTIONS. (Light Grey)
 * Includes the compact site-first engineering spotlight linking to MetroLink.
 */
export function SolutionsEditorialSection() {
  return (
    <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[780px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Metro Access Solutions
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                Different Places. Different Connections.
              </h2>
              <p className="mt-3.5 text-[16.5px] leading-[1.62] text-graphite max-w-[620px]">
                Every site has distinct road barriers, building frontages, and
                pedestrian flows. We evaluate multiple physical typologies
                before recommending a structure.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              View all solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Four Consistent 16:10 Architectural Solution Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTION_CATEGORIES.map((sol, idx) => (
            <Reveal key={sol.number} delayMs={idx * 45}>
              <article className="bg-white border border-border-grey h-full flex flex-col overflow-hidden group">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                  <Image
                    src={sol.imageSrc}
                    alt={sol.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    {sol.caption}
                  </span>
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-heading text-[23px] font-bold leading-snug text-navy">
                        {sol.title}
                      </h3>
                      <span className="font-mono text-[11.5px] text-steel-grey shrink-0">
                        {sol.number}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.62] text-graphite">
                      {sol.description}
                    </p>
                  </div>
                  <Link
                    href={sol.href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-infra-blue transition-colors"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Compact Engineering Capability Spotlight (Relocates detailed modular content to /metrolink) */}
        <Reveal delayMs={80}>
          <div className="bg-white border border-border-grey border-l-4 border-l-navy p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-4 relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  src="/images/metrolink/hero-exterior.webp"
                  alt="Concept visualisation of VYOMWAY MetroLink elevated pedestrian reference architecture connecting a metro station and adjacent development"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-[#051D3B]/84 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/90">
                  Reference concept ML-01
                </span>
              </div>

              <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-urban-green font-semibold">
                    Engineering Capability Spotlight
                  </p>
                  <h3 className="font-heading text-[24px] sm:text-[28px] font-bold leading-[1.15] text-navy">
                    Engineered Around the Site. Designed for Long-Term Use.
                  </h3>
                  <p className="text-[15px] leading-[1.62] text-graphite">
                    Each connection is developed around its location, structural
                    requirements, pedestrian demand, accessibility and operating
                    conditions.
                  </p>
                </div>

                <Link
                  href="/metrolink"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors shrink-0 self-start sm:self-center"
                >
                  Explore MetroLink
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 6 — COMMERCIAL OPPORTUNITIES AND LONG-TERM OPERATIONS (Dark Navy)
 * Consolidates commercial revenue potential and lifecycle operations into one
 * coherent section: "Built to Connect. Planned to Sustain."
 */
export function CommercialAndOperationsSection() {
  return (
    <section className="bg-navy text-white py-20 lg:py-28 border-b border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                Commercial Potential &amp; Lifecycle Care
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-white">
                Built to Connect. Planned to Sustain.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-[17px] leading-[1.62] text-white/84 max-w-[600px]">
                Good infrastructure must work beyond the day of commissioning.
                VYOMWAY considers commercial opportunities, operating costs and
                long-term maintenance as part of the project from the beginning.
              </p>
            </div>
          </div>
        </Reveal>

        {/* A. Advertising & B. Retail Opportunities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal delayMs={45}>
            <article className="border border-white/15 bg-navy-dark h-full flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/vw-commercial-advertising.webp"
                  alt="Concept visualisation of an elevated covered pedestrian walkway with professionally recessed advertising panels and a clean digital display frame keeping pedestrian flow unobstructed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation
                </span>
              </div>
              <div className="p-6 sm:p-7 space-y-2 flex-1">
                <h3 className="font-heading text-[23px] font-bold text-white">
                  Advertising Opportunities
                </h3>
                <p className="text-[15px] leading-[1.65] text-white/80">
                  Suitable advertising inventory may generate supplementary
                  income to support infrastructure operations, subject to
                  applicable permissions.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={80}>
            <article className="border border-white/15 bg-navy-dark h-full flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/integrated-access-terminal.webp"
                  alt="Concept visualisation of a spacious covered metro pedestrian landing interface with unobstructed movement and perimeter space suited to permitted retail units"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation
                </span>
              </div>
              <div className="p-6 sm:p-7 space-y-2 flex-1">
                <h3 className="font-heading text-[23px] font-bold text-white">
                  Retail Opportunities
                </h3>
                <p className="text-[15px] leading-[1.65] text-white/80">
                  Where permitted and spatially suitable, commercial spaces may
                  provide an additional source of operating revenue without
                  obstructing accessible movement.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* C. Long-Term Operations Split Visual + Capabilities */}
        <Reveal delayMs={95}>
          <div className="border border-white/15 bg-navy-dark p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-7 relative aspect-[16/10] sm:aspect-auto sm:min-h-[250px] overflow-hidden border border-white/12">
                  <Image
                    src="/images/vw-operations-maintained-asset.webp"
                    alt="Illustrative architectural rendering of a spotless, well-maintained elevated covered pedestrian walkway with glazed passenger lift core, clean tactile paving, and integrated lighting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-[#051D3B]/86 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/90">
                    Walkway &amp; lift upkeep
                  </span>
                </div>
                <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[250px] overflow-hidden border border-white/12">
                  <Image
                    src="/images/metrolink/coastal-durability.webp"
                    alt="Close-up engineering view of protective-coated structural steel girders, bolted splice plates, and elastomeric bearings designed for inspection and coastal durability"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-[#051D3B]/86 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/90">
                    Structural inspection
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8CD9BE]">
                    Long-Term Operations &amp; VYOMWAY INSIGHT
                  </p>
                  <h3 className="font-heading text-[24px] sm:text-[28px] font-bold text-white leading-snug">
                    Planned for reliable daily operation.
                  </h3>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-[14px] text-white/85">
                  {OPERATIONS_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 bg-[#4FB592] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/metrolink#vyomway-insight"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#8CD9BE] hover:text-white transition-colors"
                >
                  Inspect VYOMWAY INSIGHT monitoring concept
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* D. Simple Financial Relationship Diagram */}
        <Reveal delayMs={110}>
          <CommercialOperationsSupportDiagram variant="dark" />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 7 — WHO WE WORK WITH (White)
 * Consolidates Developers and Public Authorities into one balanced section.
 */
export function WhoWeWorkWithSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Who We Work With
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                Built Together. Connecting the Urban Ecosystem.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.62] text-graphite">
                VYOMWAY brings together the property owners, developers and
                public infrastructure stakeholders needed to create better metro
                access.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel 1 — For Developers */}
          <Reveal delayMs={45}>
            <article className="border border-border-grey bg-light-grey/40 h-full flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  src="/images/vw-developers-building-access.webp"
                  alt="Concept visualisation of a residential and commercial tower connected directly via an elevated pedestrian walkway to an urban metro station"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 bg-navy px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                  Property Owners &amp; Developers
                </span>
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation
                </span>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-heading text-[26px] sm:text-[30px] font-bold leading-tight text-navy">
                    For Developers
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-graphite">
                    Explore how your development could participate in a shared
                    metro-access project, benefiting from improved pedestrian
                    connectivity without necessarily bearing the entire
                    infrastructure investment alone.
                  </p>
                </div>

                <div>
                  <Link
                    href="/developers"
                    className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors"
                  >
                    For Developers
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Panel 2 — For Public Authorities */}
          <Reveal delayMs={80}>
            <article className="border border-border-grey bg-light-grey/40 h-full flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  src="/images/metrolink/aerial-view.webp"
                  alt="Aerial architectural visualisation of a metro station integrated with surrounding developments and road corridors through coordinated elevated pedestrian links"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 bg-urban-green px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                  Metro Agencies &amp; Municipal Bodies
                </span>
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Illustrative architectural rendering
                </span>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-heading text-[26px] sm:text-[30px] font-bold leading-tight text-navy">
                    For Public Authorities
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-graphite">
                    Explore collaborative approaches to pedestrian
                    infrastructure that connect surrounding developments to
                    public transit through coordinated planning and long-term
                    management.
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/public-authorities"
                    className="inline-flex items-center gap-2 border border-navy px-6 py-3.5 text-[14.5px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
                  >
                    For Public Authorities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <p className="font-mono text-[10.5px] text-steel-grey">
                    Independent private initiative — all proposals remain
                    subject to statutory review and approval.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 9 — FINAL CTA (Dark Navy)
 */
export function FinalClosingSection() {
  return (
    <section className="relative bg-navy-dark text-white overflow-hidden">
      <div className="relative py-20 lg:py-26">
        <Image
          src="/images/vw-solutions-pedestrian-corridor.webp"
          alt="Illustrative architectural rendering of an integrated urban pedestrian corridor linking developments and metro transit"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051D3B]/95 via-[#051D3B]/88 to-[#051D3B]/78"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-[780px] space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
              VYOMWAY &mdash; METRO ACCESS INFRASTRUCTURE
            </p>
            <h2 className="font-heading text-[36px] sm:text-[52px] lg:text-[64px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
              Let&apos;s Explore a Better Connection to the Metro.
            </h2>
            <p className="text-[17.5px] sm:text-[18.5px] leading-[1.6] text-white/85 max-w-[620px]">
              Whether you represent a development, a group of neighbouring
              properties or a public infrastructure agency, VYOMWAY can help
              explore the opportunity.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-8 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-2.5 border border-white/50 px-7 py-4 text-[15px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
              >
                Explore Opportunities
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

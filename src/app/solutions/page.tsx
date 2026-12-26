import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SolutionSelectionDiagram } from "@/components/diagrams/TechnicalDiagrams";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";

export const metadata: Metadata = {
  title: "Solutions — Elevated Walkways, Integrated Access & Urban Mobility",
  description:
    "Explore VYOMWAY urban connectivity infrastructure options: elevated pedestrian walkways and skywalks, integrated access infrastructure, exploratory automated passenger systems, and custom connectivity.",
  alternates: { canonical: "/solutions" },
};

const SOLUTIONS_DETAILED = [
  {
    id: "elevated-walkways",
    code: "SOLUTION 01",
    category: "Elevated Walkways & Skywalks",
    headline: "Direct, Weather-Protected Pedestrian Corridors Above Surface Barriers.",
    summary:
      "Elevated pedestrian connections linking metro stations, residential developments, commercial destinations and important urban facilities — addressing arterial roads, rail lines, and fragmented street crossings.",
    image: "/images/elevated-walkway.webp",
    alt: "Photorealistic Indian urban elevated steel-and-glass covered pedestrian walkway over a city avenue",
    capabilities: [
      "Pedestrian bridges spanning arterial roads and rail or drain corridors",
      "Covered elevated walkways designed for Indian heat and monsoon protection",
      "Skywalks aligned with metro concourses and development podiums",
      "Interconnected pedestrian corridors linking adjacent parcels",
      "Accessible entry and exit points integrated with vertical transport",
      "Structural and architectural integration suited to the surrounding urban fabric",
    ],
    contactHref: "/contact?requirement=elevated_walkway_skywalk",
    bg: "bg-white",
    conceptualNote: null,
  },
  {
    id: "integrated-access",
    code: "SOLUTION 02",
    category: "Integrated Access Infrastructure",
    headline: "Complete Access Environments Across Levels and Transit Interfaces.",
    summary:
      "Complete access environments that make movement between different levels and transport facilities more convenient — resolving the vertical transitions and circulation pinch points that often determine whether a corridor is actually used.",
    image: "/images/integrated-access-terminal.webp",
    alt: "Modern Indian transport access terminal with passenger lifts, escalators, travellator corridor, and sunlit steel trusses",
    capabilities: [
      "Passenger lifts engineered for barrier-free daily commuter movement",
      "Heavy-duty escalators sized for peak transit transfer periods",
      "Covered travellators supporting longer horizontal pedestrian spans",
      "Sheltered pedestrian corridors with daylighting and ventilation",
      "Passenger access terminals bridging street, concourse, and township entries",
      "Integrated circulation infrastructure, wayfinding, and maintenance access",
    ],
    contactHref: "/contact?requirement=integrated_access_infrastructure",
    bg: "bg-light-grey border-y border-border-grey",
    conceptualNote: null,
  },
  {
    id: "automated-systems",
    code: "SOLUTION 03",
    category: "Automated Passenger Systems",
    headline: "Evaluating Dedicated Guided Mobility Where Walking Alone Falls Short.",
    summary:
      "Exploring advanced passenger transportation solutions for locations where conventional pedestrian infrastructure may not adequately address the connectivity requirement — such as extended distances, grade constraints, or multi-stop township corridors.",
    image: "/images/automated-passenger-system.webp",
    alt: "Realistic architectural engineering visualisation of an elevated guided passenger cabin system connecting a metro station and residential township",
    capabilities: [
      "Automated passenger movement concepts aligned to corridor demand",
      "Dedicated elevated guideway systems evaluated for narrow urban footprints",
      "Specialised passenger cabins with controlled station boarding",
      "Automated transport integration coordinated with specialist OEMs",
      "Advanced mobility infrastructure assessed against capital, O&M, and safety criteria",
    ],
    contactHref: "/contact?requirement=automated_passenger_system",
    bg: "bg-white",
    conceptualNote:
      "Solution-Development & Status Notice: VYOMWAY presents automated passenger transportation as a solution-development and technology integration category. VYOMWAY does not manufacture, own, or claim a proprietary certified or commercially operational automated cabin system. Any consideration depends strictly on site-level technical and economic feasibility, qualified technology partners, and statutory regulatory approvals.",
  },
  {
    id: "custom-infrastructure",
    code: "SOLUTION 04",
    category: "Custom Connectivity Infrastructure",
    headline: "Site-Specific Infrastructure Around Complex Urban Geometry.",
    summary:
      "Site-specific infrastructure solutions developed around the geography, passenger movement, engineering constraints and requirements of each project — combining structural, pedestrian, and vertical access elements into one coherent layout.",
    image: "/images/urban-infrastructure-future.webp",
    alt: "Integrated Indian urban district combining transit station access, multi-level skywalks, and landscaped plazas",
    capabilities: [
      "Hybrid pedestrian and passenger infrastructure tailored to corridor length",
      "Specialised elevated connections navigating flyovers, drains, or dense utilities",
      "Complex site connectivity spanning phased multi-parcel developments",
      "Integration with existing transport infrastructure and municipal streetscapes",
    ],
    contactHref: "/contact?requirement=custom_infrastructure",
    bg: "bg-light-grey border-y border-border-grey",
    conceptualNote: null,
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Connectivity Solutions"
        headline="Different Connectivity Challenges. Different Infrastructure Solutions."
        description="No single infrastructure model works for every site. VYOMWAY evaluates the connectivity requirement, physical barriers, and lifecycle realities before developing an appropriate solution."
        imageSrc="/images/elevated-walkway.webp"
        imageAlt="Modern elevated covered steel-and-glass pedestrian walkway over an Indian city boulevard"
        ctaLabel="Discuss a Connectivity Project"
        ctaHref="/contact"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />

      {/* Anchor Strip */}
      <div className="bg-white border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-4 flex flex-wrap items-center gap-x-8 gap-y-2 text-[13.5px] font-semibold">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-graphite">
            Jump to:
          </span>
          {SOLUTIONS_DETAILED.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-navy hover:text-infra-blue transition-colors"
            >
              {item.code}: {item.category}
            </a>
          ))}
        </div>
      </div>

      {/* Four Detailed Solution Sections */}
      {SOLUTIONS_DETAILED.map((sol, idx) => {
        const isImageLeft = idx % 2 === 0;
        return (
          <section
            id={sol.id}
            key={sol.id}
            className={`${sol.bg} py-20 lg:py-28 scroll-mt-20`}
          >
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div
                    className={`lg:col-span-6 ${
                      isImageLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5 border border-border-grey">
                      <Image
                        src={sol.image}
                        alt={sol.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isImageLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em]">
                      <span className="text-infra-blue">{sol.code}</span>
                      <span
                        className="h-[1px] w-6 bg-border-grey"
                        aria-hidden="true"
                      />
                      <span className="text-graphite">{sol.category}</span>
                    </div>

                    <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.16] text-navy">
                      {sol.headline}
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.75] text-graphite">
                      {sol.summary}
                    </p>

                    <div className="mt-7 border-t border-border-grey pt-6">
                      <h3 className="font-heading text-[12.5px] font-bold uppercase tracking-[0.14em] text-navy">
                        Infrastructure Scope &amp; Capabilities
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {sol.capabilities.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[15px] text-graphite"
                          >
                            <Check
                              className="h-4 w-4 text-infra-blue shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {sol.conceptualNote && (
                      <div className="mt-7 flex items-start gap-3 border border-energy-orange/45 bg-light-grey p-5 text-[13.5px] leading-relaxed text-graphite">
                        <Info
                          className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>{sol.conceptualNote}</p>
                      </div>
                    )}

                    <div className="mt-8">
                      <Link
                        href={sol.contactHref}
                        className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                      >
                        Discuss This Solution for Your Site
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Solution Comparison Framework & Selection Diagram */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Solution Comparison Framework"
              title="Choosing the Right Connectivity Approach."
              description="Final infrastructure selection is always governed by site geometry, passenger requirements, technical feasibility, approvals, and lifecycle cost — never by a predetermined product."
            />
          </Reveal>
          <Reveal delayMs={80}>
            <SolutionComparisonFramework />
          </Reveal>
          <Reveal delayMs={120}>
            <SolutionSelectionDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Feasibility Discussion"
        headline="Evaluating Connectivity Options Around Your Development?"
        description="Share your corridor context and project stage to explore which infrastructure approach is technically and commercially suited to your site."
        primaryLabel="Discuss a Connectivity Project"
        primaryHref="/contact"
        secondaryLabel="For Developers"
        secondaryHref="/developers"
      />
    </>
  );
}

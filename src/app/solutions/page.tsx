import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SolutionComparisonDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore VYOMWAY urban connectivity infrastructure pathways: elevated pedestrian walkways, integrated access terminals, conceptual automated passenger systems, and custom urban connectivity.",
  alternates: { canonical: "/solutions" },
};

const SOLUTIONS_DETAILED = [
  {
    id: "elevated-walkways",
    code: "SOLUTION 01",
    category: "Elevated Walkways & Skywalks",
    headline: "Better pedestrian connections. Better urban access.",
    summary:
      "Covered pedestrian bridges and elevated skywalks bridge the physical gap between metro concourses, transport hubs, residential townships, and commercial districts — separating daily foot traffic safely from arterial road corridors.",
    image: "/images/elevated-walkway.webp",
    alt: "Modern elevated steel-and-glass covered pedestrian walkway bridge over an Indian city boulevard",
    scope: [
      "Covered steel, composite, or architectural concrete pedestrian spans",
      "Weather protection against intense heat, glare, and monsoon rainfall",
      "Universal barrier-free access with lifts, escalators, and gentle gradients",
      "Natural ventilation, daylighting, lighting, and clear passive surveillance",
      "Direct interface planning with metro station concourses and development podiums",
    ],
    bg: "bg-white",
    conceptualNote: null,
  },
  {
    id: "integrated-access",
    code: "SOLUTION 02",
    category: "Integrated Access Infrastructure",
    headline: "Making every part of the journey easier.",
    summary:
      "A connectivity corridor is only as effortless as its entry, transition, and vertical circulation points. Integrated access infrastructure combines terminal spaces, vertical transport, and assisted horizontal movement into one cohesive commuter experience.",
    image: "/images/integrated-access-terminal.webp",
    alt: "Sunlit modern passenger access terminal featuring glass lifts, parallel escalators, and a covered moving walkway",
    scope: [
      "Arrival terminals and sheltered commuter transfer pavilions",
      "High-reliability lifts and escalators sized for everyday urban usage",
      "Covered moving walkways for longer pedestrian spans",
      "Clear passenger circulation, wayfinding zones, and tactile accessibility",
      "Coordinated electrical, life-safety, and maintenance access planning",
    ],
    bg: "bg-light-grey border-y border-border-grey",
    conceptualNote: null,
  },
  {
    id: "automated-systems",
    code: "SOLUTION 03",
    category: "Automated Passenger Systems",
    headline: "Exploring the next generation of urban connections.",
    summary:
      "Where corridor distances, elevation changes, or site constraints extend beyond comfortable walking distances, elevated guided passenger mobility and automated cabin transportation may offer a structured alternative worth evaluating.",
    image: "/images/automated-passenger-system.webp",
    alt: "Conceptual elevated automated passenger cabin on a compact guideway linking a metro station and residential township",
    scope: [
      "Conceptual evaluation of compact automated passenger cabins on elevated guideways",
      "Controlled platform boarding and compact terminal footprint planning",
      "Intelligent routing and scheduled or on-demand operating concepts",
      "Integration studies with specialist international transit technology providers",
      "Safety, reliability, lifecycle cost, and statutory approval pathway screening",
    ],
    bg: "bg-white",
    conceptualNote:
      "Feasibility & Status Notice: Automated passenger cabin systems and elevated guided mobility concepts presented by VYOMWAY are exploratory solution pathways — they are not currently manufactured, certified, or operating under VYOMWAY. Any deployment is strictly subject to site-specific feasibility, specialist technology partnerships, engineering verification, and statutory regulatory approvals.",
  },
  {
    id: "custom-infrastructure",
    code: "SOLUTION 04",
    category: "Custom Connectivity Infrastructure",
    headline: "When the site demands a different solution.",
    summary:
      "Dense urban corridors rarely conform to standard templates. Where multi-level junctions, phased township expansions, narrow rights-of-way, or topography create unusual constraints, VYOMWAY structures bespoke connectivity solutions tailored to the site.",
    image: "/images/urban-infrastructure-future.webp",
    alt: "Integrated urban transit district with multi-level covered skywalks and landscaped pedestrian plazas",
    scope: [
      "Hybrid pedestrian and assisted-mobility corridors for phased masterplans",
      "Multi-parcel connectivity linking residential, retail, and commercial zones",
      "Complex span geometry navigating existing flyovers, drains, or utilities",
      "Phased capital deployment aligned with township occupancy milestones",
      "Coordinated architectural integration with surrounding development identity",
    ],
    bg: "bg-light-grey border-y border-border-grey",
    conceptualNote: null,
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Connectivity Solutions"
        headline="Practical Infrastructure Matched to Real Urban Conditions."
        description="From elevated covered pedestrian walkways and integrated access terminals to exploratory automated passenger concepts and bespoke site connectivity — VYOMWAY starts with the site problem, not a pre-packaged product."
        imageSrc="/images/elevated-walkway.webp"
        imageAlt="Modern elevated covered steel-and-glass pedestrian bridge in an Indian metropolitan corridor"
        ctaLabel="Discuss a Connectivity Project"
        ctaHref="/contact"
        secondaryLabel="Explore Our Approach"
        secondaryHref="/approach"
      />

      {/* Quick Anchor Bar */}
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
          <section id={sol.id} key={sol.id} className={`${sol.bg} py-20 lg:py-28 scroll-mt-20`}>
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div
                    className={`lg:col-span-6 ${
                      isImageLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5">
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
                      <span className="h-[1px] w-6 bg-border-grey" aria-hidden="true" />
                      <span className="text-graphite">{sol.category}</span>
                    </div>

                    <h2 className="mt-4 font-heading text-[28px] sm:text-[36px] font-bold leading-[1.16] text-navy">
                      {sol.headline}
                    </h2>

                    <p className="mt-5 text-[16px] leading-[1.75] text-graphite">
                      {sol.summary}
                    </p>

                    <div className="mt-7 border-t border-border-grey pt-6">
                      <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-navy">
                        Key Planning &amp; Infrastructure Elements
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {sol.scope.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-[15px] text-graphite">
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
                      <div className="mt-7 flex items-start gap-3 border border-energy-orange/40 bg-light-grey p-5 text-[13.5px] leading-relaxed text-graphite">
                        <Info
                          className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>{sol.conceptualNote}</p>
                      </div>
                    )}

                    <div className="mt-8">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                      >
                        Evaluate This Solution for Your Site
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

      {/* Technical Comparison Diagram */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Comparative Evaluation"
              title="Selecting Between Pedestrian and Guided Mobility Pathways."
              description="Our role is to evaluate which connectivity architecture fits your corridor objectively — balancing passenger experience, land footprint, capital structure, regulatory clarity, and long-term operations."
            />
          </Reveal>
          <Reveal delayMs={80}>
            <div className="mt-10">
              <SolutionComparisonDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Solution Feasibility"
        headline="Not Sure Which Infrastructure Fits Your Site?"
        description="Share your corridor location and development context. We help evaluate the practical options before design commitments are made."
        primaryLabel="Discuss a Connectivity Project"
        primaryHref="/contact"
        secondaryLabel="For Developers"
        secondaryHref="/developers"
      />
    </>
  );
}

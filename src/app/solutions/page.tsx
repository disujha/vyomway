import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";
import { SolutionSelectionDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Solutions — Connectivity Infrastructure & Passenger Transport Systems",
  description:
    "VYOMWAY's technology-neutral solutions catalogue across Connectivity Infrastructure, Passenger Transport Systems (automated cabins, ropeways & guided transport), and Integrated Project Solutions.",
  alternates: { canonical: "/solutions" },
};

const SOLUTION_GROUPS = [
  {
    groupIndex: "GROUP 01",
    groupName: "Connectivity Infrastructure",
    groupLead:
      "Grade-separated pedestrian corridors and complete vertical access environments connecting developments with transit hubs and urban destinations.",
    items: [
      {
        id: "elevated-walkways",
        code: "01",
        title: "Elevated Walkways & Skywalks",
        summary:
          "Covered elevated pedestrian bridges and skywalks bridging arterial roads, railway boundaries, drains, and congested surface intersections.",
        image: "/images/elevated-walkway.webp",
        alt: "Conceptual scenario of a modern steel-and-glass covered elevated pedestrian walkway over an Indian city boulevard",
        capabilities: [
          "Pedestrian bridges and covered elevated walkways designed for Indian heat and monsoon conditions",
          "Direct structural alignment with metro concourses and development arrival plazas",
          "Accessible entry cores with integrated lighting, shading, and passive ventilation",
          "Architectural integration tailored to surrounding urban and township contexts",
        ],
        contactHref: "/contact?requirement=elevated_walkway_skywalk",
        notice: null,
      },
      {
        id: "integrated-access",
        code: "02",
        title: "Integrated Access Infrastructure",
        summary:
          "Complete access environments reconciling street, concourse, and podium elevation changes through dependable vertical and horizontal circulation.",
        image: "/images/integrated-access-terminal.webp",
        alt: "Conceptual scenario of a sunlit modern passenger access terminal with glass lifts, escalators, and covered moving walkway",
        capabilities: [
          "Passenger lifts, heavy-duty escalators, and covered travellators",
          "Sheltered passenger access terminals and transfer pavilions",
          "Barrier-free circulation for senior citizens, families, and daily commuters",
          "Coordinated MEP, power backup, life-safety, and maintenance access planning",
        ],
        contactHref: "/contact?requirement=integrated_access_infrastructure",
        notice: null,
      },
    ],
  },
  {
    groupIndex: "GROUP 02",
    groupName: "Passenger Transport Systems",
    groupLead:
      "Specialised passenger movement pathways evaluated objectively where corridor length, grade separation, or demand warrant looking beyond walking infrastructure.",
    items: [
      {
        id: "automated-systems",
        code: "03",
        title: "Automated Passenger Systems",
        summary:
          "Site-specific evaluation of dedicated elevated guideway and automated passenger cabin systems for longer urban, township, or campus connections.",
        image: "/images/automated-passenger-system.webp",
        alt: "Conceptual scenario of an elevated guided passenger cabin moving along a steel-and-concrete guideway",
        capabilities: [
          "Dedicated elevated guideway concepts for constrained corridors",
          "Controlled boarding stations and scheduled or on-demand routing concepts",
          "Technical and commercial benchmarking with specialist transit OEMs",
          "Safety, lifecycle operating cost, and regulatory pathway screening",
        ],
        contactHref: "/contact?requirement=automated_passenger_system",
        notice:
          "VYOMWAY is technology-neutral and does not manufacture or claim to own a certified automated passenger transport system. Any consideration is strictly subject to site feasibility, specialist technology partnerships, and regulatory approvals.",
      },
      {
        id: "ropeways-guided",
        code: "04",
        title: "Ropeways & Specialised Guided Transport",
        summary:
          "Where site conditions, passenger requirements and operating economics justify it, we evaluate specialised passenger transportation systems including automated cabins, guided transport and ropeway-based connections.",
        image: "/images/township-connectivity.webp",
        alt: "Conceptual aerial scenario of a master-planned residential township linked across an arterial corridor to rapid transit",
        capabilities: [
          "Aerial ropeway and cable-propelled urban connection feasibility screening",
          "Specialised guided passenger transport evaluation for terrain, waterway, or long-span barriers",
          "Comparison of structural footprint, right-of-way requirements, and O&M profiles",
          "Coordination with qualified international ropeway and guided-transit specialists",
        ],
        contactHref: "/contact?requirement=automated_passenger_system",
        notice:
          "All ropeway and specialised guided transport concepts are evaluated strictly through independent feasibility studies alongside qualified specialist manufacturers and regulatory authorities.",
      },
    ],
  },
  {
    groupIndex: "GROUP 03",
    groupName: "Integrated Project Solutions",
    groupLead:
      "Bespoke connectivity architectures combining multiple infrastructure elements around complex urban geography and phased property development.",
    items: [
      {
        id: "custom-infrastructure",
        code: "05",
        title: "Hybrid and Custom Connectivity Infrastructure",
        summary:
          "Site-specific combinations of elevated walkways, vertical access cores, and specialised passenger systems structured around complex multi-parcel sites and phased masterplans.",
        image: "/images/urban-infrastructure-future.webp",
        alt: "Conceptual scenario of an integrated Indian urban district combining transit access, multi-level skywalks, and landscaped plazas",
        capabilities: [
          "Hybrid pedestrian and assisted-mobility layouts for multi-phase townships",
          "Complex span engineering navigating existing flyovers, rail lines, and drains",
          "Multi-parcel connectivity linking residential, commercial, and retail zones",
          "Phased implementation sequencing aligned with development delivery milestones",
        ],
        contactHref: "/contact?requirement=custom_infrastructure",
        notice: null,
      },
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions Catalogue"
        headline="Technology-Neutral Solutions Matched to Each Site."
        description="VYOMWAY develops the project requirement first—evaluating elevated walkways, integrated access systems, automated passenger transport, ropeways, and hybrid infrastructure objectively around real site conditions."
        imageSrc="/images/elevated-walkway.webp"
        imageAlt="Conceptual scenario of an elevated covered steel-and-glass pedestrian bridge over an Indian city boulevard"
        ctaLabel="Discuss Your Connectivity Project"
        ctaHref="/contact"
        secondaryLabel="Compare Solutions"
        secondaryHref="/compare-solutions"
      />

      {/* Catalogue Quick Index */}
      <div className="bg-white border-b border-border-grey">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-4 flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-medium">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite/70">
            Catalogue:
          </span>
          <a href="#elevated-walkways" className="text-navy hover:text-infra-blue">
            Walkways &amp; Skywalks
          </a>
          <a href="#integrated-access" className="text-navy hover:text-infra-blue">
            Integrated Access
          </a>
          <a href="#automated-systems" className="text-navy hover:text-infra-blue">
            Automated Passenger Systems
          </a>
          <a href="#ropeways-guided" className="text-navy hover:text-infra-blue">
            Ropeways &amp; Guided Transport
          </a>
          <a href="#custom-infrastructure" className="text-navy hover:text-infra-blue">
            Hybrid &amp; Custom
          </a>
        </div>
      </div>

      {/* Grouped Solutions Catalogue */}
      {SOLUTION_GROUPS.map((group, groupIdx) => (
        <section
          key={group.groupIndex}
          className={`${
            groupIdx % 2 === 1
              ? "bg-light-grey border-y border-border-grey"
              : "bg-white"
          } py-20 lg:py-24`}
        >
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <Reveal>
              <div className="pb-12 border-b border-border-grey grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                    {group.groupIndex}
                  </p>
                  <h2 className="mt-2 font-heading text-[30px] sm:text-[36px] font-bold text-navy leading-tight">
                    {group.groupName}
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[16px] leading-[1.7] text-graphite">
                    {group.groupLead}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="divide-y divide-border-grey">
              {group.items.map((item, idx) => {
                const imageLeft = idx % 2 === 0;
                return (
                  <Reveal key={item.id}>
                    <article
                      id={item.id}
                      className="py-14 lg:py-16 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
                    >
                      <div
                        className={`lg:col-span-6 ${
                          imageLeft ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <figure>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5">
                            <Image
                              src={item.image}
                              alt={item.alt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.07em] text-graphite/70">
                            Conceptual scenario — Illustrative, not a completed
                            VYOMWAY project
                          </figcaption>
                        </figure>
                      </div>

                      <div
                        className={`lg:col-span-6 ${
                          imageLeft ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <span className="font-mono text-[12px] font-semibold text-infra-blue">
                          SOLUTION {item.code}
                        </span>
                        <h3 className="mt-2 font-heading text-[26px] sm:text-[30px] font-bold text-navy leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-[16px] leading-[1.75] text-graphite">
                          {item.summary}
                        </p>

                        <ul className="mt-6 space-y-2.5 border-t border-border-grey pt-5">
                          {item.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2.5 text-[15.5px] text-graphite"
                            >
                              <Check
                                className="h-4 w-4 text-infra-blue shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>

                        {item.notice && (
                          <div className="mt-6 flex items-start gap-3 border-l-2 border-navy bg-light-grey p-4 text-[14px] leading-relaxed text-graphite">
                            <Info
                              className="h-4 w-4 text-navy shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <p>{item.notice}</p>
                          </div>
                        )}

                        <div className="mt-7">
                          <Link
                            href={item.contactHref}
                            className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
                          >
                            Evaluate This Pathway for Your Site
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Comparison Matrix & Decision Flow */}
      <section className="bg-light-grey border-t border-border-grey py-20 lg:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-12">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                Solution Comparison
              </p>
              <h2 className="mt-2 font-heading text-[32px] sm:text-[38px] font-bold text-navy leading-tight">
                Choosing the Right Connectivity Approach.
              </h2>
            </div>
          </Reveal>
          <Reveal delayMs={70}>
            <SolutionComparisonFramework />
          </Reveal>
          <Reveal delayMs={100}>
            <SolutionSelectionDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Project Enquiry"
        headline="Have a Connectivity Challenge Around Your Development?"
        description="Share your development location and the connectivity challenge you are considering. We can begin by understanding the site and identifying whether a dedicated infrastructure solution is worth exploring."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact"
        secondaryLabel="For Developers"
        secondaryHref="/developers"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";
import { SolutionSelectionDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Metro Access Solutions — FOBs, Building Links & Pedestrian Corridors",
  description:
    "VYOMWAY evaluates site-appropriate metro access infrastructure — from elevated foot overbridges and building-integrated connections to covered pedestrian walkways, step-free access systems, and integrated urban corridors.",
  keywords: [
    "metro access infrastructure",
    "elevated foot overbridges",
    "building-to-metro connectivity",
    "covered pedestrian walkways",
    "step-free metro access",
    "integrated pedestrian connections",
  ],
  alternates: { canonical: "/solutions" },
};

const SOLUTIONS = [
  {
    id: "fobs",
    code: "01",
    title: "Elevated Foot Overbridges",
    image: "/images/metrolink/model-urban.webp",
    imageAlt:
      "Concept visualisation of a contemporary elevated pedestrian foot overbridge integrated with an Indian urban metro station and spanning a wide multi-lane arterial highway",
    problem:
      "High-speed multi-lane arterial roads, expressways, or rail corridors physically sever residential neighbourhoods and office clusters from adjacent metro stations, creating unsafe surface crossings and long detours.",
    suitable:
      "Station precincts separated from high-density developments by wide carriageways where signalised at-grade crossings cannot safely or continuously serve peak pedestrian flows.",
    engineering:
      "Clear vehicular headroom envelopes, pier placement avoiding underground utilities, modular steel erection windows to reduce road disruption, and coastal corrosion protection.",
    accessibility:
      "Paired glazed passenger lifts and covered staircases with tactile guidance strips, anti-skid decking, continuous dual handrails, and clear sightlines at both landings.",
    maintenance:
      "Preventive lift AMC contracts, concealed roof gutter clearing before monsoon, protective coating inspections, luminaire upkeep, and structured housekeeping.",
  },
  {
    id: "building-links",
    legacyId: "direct-metro",
    code: "02",
    title: "Building-Integrated Metro Connections",
    image: "/images/vw-solutions-building-link.webp",
    imageAlt:
      "Concept visualisation of a residential and commercial building podium directly connected to an elevated metro station via a covered pedestrian corridor",
    problem:
      "Developments sitting directly beside or opposite a metro station lose everyday transit convenience when commuters must descend to busy service roads, walk around compound walls, and climb back up to the concourse.",
    suitable:
      "Commercial towers, residential podiums, and mixed-use developments adjacent to or across a single carriageway from an operational, under-construction, or planned metro station.",
    engineering:
      "Structural movement joints separating building and bridge frames, station concourse tie-in load verification, security shutter and turnstile demarcation, and fire-egress compliance.",
    accessibility:
      "Level concourse-to-podium alignment eliminating unnecessary grade changes, wide barrier-free entry doors, emergency lighting, and intuitive wayfinding.",
    maintenance:
      "Clear interface demarcation between building facility management and shared corridor operations covering glazing cleaning, joint checks, lighting, and security coordination.",
  },
  {
    id: "covered-walkways",
    legacyId: "covered-links",
    code: "03",
    title: "Covered Pedestrian Walkways",
    image: "/images/metrolink/interior-perspective.webp",
    imageAlt:
      "Concept visualisation of a modern weather-protected elevated pedestrian walkway featuring natural daylighting strips, open-sided perforated side screens, and comfortable circulation",
    problem:
      "Intense summer heat and heavy seasonal monsoon rain deter commuters from walking even short distances between nearby buildings and metro stations.",
    suitable:
      "Elevated skywalk spans or at-grade setback corridors serving sustained daily footfall where thermal comfort, cross-ventilation, and continuous rain shelter are decisive.",
    engineering:
      "Lightweight curved roof framing with natural daylighting strips, open-sided perforated aluminium screens balancing rain deflection with airflow, and controlled stormwater downpipes.",
    accessibility:
      "Unobstructed walking widths, continuous tactile paving, slip-resistant stone or aggregate decks, comfortable handrail heights, and even dusk-to-dawn LED lighting.",
    maintenance:
      "Replaceable modular facade panels, washable anti-skid flooring, pre-monsoon drainage flushing, and periodic electrical and luminaire driver checks.",
  },
  {
    id: "station-links",
    legacyId: "elevated-links",
    code: "04",
    title: "Station-to-Development Links",
    image: "/images/metrolink/podium-interface.webp",
    imageAlt:
      "Concept visualisation of a station-to-development pedestrian link integrating a metro station concourse cleanly with nearby mixed-use buildings",
    problem:
      "Multi-building precincts and business parks near a metro station often face fragmented approaches where each plot attempts an isolated exit without coordinated circulation.",
    suitable:
      "Shared infrastructure opportunities where a single elevated concourse link can branch cleanly to serve two or more neighbouring residential or commercial developments.",
    engineering:
      "Early interface coordination with metro rail operators on unpaid concourse connectivity, modular branching structural geometry, and phased tie-in provisions for neighbouring plots.",
    accessibility:
      "Step-free horizontal continuity from station concourse to participating building lobbies alongside public street-level vertical access cores where required by authorities.",
    maintenance:
      "Contracted multi-owner operations governance distributing upkeep across participating developments, supplemented where separately permitted by commercial media or landing interfaces.",
  },
  {
    id: "step-free",
    code: "05",
    title: "Step-Free Access Systems",
    image: "/images/metrolink/vertical-lift.webp",
    imageAlt:
      "Concept visualisation of an integrated glazed vertical passenger lift tower and barrier-free street plaza connecting ground level to an elevated metro-access walkway",
    problem:
      "Conventional stair-only foot overbridges exclude senior citizens, wheelchair users, parents with strollers, and travellers with luggage, forcing vulnerable pedestrians onto busy roads.",
    suitable:
      "Every grade-separated metro-access node and urban level-change interface where universal public accessibility is an essential design requirement.",
    engineering:
      "Glazed weather-sealed structural steel lift shafts for passive security, heavy-duty public-rated elevators, standby power/rescue systems, and gentle ramp geometry where footprint allows.",
    accessibility:
      "Full barrier-free compliance from street footpath to elevated deck — wide landings, braille/audible lift controls, tactile warning tiles, and sheltered waiting zones.",
    maintenance:
      "Real-time lift availability telemetry, rapid-response elevator AMC agreements, daily glass and cab housekeeping, and scheduled safety interlock testing.",
  },
  {
    id: "urban-corridors",
    legacyId: "skywalks",
    code: "06",
    title: "Integrated Urban Pedestrian Corridors",
    image: "/images/vw-solutions-pedestrian-corridor.webp",
    imageAlt:
      "Illustrative architectural rendering of an integrated urban pedestrian corridor linking landscaped public spaces, mixed-use developments, and elevated metro transit infrastructure",
    problem:
      "Dense transit precincts suffer when streetscapes, public plazas, private setbacks, and elevated metro links are planned separately without continuous pedestrian legibility.",
    suitable:
      "Multi-block station districts, townships, and redevelopment corridors where combining shaded street-level plazas with selective elevated spans creates a cohesive walking network.",
    engineering:
      "Integrated urban design combining streetscape drainage, tree preservation, utility corridors, raised pedestrian crossings, lighting, and elevated modular structures where barriers demand them.",
    accessibility:
      "Continuous kerb-free footpaths, shaded seating pockets, clear multimodal wayfinding, and safe separation between pedestrian movement and vehicular drop-off zones.",
    maintenance:
      "Coordinated precinct-level operations covering street lighting, landscaping, paving repairs, lift uptime, security monitoring, and shared stakeholder reporting.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* Architectural Image-Led Hero */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[500px] sm:min-h-[560px] flex items-end">
          <Image
            src="/images/vw-solutions-pedestrian-corridor.webp"
            alt="Illustrative architectural rendering of an integrated urban pedestrian corridor linking public spaces, mixed-use developments, and elevated metro transit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/90 via-[#051B38]/60 to-[#051B38]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/94 via-[#051B38]/55 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
              Metro Access Infrastructure Solutions
            </p>
            <h1 className="font-heading text-[40px] sm:text-[56px] lg:text-[72px] font-extrabold leading-[1.01] tracking-[-0.035em] text-white max-w-4xl">
              The Right Connection for Every Urban Site.
            </h1>
            <p className="text-[18px] sm:text-[19.5px] leading-[1.6] text-white/86 max-w-3xl">
              VYOMWAY does not sell one standard bridge for every plot. We
              evaluate local road barriers, building frontages, concourse
              levels, accessibility needs, and lifecycle upkeep before shaping
              the right metro-access solution.
            </p>
            <div className="pt-4 border-t border-white/18 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/78">
              {SOLUTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="hover:text-[#8CD9BE] transition-colors"
                >
                  {s.code} {s.title.split(" ")[0]}
                </a>
              ))}
              <a
                href="#compare"
                className="text-energy-orange hover:text-white transition-colors"
              >
                Compare Pathways &darr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Non-Structural / Site-First Principle Banner */}
      <section
        id="at-grade-note"
        className="bg-white border-b border-border-grey py-10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="border-l-4 border-energy-orange bg-light-grey p-6 flex flex-col md:flex-row md:items-start gap-4">
            <AlertTriangle
              className="h-6 w-6 text-energy-orange shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                An Elevated Structure Is Not Always the Right Answer
              </h2>
              <p className="text-[14.5px] leading-relaxed text-graphite">
                Foot overbridges and skywalks carry meaningful structural cost,
                landing footprint, vertical-transport maintenance, and
                multi-agency approvals. Where pedestrian gaps can be solved
                better through{" "}
                <strong className="text-navy">
                  upgraded footpaths, shaded at-grade corridors, or safer
                  signalised crossings
                </strong>
                , we state that plainly during opportunity screening. Where an
                elevated structure is justified, explore our modular engineering
                platform,{" "}
                <Link
                  href="/metrolink"
                  className="font-semibold text-navy underline decoration-urban-green underline-offset-4 hover:text-infra-blue transition-colors"
                >
                  VYOMWAY MetroLink
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Image-Led Solution Showcases */}
      <section className="bg-light-grey py-18 lg:py-26">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          {SOLUTIONS.map((sol, idx) => (
            <article
              key={sol.id}
              id={sol.id}
              className="bg-white border border-border-grey overflow-hidden scroll-mt-24"
            >
              {sol.legacyId && (
                <span id={sol.legacyId} className="sr-only" aria-hidden="true" />
              )}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Large Architectural Image Column (Alternating editorial rhythm) */}
                <div
                  className={`lg:col-span-6 flex flex-col bg-navy border-b lg:border-b-0 border-border-grey ${
                    idx % 2 === 1
                      ? "lg:order-2 lg:border-l"
                      : "lg:border-r"
                  }`}
                >
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[460px] w-full overflow-hidden">
                    <Image
                      src={sol.image}
                      alt={sol.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <span className="absolute top-4 left-4 bg-navy/92 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                      Solution {sol.code}
                    </span>
                    <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                      Concept visualisation
                    </span>
                  </div>
                  <p className="px-5 py-2.5 text-[11px] font-mono text-steel-grey border-t border-border-grey bg-white shrink-0">
                    Illustrative architectural rendering &mdash; subject to site
                    survey, licensed engineering design, and statutory
                    approvals.
                  </p>
                </div>

                {/* Structured 5-Factor Technical & Operational Specification Column */}
                <div
                  className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-6 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                      Typology {sol.code}
                    </span>
                    <h2 className="mt-1.5 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-navy">
                      {sol.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                    <div className="bg-light-grey/60 border border-border-grey p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy font-semibold">
                        Problem Addressed
                      </p>
                      <p className="mt-1.5 leading-relaxed text-graphite">
                        {sol.problem}
                      </p>
                    </div>
                    <div className="bg-light-grey/60 border border-border-grey p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-infra-blue font-semibold">
                        Where It May Be Suitable
                      </p>
                      <p className="mt-1.5 leading-relaxed text-graphite">
                        {sol.suitable}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-border-grey border-t border-border-grey text-[14px]">
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-4 font-heading font-bold text-navy">
                        Engineering Considerations
                      </dt>
                      <dd className="sm:col-span-8 text-graphite leading-relaxed">
                        {sol.engineering}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-4 font-heading font-bold text-navy">
                        Accessibility Requirements
                      </dt>
                      <dd className="sm:col-span-8 text-graphite leading-relaxed">
                        {sol.accessibility}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-4 font-heading font-bold text-navy">
                        Maintenance Considerations
                      </dt>
                      <dd className="sm:col-span-8 text-graphite leading-relaxed">
                        {sol.maintenance}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-1 flex flex-wrap items-center gap-6">
                    <Link
                      href="/developers#developer-enquiry"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-energy-orange transition-colors"
                    >
                      Assess suitability for your corridor
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/metrolink"
                      className="text-[13.5px] font-medium text-infra-blue hover:text-navy transition-colors"
                    >
                      Inspect MetroLink ML-01 platform &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Objective Pathway Comparison Framework */}
      <section
        id="compare"
        className="bg-white border-t border-border-grey py-18 lg:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Compare Infrastructure Pathways"
              title="Choosing the Right Connection Without Product Bias."
              description="Suitability depends on walking distance, arterial barriers, neighbouring development density, right-of-way space, station geometry, statutory approvals, and long-term maintenance capacity."
            />
          </Reveal>

          <Reveal delayMs={60}>
            <SolutionComparisonFramework />
          </Reveal>

          <Reveal delayMs={90}>
            <SolutionSelectionDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Next Step"
        headline="Unsure Which Metro Access Solution Fits Your Corridor?"
        description="Start with an opportunity screening and site walkthrough to evaluate at-grade, building-linked, covered, and elevated alternatives against real site and statutory conditions."
        primaryLabel="Discuss a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Shared Developer Model"
        secondaryHref="/developers"
      />
    </>
  );
}

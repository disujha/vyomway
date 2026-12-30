import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";
import { SolutionSelectionDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Connectivity Solutions — FOBs, Skywalks & Direct Metro Access",
  description:
    "Explore Metro pedestrian connectivity solutions for private developments: direct Metro links, Foot Over Bridges (FOBs), skywalks, covered walkways, elevated connections, and integrated development access.",
  alternates: { canonical: "/solutions" },
};

const SOLUTIONS = [
  {
    id: "direct-metro",
    code: "A",
    title: "Direct Metro Connectivity",
    image: "/images/hero-urban-connectivity.webp",
    problem:
      "Commercial towers, retail centres, and mixed-use developments adjacent to a Metro station often lose pedestrian convenience when commuters must exit to congested streets, cross service roads, and re-enter at ground level.",
    appropriate:
      "Properties immediately adjoining or across a single carriageway from an operational, under-construction, or planned Metro station where concourse-level or direct entry integration is physically viable.",
    constraints: [
      "Existing station concourse structural capacity and fare-gate geometry",
      "Property boundary setback, podium floor elevation, and public vs private access control",
      "Underground utilities, stormwater drains, and fire-tender movement clearances",
    ],
    dependencies: [
      "Metro rail authority / operator interface review and direct-connectivity policy terms",
      "Licensed structural engineering assessment for station tie-in loads and movement joints",
      "Municipal building-plan and fire-egress compliance review",
    ],
  },
  {
    id: "fobs",
    code: "B",
    title: "Foot Over Bridges (FOBs)",
    image: "/images/elevated-walkway.webp",
    problem:
      "High-speed arterial highways, expressways, or railway lines physically sever developments from nearby Metro stations, creating dangerous surface crossings and long detours.",
    appropriate:
      "Sites separated from a Metro station by a major arterial road or linear barrier where at-grade signalised crossing cannot deliver safe, continuous pedestrian movement.",
    constraints: [
      "Required vertical road clearance, span length, and intermediate pier placement",
      "Available landing footprint on both public right-of-way and private property edges",
      "Stair, lift, and ramp space required for barrier-free universal accessibility",
    ],
    dependencies: [
      "Road-owning agency (municipal corporation, PWD, MSRDC, or urban authority) right-of-way NOC",
      "Traffic police temporary construction staging and clearance approvals",
      "Licensed bridge/structural design, geotechnical investigation, and proof checking",
    ],
  },
  {
    id: "skywalks",
    code: "C",
    title: "Skywalks",
    image: "/images/township-connectivity.webp",
    problem:
      "Multi-block commercial districts and high-density station precincts often suffer from broken footpaths, encroached margins, and severe monsoon and heat exposure along longer walking links.",
    appropriate:
      "Corridors linking a Metro hub with multiple adjoining commercial buildings, business parks, or a multi-phase township where sustained pedestrian volume justifies a sheltered elevated corridor.",
    constraints: [
      "Visual impact, daylighting, and adjacent façade privacy clearances",
      "Multiple land-parcel interfaces, utility corridors, and vertical access spacing",
      "Long-term operations, housekeeping, lighting, security, and lift maintenance governance",
    ],
    dependencies: [
      "Urban development authority and municipal corridor clearances",
      "Multi-stakeholder land/easement agreements where crossing third-party frontages",
      "Structural, architectural, MEP, and pedestrian circulation engineering coordination",
    ],
  },
  {
    id: "covered-links",
    code: "D",
    title: "Covered Pedestrian Links",
    image: "/images/integrated-access-terminal.webp",
    problem:
      "Even where walking distance is short and no major highway divides the site, intense summer heat and heavy monsoon rain deter daily office workers and visitors from walking to the Metro.",
    appropriate:
      "Short-to-medium links along private setbacks, internal campus roads, or permitted public edges where weather protection and safe continuous paving solve the core barrier without a heavy bridge structure.",
    constraints: [
      "Setback rules, emergency vehicle clearance heights, and tree preservation",
      "Drainage runoff management and continuous lighting/CCTV coverage",
      "Clear delineation between private campus edges and municipal footpath right-of-way",
    ],
    dependencies: [
      "Municipal setback and architectural canopy permissions where applicable",
      "Coordinated landscape, drainage, lighting, and accessibility design",
      "Traffic calming or raised table crossings where crossing internal/service driveways",
    ],
  },
  {
    id: "elevated-links",
    code: "E",
    title: "Elevated Pedestrian Connections",
    image: "/images/engineering-integration.webp",
    problem:
      "Complex urban grade differences, elevated podium levels, or multi-level transit interchanges force pedestrians up and down multiple stair flights between station and lobby.",
    appropriate:
      "Sites where matching concourse and podium elevations eliminates repeated grade changes and where structural feasibility, span geometry, and commercial economics genuinely justify elevated construction.",
    constraints: [
      "Differential foundation settlement between existing buildings and new structural supports",
      "Seismic and wind load separation joints at building and station interfaces",
      "Lifecycle capital, lift/escalator reliability, and structural inspection obligations",
    ],
    dependencies: [
      "Independent licensed structural engineer and geotechnical specialist sign-off",
      "Metro authority and municipal structural stability / NOC clearances",
      "Appointed bridge/civil EPC contractor and independent safety audit",
    ],
  },
  {
    id: "integrated-access",
    code: "F",
    title: "Integrated Pedestrian Access for New Developments",
    image: "/images/structural-engineering.webp",
    problem:
      "Retrofitting a Metro connection into a completed building is substantially harder and more expensive than planning structural provisions, arrival plazas, and vertical cores during masterplanning.",
    appropriate:
      "New commercial developments, IT parks, mixed-use projects, and redevelopment plots near operational or upcoming Metro stations while design and statutory plans are still flexible.",
    constraints: [
      "Coordinating Metro authority station alignment schedules with developer tower phasing",
      "Reserving structural knock-out panels, lobby circulation, and accessible lift capacity early",
      "Balancing public commuter flow with private building security and access turnstiles",
    ],
    dependencies: [
      "Early coordination between project architect, structural consultant, and traffic planner",
      "Alignment with local DCPR / urban development rules and Metro direct-access policies",
      "Phased commissioning plan synced with building occupation and Metro opening dates",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Connectivity Solutions"
        headline="Practical Pedestrian Connections Around Metro Infrastructure."
        description="Every site has different geometry, road barriers, building levels, and authority boundaries. We evaluate direct Metro links, FOBs, skywalks, covered walkways, and at-grade options objectively before recommending a structural path."
        imageSrc="/images/elevated-walkway.webp"
        imageAlt="Illustrative preliminary concept of a covered elevated pedestrian skywalk linking a commercial corridor with Metro infrastructure"
      />

      {/* Non-Structural / At-Grade Principle Banner */}
      <section
        id="at-grade-note"
        className="bg-white border-b border-border-grey py-10"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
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
                Foot over bridges and skywalks involve meaningful structural
                cost, landing constraints, vertical-transport maintenance, and
                multi-agency approvals. Where pedestrian barriers can be solved
                more effectively through{" "}
                <strong className="text-navy">
                  at-grade footpath continuity, shaded walkways, upgraded
                  signalised crossings, or redesigned internal site circulation
                </strong>
                , we say so plainly during screening and feasibility. Where
                site conditions genuinely justify a grade-separated elevated
                link, explore our flagship modular concept,{" "}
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

      {/* Six Solution Categories */}
      <section className="bg-light-grey py-16 lg:py-24">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
          {SOLUTIONS.map((sol) => (
            <article
              key={sol.id}
              id={sol.id}
              className="bg-white border border-border-grey overflow-hidden scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 flex flex-col bg-navy border-b lg:border-b-0 lg:border-r border-border-grey">
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden">
                    <Image
                      src={sol.image}
                      alt={`Illustrative preliminary concept of ${sol.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <p className="px-4 py-2.5 text-[11px] text-graphite border-t border-border-grey bg-white shrink-0">
                    Illustrative preliminary concept — subject to site survey,
                    engineering assessment and statutory approvals.
                  </p>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                      Category {sol.code}
                    </span>
                    <h2 className="mt-1 font-heading text-[24px] font-bold text-navy">
                      {sol.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                    <div className="bg-light-grey/50 border border-border-grey p-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-navy font-semibold">
                        Problem It May Solve
                      </p>
                      <p className="mt-1.5 leading-relaxed text-graphite">
                        {sol.problem}
                      </p>
                    </div>
                    <div className="bg-light-grey/50 border border-border-grey p-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue font-semibold">
                        When It May Be Appropriate
                      </p>
                      <p className="mt-1.5 leading-relaxed text-graphite">
                        {sol.appropriate}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1 text-[13.5px]">
                    <div>
                      <h3 className="font-heading font-bold text-navy">
                        Important Site Constraints
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-graphite list-disc pl-4">
                        {sol.constraints.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-navy">
                        Engineering &amp; Authority Dependencies
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-graphite list-disc pl-4">
                        {sol.dependencies.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy hover:text-infra-blue"
                    >
                      Discuss suitability for your development
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Objective Pathway Comparison (Consolidated from /compare-solutions) */}
      <section
        id="compare"
        className="bg-white border-t border-border-grey py-18 lg:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Compare Infrastructure Pathways"
              title="Choosing the Right Connection Without Product Bias."
              description="No single structure fits every site. Suitability depends on distance, road barriers, passenger demand, right-of-way space, station geometry, approvals, and long-term maintenance."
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
        headline="Unsure Which Connectivity Option Fits Your Site?"
        description="Start with an introductory discussion or preliminary site assessment to evaluate at-grade, covered, and elevated alternatives against real physical and statutory constraints."
        primaryLabel="Discuss a Project"
        primaryHref="/contact"
        secondaryLabel="How Projects Proceed"
        secondaryHref="/developers#process"
      />
    </>
  );
}

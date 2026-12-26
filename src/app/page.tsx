import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  Building2,
  Handshake,
  ShieldCheck,
  Clock3,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import {
  PassengerJourneyDiagram,
  ConnectivityAssessmentDiagram,
  ProjectDevelopmentDiagram,
} from "@/components/diagrams/TechnicalDiagrams";

const ASSESSMENT_FACTORS = [
  "Passenger demand",
  "Distance",
  "Land availability",
  "Elevation",
  "Surrounding infrastructure",
  "Accessibility",
  "Capital cost",
  "Operations and maintenance",
];

const APPROACH_STAGES = [
  {
    number: "01",
    title: "Understand the connectivity problem",
    body: "Clarify origin–destination patterns, commuter profiles, transit interfaces, and development objectives before evaluating hardware.",
  },
  {
    number: "02",
    title: "Evaluate the site",
    body: "Examine physical corridor geometry, roadways, utilities, elevation differences, land parcels, and surrounding urban fabric.",
  },
  {
    number: "03",
    title: "Identify the appropriate infrastructure",
    body: "Compare pedestrian, vertical access, moving walkway, and conceptual guided mobility options objectively against technical and commercial realities.",
  },
  {
    number: "04",
    title: "Coordinate engineering and implementation",
    body: "Bring together structural consultants, architects, specialist system providers, authorities, and EPC contractors toward an implementable build.",
  },
];

const SOLUTION_CATEGORIES = [
  {
    code: "SOLUTION 01",
    label: "ELEVATED WALKWAYS",
    headline: "Better pedestrian connections. Better urban access.",
    body: "Grade-separated covered pedestrian bridges and skywalks designed to provide sheltered, direct, and barrier-free access across congested urban corridors — integrated with lifts, escalators, natural daylighting, and weather protection.",
    image: "/images/elevated-walkway.webp",
    alt: "Modern elevated covered steel-and-glass pedestrian walkway spanning an Indian urban boulevard",
    href: "/solutions#elevated-walkways",
    isConceptual: false,
  },
  {
    code: "SOLUTION 02",
    label: "INTEGRATED ACCESS INFRASTRUCTURE",
    headline: "Making every part of the journey easier.",
    body: "Seamless passenger terminals, vertical access cores with lifts and escalators, covered moving walkways, and intuitively organised passenger circulation that removes friction between street, concourse, and destination levels.",
    image: "/images/integrated-access-terminal.webp",
    alt: "Contemporary urban passenger access terminal with glass lifts, escalators, and covered moving walkway",
    href: "/solutions#integrated-access",
    isConceptual: false,
  },
  {
    code: "SOLUTION 03",
    label: "AUTOMATED PASSENGER SYSTEMS",
    headline: "Exploring the next generation of urban connections.",
    body: "Exploring potential automated passenger cabins, compact elevated guideways, controlled boarding terminals, and intelligent routing for longer or grade-constrained urban links.",
    disclaimer:
      "Note: Automated passenger systems represent potential conceptual solutions and remain strictly subject to site-specific feasibility, engineering verification, and regulatory assessment.",
    image: "/images/automated-passenger-system.webp",
    alt: "Conceptual elevated automated passenger cabin on a concrete and steel guideway connecting a metro station and residential township",
    href: "/solutions#automated-systems",
    isConceptual: true,
  },
  {
    code: "SOLUTION 04",
    label: "CUSTOM CONNECTIVITY INFRASTRUCTURE",
    headline: "When the site demands a different solution.",
    body: "Bespoke, multi-modal urban connectivity infrastructure conceived around unique site geometry, phased township masterplans, complex multi-level junctions, and specific passenger movement profiles.",
    image: "/images/urban-infrastructure-future.webp",
    alt: "Integrated urban transit hub and multi-level pedestrian connections serving contemporary residential and commercial buildings",
    href: "/solutions#custom-infrastructure",
    isConceptual: false,
  },
];

const DIFFERENTIATORS = [
  {
    icon: Compass,
    title: "Problem-first planning",
    body: "Every engagement starts with passenger movement, site realities, and urban context rather than pushing a pre-selected system.",
  },
  {
    icon: Layers,
    title: "Technology-neutral solution evaluation",
    body: "We assess covered walkways, vertical access systems, moving walkways, and conceptual guided mobility strictly on technical and commercial fit.",
  },
  {
    icon: ShieldCheck,
    title: "Integrated engineering perspective",
    body: "Civil, structural, architectural, vertical transport, safety, and operations considerations are coordinated as one coherent system.",
  },
  {
    icon: Building2,
    title: "Developer and authority coordination",
    body: "Practical alignment between private real-estate developments, transit station interfaces, and municipal or urban planning expectations.",
  },
  {
    icon: Handshake,
    title: "Specialist implementation partnerships",
    body: "We collaborate with experienced engineering consultants, bridge and EPC contractors, and specialist technology providers for execution.",
  },
  {
    icon: Clock3,
    title: "Lifecycle-oriented thinking",
    body: "Decisions account for long-term maintainability, universal accessibility, weather resilience, and realistic operational responsibility.",
  },
];

const DEVELOPMENT_STAGES = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Align on project context, transit station proximity, development timelines, and passenger connectivity goals.",
  },
  {
    step: "02",
    title: "Site assessment",
    description:
      "Review corridor geometry, road crossings, elevation changes, utility zones, and right-of-way constraints.",
  },
  {
    step: "03",
    title: "Solution feasibility",
    description:
      "Evaluate suitable infrastructure options across engineering practicality, passenger experience, and capital/O&M implications.",
  },
  {
    step: "04",
    title: "Engineering coordination",
    description:
      "Structure multidisciplinary design inputs across structural, architectural, M&E, accessibility, and safety specialists.",
  },
  {
    step: "05",
    title: "Approvals and partnerships",
    description:
      "Support technical documentation for authority review and align specialist EPC contractors and technology partners.",
  },
  {
    step: "06",
    title: "Project implementation",
    description:
      "Coordinate phased fabrication, site execution, systems integration, testing, and operational handover.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[640px] lg:min-h-[760px] flex items-center">
          <Image
            src="/images/hero-urban-connectivity.webp"
            alt="Modern Indian metro station connected to a contemporary residential township via an elevated covered pedestrian walkway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051D3B]/92 via-[#082B55]/78 to-[#082B55]/28"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#051D3B]/65 via-transparent to-[#051D3B]/20"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-24 sm:py-28 lg:py-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#8AD0F5]">
                <span className="h-[2px] w-8 bg-energy-orange" aria-hidden="true" />
                <span>VYOMWAY &middot; Urban Infrastructure &amp; Mobility</span>
              </div>

              <h1 className="mt-6 font-heading text-[36px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                Connecting Urban Developments to the Cities They Depend On.
              </h1>

              <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.68] text-white/90 max-w-2xl">
                VYOMWAY develops integrated infrastructure solutions that connect
                metro stations, transport hubs and urban destinations through
                smarter pedestrian and passenger mobility systems.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-infra-blue hover:text-white"
                >
                  Discuss a Connectivity Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2 border border-white/70 bg-navy/40 px-7 py-4 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  Explore Our Solutions
                </Link>
              </div>

              <p className="mt-10 pt-6 border-t border-white/20 text-[14px] sm:text-[15px] font-medium text-white/80 tracking-[0.01em]">
                From elevated pedestrian walkways to advanced passenger
                transportation systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE CONNECTIVITY CHALLENGE (White Section + Before/After Comparison) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="The Connectivity Challenge"
                  title="A Metro Station Is Only as Accessible as Its Last Connection."
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.75] text-graphite">
                  Cities invest heavily in mass rapid transit, yet the short
                  distance between a metro station and a nearby township or
                  business district often remains fragmented. Congested arterial
                  roads, unsafe crossings, heat and monsoon exposure, uneven
                  footpaths, and inaccessible entries quietly undermine the
                  everyday practicality of public transport.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Before & After Photographic Comparison */}
          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Before */}
              <div className="border border-border-grey bg-light-grey flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/connectivity-challenge.webp"
                    alt="Metro station separated from an urban residential township by a congested multi-lane road with fragmented pedestrian access"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-graphite/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    Before &middot; Disconnected Corridor
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <div className="flex items-center gap-2.5 text-graphite font-semibold text-[15px]">
                    <AlertTriangle className="h-4 w-4 text-energy-orange shrink-0" aria-hidden="true" />
                    <h3 className="font-heading text-[20px] font-bold text-navy">
                      Disconnected Metro Station &amp; Township
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
                    Pedestrians face multi-lane vehicular traffic, unprotected
                    at-grade crossings, narrow broken pavements, weather exposure,
                    and indirect boundary routes that discourage daily transit use.
                  </p>
                </div>
              </div>

              {/* After */}
              <div className="border border-navy/20 bg-white flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/elevated-walkway.webp"
                    alt="Elevated covered steel-and-glass pedestrian walkway connecting a metro corridor directly across an urban road"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-navy px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    After &middot; Integrated Elevated Connection
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-infra-blue shrink-0" aria-hidden="true" />
                    <h3 className="font-heading text-[20px] font-bold text-navy">
                      Improved Elevated Pedestrian Connection
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
                    A sheltered, grade-separated walkway integrated with lifts
                    and escalators delivers a predictable, weather-protected, and
                    universally accessible link directly between concourse and
                    community.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Technical SVG Diagram */}
          <Reveal delayMs={120}>
            <div className="mt-10">
              <PassengerJourneyDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR APPROACH (Light Grey Technical Section) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Our Approach"
                  title="Different Sites. Different Challenges. One Integrated Approach."
                  accentDot
                />
                <blockquote className="mt-8 border-l-4 border-energy-orange bg-white px-6 py-5 font-heading text-[19px] sm:text-[21px] font-bold text-navy leading-snug">
                  &ldquo;We don&apos;t start with a product. We start with the
                  connectivity problem.&rdquo;
                </blockquote>
                <p className="mt-6 text-[16px] leading-[1.75] text-graphite">
                  No two urban sites share identical geography, commuter flows,
                  or institutional constraints. Recommending the right
                  infrastructure requires objective assessment across eight
                  interdependent engineering and commercial factors:
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {ASSESSMENT_FACTORS.map((factor, idx) => (
                    <li
                      key={factor}
                      className="flex items-center gap-3 bg-white border border-border-grey px-4 py-3 text-[14.5px] font-medium text-navy"
                    >
                      <span className="font-mono text-[12px] font-bold text-infra-blue">
                        0{idx + 1}
                      </span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white border border-border-grey divide-y divide-border-grey">
                  {APPROACH_STAGES.map((stage) => (
                    <div key={stage.number} className="p-6 sm:p-8 flex gap-5">
                      <span className="font-heading text-[26px] font-extrabold text-infra-blue leading-none shrink-0">
                        {stage.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-[19px] font-bold text-navy">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-[1.7] text-graphite">
                          {stage.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href="/approach"
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                  >
                    Explore Our Full Engineering Methodology
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-14">
              <ConnectivityAssessmentDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SOLUTIONS — FOUR LARGE IMAGE-LED CATEGORIES (White Editorial Split Layout) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Infrastructure Solutions"
                title="Purpose-Built Connectivity Across Urban Scales."
                description="Four adaptable infrastructure pathways evaluated around real passenger demand, structural constraints, and long-term operational viability."
              />
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white shrink-0 self-start lg:self-end"
              >
                View All Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-16 space-y-16 lg:space-y-24">
            {SOLUTION_CATEGORIES.map((sol, index) => {
              const imageFirst = index % 2 === 0;
              return (
                <Reveal key={sol.code}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-t border-border-grey pt-12 lg:pt-16">
                    <div
                      className={`lg:col-span-7 ${
                        imageFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey group">
                        <Image
                          src={sol.image}
                          alt={sol.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                        {sol.isConceptual && (
                          <div className="absolute bottom-4 left-4 bg-navy/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                            Conceptual Pathway &middot; Feasibility Subject
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        imageFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em]">
                        <span className="text-infra-blue">{sol.code}</span>
                        <span className="h-[1px] w-6 bg-border-grey" aria-hidden="true" />
                        <span className="text-graphite">{sol.label}</span>
                      </div>

                      <h3 className="mt-4 font-heading text-[26px] sm:text-[32px] font-bold leading-[1.18] text-navy">
                        {sol.headline}
                      </h3>

                      <p className="mt-5 text-[16px] leading-[1.75] text-graphite">
                        {sol.body}
                      </p>

                      {sol.disclaimer && (
                        <p className="mt-4 border-l-2 border-energy-orange bg-light-grey px-4 py-3 text-[13.5px] leading-relaxed text-graphite">
                          {sol.disclaimer}
                        </p>
                      )}

                      <div className="mt-7">
                        <Link
                          href={sol.href}
                          className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                        >
                          Examine Solution Details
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

      {/* 5. WHY VYOMWAY (Deep Navy Feature Section) */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Why VYOMWAY"
                  title="The Difference Is Not Just the Infrastructure. It Is How the Solution Is Developed."
                  theme="dark"
                  accentDot
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15.5px] leading-[1.75] text-white/80 border-l-2 border-infra-blue pl-5">
                  Established specialist organisations already design and build
                  individual bridges, walkways, ropeways, and passenger transport
                  systems. VYOMWAY does not claim to have invented these
                  technologies. Our differentiation is an integrated,
                  problem-first discipline — understanding the connectivity
                  requirement, objectively evaluating alternatives, coordinating
                  engineering, and structuring an implementable project.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/15 border border-white/15">
              {DIFFERENTIATORS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-navy p-8 sm:p-9">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-[#79C4EC]" aria-hidden="true" />
                      <span className="font-mono text-[12px] text-white/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-[20px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-white/75">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FULL-WIDTH ARCHITECTURAL VISUAL BAND */}
      <section className="relative bg-light-grey">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[360px] lg:min-h-[500px]">
            <Image
              src="/images/people-connected-city.webp"
              alt="Indian commuters, families, and senior citizens moving comfortably through an accessible elevated covered pedestrian walkway"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex items-center bg-light-grey border-b lg:border-b-0 border-border-grey px-6 sm:px-10 lg:px-14 py-14 lg:py-20">
            <div className="max-w-lg">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Designed Around Everyday People
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                Practical Infrastructure for Developers and Cities Alike.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                Whether serving daily commuters from a large residential
                township, visitors arriving at a commercial district, or senior
                citizens transferring from an elevated metro concourse,
                thoughtful connectivity infrastructure makes urban movement
                safer, calmer, and more dependable.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/developers"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  For Developers
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/public-infrastructure"
                  className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  Public Infrastructure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROJECT DEVELOPMENT APPROACH (6 Stages) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Project Development Approach"
              title="A Structured Six-Stage Path from Concept to Implementation."
              description="Complex urban connections require disciplined sequencing across technical feasibility, authority coordination, and specialist project delivery."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12">
              <ProjectDevelopmentDiagram />
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEVELOPMENT_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="border border-border-grey bg-light-grey/60 p-7"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-border-grey">
                    <span className="font-mono text-[13px] font-bold text-infra-blue">
                      STAGE {stage.step}
                    </span>
                    <span className="h-1.5 w-1.5 bg-navy" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-navy">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-graphite">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <CtaBand
        eyebrow="Project Enquiries"
        headline="Have a Connectivity Challenge?"
        description="Let's explore the right infrastructure solution for your development."
        primaryLabel="Discuss a Connectivity Project"
        primaryHref="/contact"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />
    </>
  );
}

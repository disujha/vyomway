import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Check,
  Compass,
  Layers,
  ShieldCheck,
  Building2,
  Handshake,
  Clock3,
  Landmark,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import {
  MetroToTownshipDiagram,
  ConnectivityAssessmentFlowDiagram,
  SolutionSelectionDiagram,
} from "@/components/diagrams/TechnicalDiagrams";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";

const CONNECTIVITY_BARRIERS = [
  "Busy arterial roads",
  "Railway corridors",
  "Drains or waterways",
  "Large blocks of urban development",
  "Inadequate pedestrian infrastructure",
  "Unsafe or inconvenient walking routes",
];

const DEVELOPER_OPPORTUNITY_BENEFITS = [
  {
    num: "01",
    title: "Better Access to Public Transport",
    body: "Explore infrastructure that can create more convenient connections to metro stations and transport hubs.",
  },
  {
    num: "02",
    title: "Improved Pedestrian Experience",
    body: "Evaluate safe, accessible and weather-protected routes between important destinations.",
  },
  {
    num: "03",
    title: "Stronger Development Connectivity",
    body: "Address physical barriers and disconnected access routes around large developments.",
  },
  {
    num: "04",
    title: "Integrated Project Planning",
    body: "Consider connectivity infrastructure alongside the broader development and surrounding transport network.",
  },
  {
    num: "05",
    title: "Future-Ready Infrastructure",
    body: "Explore solutions that can respond to changing mobility requirements and long-term urban development.",
  },
];

const SOLUTIONS = [
  {
    code: "SOLUTION 01",
    title: "Elevated Walkways & Skywalks",
    description:
      "Elevated pedestrian connections linking metro stations, residential developments, commercial destinations and important urban facilities.",
    capabilities: [
      "Pedestrian bridges",
      "Covered elevated walkways",
      "Skywalks",
      "Interconnected pedestrian corridors",
      "Accessible entry and exit points",
      "Structural and architectural integration",
    ],
    image: "/images/elevated-walkway.webp",
    alt: "Photorealistic Indian urban elevated covered steel-and-glass pedestrian walkway over an avenue",
    href: "/solutions#elevated-walkways",
    note: null,
  },
  {
    code: "SOLUTION 02",
    title: "Integrated Access Infrastructure",
    description:
      "Complete access environments that make movement between different levels and transport facilities more convenient.",
    capabilities: [
      "Passenger lifts",
      "Escalators",
      "Travellators",
      "Covered pedestrian corridors",
      "Passenger access terminals",
      "Integrated circulation infrastructure",
    ],
    image: "/images/integrated-access-terminal.webp",
    alt: "Modern Indian transport access terminal with lifts, parallel escalators, and covered pedestrian corridor",
    href: "/solutions#integrated-access",
    note: null,
  },
  {
    code: "SOLUTION 03",
    title: "Automated Passenger Systems",
    description:
      "Exploring advanced passenger transportation solutions for locations where conventional pedestrian infrastructure may not adequately address the connectivity requirement.",
    capabilities: [
      "Automated passenger movement concepts",
      "Dedicated elevated guideway systems",
      "Specialised passenger cabins",
      "Automated transport integration",
      "Advanced mobility infrastructure",
    ],
    image: "/images/automated-passenger-system.webp",
    alt: "Engineering visualisation of an elevated guided automated passenger cabin connecting a metro station and residential township",
    href: "/solutions#automated-systems",
    note: "Solution-development and technology integration category — subject to site feasibility, specialist technology partnerships, and regulatory approvals.",
  },
  {
    code: "SOLUTION 04",
    title: "Custom Connectivity Infrastructure",
    description:
      "Site-specific infrastructure solutions developed around the geography, passenger movement, engineering constraints and requirements of each project.",
    capabilities: [
      "Hybrid pedestrian and passenger infrastructure",
      "Specialised elevated connections",
      "Complex site connectivity",
      "Integration with existing transport infrastructure",
    ],
    image: "/images/urban-infrastructure-future.webp",
    alt: "Architectural visualisation of an integrated Indian urban development with connected public transport and multi-level pedestrian walkways",
    href: "/solutions#custom-infrastructure",
    note: null,
  },
];

const SIX_STAGES = [
  {
    stage: "STAGE 01",
    title: "Discovery",
    body: "Understand the development, connectivity gap, project objectives and stakeholder requirements.",
  },
  {
    stage: "STAGE 02",
    title: "Site & Connectivity Assessment",
    body: "Evaluate site conditions, possible routes, surrounding infrastructure, pedestrian access and physical constraints.",
  },
  {
    stage: "STAGE 03",
    title: "Solution Feasibility",
    body: "Assess suitable infrastructure options, including technical feasibility, passenger requirements, indicative cost and implementation considerations.",
  },
  {
    stage: "STAGE 04",
    title: "Engineering Coordination",
    body: "Coordinate relevant structural, architectural, civil, mechanical, electrical and specialist engineering inputs.",
  },
  {
    stage: "STAGE 05",
    title: "Approvals & Implementation Planning",
    body: "Identify relevant landowners, authorities, statutory requirements, approval dependencies, specialist contractors and delivery arrangements.",
  },
  {
    stage: "STAGE 06",
    title: "Project Implementation",
    body: "Coordinate with qualified engineering, technology and EPC partners to support project delivery.",
  },
];

const WHY_ENGAGE = [
  {
    code: "01",
    icon: Compass,
    title: "Problem-First Thinking",
    body: "We begin with the connectivity requirement rather than assuming a particular technology or infrastructure solution.",
  },
  {
    code: "02",
    icon: Layers,
    title: "Technology-Neutral Evaluation",
    body: "We consider different infrastructure approaches and assess their suitability against site-specific requirements.",
  },
  {
    code: "03",
    icon: ShieldCheck,
    title: "Integrated Engineering Perspective",
    body: "We bring relevant disciplines together to evaluate the relationship between structural, architectural, transport and systems requirements.",
  },
  {
    code: "04",
    icon: Building2,
    title: "Developer & Authority Coordination",
    body: "We recognise that connectivity projects involve multiple stakeholders, land interfaces, planning requirements and institutional dependencies.",
  },
  {
    code: "05",
    icon: Handshake,
    title: "Specialist Implementation Partners",
    body: "We seek to coordinate qualified engineering consultants, specialist manufacturers and EPC contractors according to project requirements.",
  },
  {
    code: "06",
    icon: Clock3,
    title: "Lifecycle-Oriented Thinking",
    body: "We consider operation, maintenance, accessibility, safety and long-term infrastructure requirements during solution development.",
  },
];

const DEVELOPER_SITUATIONS = [
  "Residential township near an operational or planned metro station",
  "Commercial development separated from transit by a major road",
  "Large development requiring improved pedestrian access",
  "Township with fragmented access to surrounding transport infrastructure",
  "Mixed-use development requiring integrated pedestrian movement",
];

const PUBLIC_FOCUS = [
  "Metro station access and last-mile connectivity",
  "Pedestrian infrastructure",
  "Multimodal passenger access",
  "Integrated urban mobility",
  "Private-sector participation in connectivity infrastructure",
  "Site-specific infrastructure development",
];

const PUBLIC_STAKEHOLDERS = [
  "Metro rail organisations",
  "Urban development authorities",
  "Municipal corporations",
  "Infrastructure development agencies",
  "Public-sector project teams",
];

const PARTNER_CATEGORIES = [
  "Structural & Bridge Engineering",
  "Civil Engineering & EPC Contractors",
  "Architecture & Urban Planning",
  "MEP & Building Services",
  "Automated Mobility & Transportation Systems",
  "Safety, Compliance & Specialist Consultants",
];

const CONVERSION_PATHWAYS = [
  {
    icon: Building2,
    audience: "For Developers",
    description:
      "Explore infrastructure opportunities around your residential, commercial or mixed-use development.",
    cta: "Discuss a Development",
    href: "/contact?orgType=real_estate_developer&requirement=metro_connectivity",
  },
  {
    icon: Landmark,
    audience: "For Public Authorities",
    description:
      "Discuss pedestrian connectivity, transport integration and urban infrastructure opportunities.",
    cta: "Discuss Public Infrastructure",
    href: "/contact?orgType=government_public_authority&requirement=metro_connectivity",
  },
  {
    icon: Handshake,
    audience: "For Engineering & EPC Partners",
    description:
      "Connect with VYOMWAY to explore specialist engineering and implementation collaboration.",
    cta: "Discuss Partnership",
    href: "/contact?orgType=epc_contractor&requirement=engineering_epc_partnership",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1: PREMIUM HERO */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[640px] lg:min-h-[760px] flex items-center">
          <Image
            src="/images/hero-urban-connectivity.webp"
            alt="Modern Indian elevated metro station connected to a contemporary residential development through an elevated covered pedestrian walkway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051D3B]/94 via-[#082B55]/82 to-[#082B55]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#051D3B]/65 via-transparent to-[#051D3B]/20"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28 lg:py-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#8AD0F5]">
                <span className="h-[2px] w-7 bg-energy-orange" aria-hidden="true" />
                <span>Urban Infrastructure | Mobility | Project Integration</span>
              </div>

              <h1 className="mt-6 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                Connecting Urban Developments to the Cities They Depend On.
              </h1>

              <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.68] text-white/90 max-w-2xl">
                VYOMWAY develops integrated infrastructure solutions connecting
                residential, commercial and urban destinations with metro
                stations, transport hubs and surrounding city networks.
              </p>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-white/78 max-w-2xl">
                From pedestrian connections to advanced passenger mobility
                systems, we develop practical infrastructure solutions around
                the needs of each site.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-4 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:bg-infra-blue"
                >
                  Discuss a Connectivity Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2 border border-white/75 bg-navy/45 px-7 py-4 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  Explore Our Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE CONNECTIVITY PROBLEM */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="The Connectivity Problem"
                  title="A Metro Station Is Only as Accessible as Its Last Connection."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite max-w-2xl">
                  Physical proximity to rapid transit does not automatically
                  translate into convenient accessibility. A residential
                  township or commercial campus can stand only a few hundred
                  metres from an operational station while remaining separated
                  from everyday use by urban physical barriers.
                </p>
              </div>
              <div className="lg:col-span-5 bg-light-grey border border-border-grey p-6 sm:p-8">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Common Urban Separations
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {CONNECTIVITY_BARRIERS.map((barrier) => (
                    <li
                      key={barrier}
                      className="flex items-center gap-3 text-[14.5px] font-medium text-navy"
                    >
                      <span
                        className="h-1.5 w-1.5 bg-energy-orange shrink-0"
                        aria-hidden="true"
                      />
                      <span>{barrier}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Scenario A vs Scenario B */}
          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <article className="border border-border-grey bg-light-grey flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/connectivity-challenge.webp"
                    alt="Indian metro station separated from a residential development by a congested multi-lane road and fragmented pedestrian access"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-graphite/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    Scenario A
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle
                      className="h-4 w-4 text-energy-orange shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-[21px] font-bold text-navy">
                      Disconnected Urban Access
                    </h3>
                  </div>
                  <p className="mt-3 text-[15.5px] leading-[1.72] text-graphite">
                    Transport infrastructure may be nearby, yet the last stretch
                    of the journey can remain inconvenient, fragmented or
                    difficult to navigate.
                  </p>
                </div>
              </article>

              <article className="border border-navy/25 bg-white flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/elevated-walkway.webp"
                    alt="Covered elevated steel-and-glass pedestrian walkway connecting a metro corridor directly to an urban development"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-navy px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    Scenario B
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-infra-blue shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-[21px] font-bold text-navy">
                      Integrated Pedestrian Connection
                    </h3>
                  </div>
                  <p className="mt-3 text-[15.5px] leading-[1.72] text-graphite">
                    Thoughtfully planned connections can create more direct,
                    convenient and accessible movement between destinations.
                  </p>
                </div>
              </article>
            </div>
          </Reveal>

          <Reveal delayMs={110}>
            <div className="mt-10 border-l-4 border-navy bg-light-grey px-7 py-6">
              <p className="font-heading text-[19px] sm:text-[22px] font-bold text-navy leading-snug">
                Connectivity is not simply about distance. It is about how
                people move between places.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: THE DEVELOPER OPPORTUNITY */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="The Developer Opportunity"
                  title="Make Connectivity Part of Your Development Strategy."
                  description="A well-connected development is not defined only by what exists within its boundaries, but also by how easily people can reach it."
                  accentDot
                />
                <div className="mt-8">
                  <Link
                    href="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
                    className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                  >
                    Explore a Connectivity Opportunity
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grey bg-white">
                  <Image
                    src="/images/township-connectivity.webp"
                    alt="Aerial architectural view of a modern Indian township linked to an adjacent elevated metro station by a covered pedestrian walkway"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Five Structured Developer Benefits */}
          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-border-grey border border-border-grey">
              {DEVELOPER_OPPORTUNITY_BENEFITS.map((item) => (
                <div key={item.num} className="bg-white p-6 sm:p-7 flex flex-col">
                  <span className="font-mono text-[12px] font-bold text-infra-blue">
                    {item.num}
                  </span>
                  <h3 className="mt-4 font-heading text-[16.5px] font-bold text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-graphite">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: OUR SOLUTIONS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Our Solutions"
                title="Different Connectivity Challenges. Different Infrastructure Solutions."
                description="No single infrastructure model works for every site. VYOMWAY evaluates the connectivity requirement before developing the appropriate solution."
              />
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white shrink-0 self-start lg:self-end"
              >
                Compare All Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-16 space-y-16 lg:space-y-24">
            {SOLUTIONS.map((sol, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <Reveal key={sol.code}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-t border-border-grey pt-12 lg:pt-16">
                    <div
                      className={`lg:col-span-6 ${
                        imageFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey group">
                        <Image
                          src={sol.image}
                          alt={sol.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                        {sol.note && (
                          <div className="absolute bottom-4 left-4 bg-navy/92 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                            Exploratory &middot; Subject to Feasibility
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        imageFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                        {sol.code}
                      </p>
                      <h3 className="mt-3 font-heading text-[26px] sm:text-[32px] font-bold leading-[1.18] text-navy">
                        {sol.title}
                      </h3>
                      <p className="mt-4 text-[16px] leading-[1.75] text-graphite">
                        {sol.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {sol.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-[14.5px] text-navy font-medium"
                          >
                            <Check
                              className="h-4 w-4 text-infra-blue shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      {sol.note && (
                        <p className="mt-5 border-l-2 border-energy-orange bg-light-grey px-4 py-3 text-[13.5px] leading-relaxed text-graphite">
                          {sol.note}
                        </p>
                      )}

                      <div className="mt-7">
                        <Link
                          href={sol.href}
                          className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                        >
                          Explore Solution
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

      {/* SECTION 5: SOLUTION COMPARISON FRAMEWORK (PART 16) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Solution Comparison Framework"
              title="Choosing the Right Connectivity Approach."
              description="Different infrastructure types address different urban barriers. Final suitability depends on engineering realities, passenger movement, right-of-way conditions, and lifecycle economics."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12">
              <SolutionComparisonFramework />
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-10">
              <SolutionSelectionDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: SIX-STAGE PROJECT DEVELOPMENT FRAMEWORK (PART 5) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Our Approach"
                  title="From Connectivity Challenge to Implementable Infrastructure."
                  description="Every location has its own geography, constraints, stakeholders and passenger requirements. Our approach brings these factors together before a solution is developed."
                  accentDot
                />
              </div>
              <div className="lg:col-span-5">
                <blockquote className="border-l-4 border-energy-orange bg-light-grey px-6 py-5 font-heading text-[18px] sm:text-[19px] font-bold text-navy leading-snug">
                  &ldquo;We don&apos;t start with a product. We start with the
                  connectivity problem.&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>

          {/* Horizontal 6-Stage Process on Desktop, Vertical Timeline on Mobile */}
          <Reveal delayMs={80}>
            <div className="mt-14 relative">
              <div
                className="hidden lg:block absolute top-6 left-8 right-8 h-[2px] bg-border-grey"
                aria-hidden="true"
              />
              <ol className="grid grid-cols-1 lg:grid-cols-6 gap-6 relative">
                {SIX_STAGES.map((item, idx) => (
                  <li
                    key={item.stage}
                    className="relative pl-10 lg:pl-0 border-l-2 lg:border-l-0 border-border-grey pb-6 lg:pb-0 last:pb-0"
                  >
                    <div className="absolute -left-[11px] top-0 lg:static inline-flex h-5 w-5 lg:h-12 lg:w-12 items-center justify-center bg-navy text-white font-mono text-[11px] lg:text-[14px] font-bold border-2 border-white">
                      <span className="hidden lg:inline">0{idx + 1}</span>
                    </div>
                    <div className="lg:mt-5 lg:border-t lg:border-border-grey lg:pt-5">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                        {item.stage}
                      </span>
                      <h3 className="mt-1.5 font-heading text-[17px] font-bold text-navy leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.68] text-graphite">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <p className="mt-10 bg-light-grey border border-border-grey px-6 py-4 text-[13.5px] leading-relaxed text-graphite">
              <strong className="font-semibold text-navy">
                Delivery &amp; Specialist Roles:
              </strong>{" "}
              VYOMWAY acts as solution developer and project integrator — we do
              not independently provide every licensed engineering sign-off,
              statutory approval, or civil construction service. Specialist
              consultants, qualified manufacturers, and EPC contractors are
              engaged according to project requirements.
            </p>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-10">
              <ConnectivityAssessmentFlowDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: WHY DEVELOPERS SHOULD ENGAGE VYOMWAY (PART 6 - DEEP NAVY) */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="max-w-3xl">
              <SectionHeading
                eyebrow="Why Engage VYOMWAY"
                title="The Difference Is Not Just the Infrastructure. It Is How the Solution Is Developed."
                theme="dark"
                accentDot
              />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/15 border border-white/15">
              {WHY_ENGAGE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.code} className="bg-navy p-8 sm:p-9">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-[#79C4EC]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[12px] text-white/45">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-[20px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-white/78">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: DEVELOPER-SPECIFIC LANDING SECTION (PART 7) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="For Real-Estate & Township Developers"
                  title="Your Development. Its Surrounding City. One Connected Experience."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite">
                  Large developments do not operate in isolation. Their
                  accessibility is shaped by the surrounding road network,
                  public transport infrastructure and pedestrian connections.
                </p>
                <p className="mt-4 text-[16px] leading-[1.78] text-graphite">
                  VYOMWAY works with developers to explore connectivity
                  opportunities between their developments and the wider urban
                  transport network.
                </p>

                <div className="mt-8 border-t border-border-grey pt-6">
                  <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                    Potential Project Situations
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {DEVELOPER_SITUATIONS.map((situation) => (
                      <li
                        key={situation}
                        className="flex items-start gap-3 text-[15px] font-medium text-navy"
                      >
                        <span
                          className="h-1.5 w-1.5 bg-energy-orange shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{situation}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
                    className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                  >
                    Discuss Your Development
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/developers"
                    className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-4 text-[14.5px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                  >
                    Developer Overview
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grey">
                  <Image
                    src="/images/people-connected-city.webp"
                    alt="Diverse Indian commuters, families, and senior citizens using an accessible covered elevated walkway"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[13.5px] text-graphite leading-relaxed">
                  Sheltered, barrier-free pedestrian infrastructure connects
                  large residential and commercial communities directly to urban
                  rapid transit stations.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-14">
              <MetroToTownshipDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: PUBLIC INFRASTRUCTURE & ENGINEERING PARTNERSHIPS (PARTS 8 & 9) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Public Infrastructure Panel */}
            <Reveal>
              <div className="bg-white border border-border-grey p-8 sm:p-10 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                    Public Infrastructure
                  </p>
                  <h2 className="mt-3 font-heading text-[26px] sm:text-[30px] font-bold leading-[1.18] text-navy">
                    Supporting Better Connections Across Urban Infrastructure.
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.72] text-graphite">
                    VYOMWAY explores infrastructure opportunities that can
                    improve pedestrian connectivity, support multimodal
                    integration and connect important urban destinations.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border-grey">
                    <div>
                      <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-navy">
                        Focus Areas
                      </h3>
                      <ul className="mt-3 space-y-2 text-[14px] text-graphite">
                        {PUBLIC_FOCUS.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 bg-infra-blue shrink-0 mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-navy">
                        Target Stakeholders
                      </h3>
                      <ul className="mt-3 space-y-2 text-[14px] text-graphite">
                        {PUBLIC_STAKEHOLDERS.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 bg-navy shrink-0 mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border-grey flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/contact?orgType=government_public_authority&requirement=metro_connectivity"
                    className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-infra-blue"
                  >
                    Discuss Public Infrastructure
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/public-infrastructure"
                    className="text-[13.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                  >
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Engineering & Implementation Partnerships Panel */}
            <Reveal delayMs={80}>
              <div className="bg-white border border-border-grey p-8 sm:p-10 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                    Engineering &amp; Implementation Partnerships
                  </p>
                  <h2 className="mt-3 font-heading text-[26px] sm:text-[30px] font-bold leading-[1.18] text-navy">
                    Bringing the Right Expertise Together.
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.72] text-graphite">
                    Connectivity infrastructure requires multiple engineering
                    disciplines and specialist capabilities. VYOMWAY seeks to
                    work with experienced organisations that can contribute to
                    the planning, design, engineering and implementation of
                    suitable projects.
                  </p>

                  <div className="mt-6 pt-6 border-t border-border-grey">
                    <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-navy">
                      Categories of Potential Collaborators
                    </h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PARTNER_CATEGORIES.map((category, idx) => (
                        <div
                          key={category}
                          className="bg-light-grey border border-border-grey px-4 py-3 text-[13.5px] font-semibold text-navy flex items-start gap-2.5"
                        >
                          <span className="font-mono text-[11px] text-infra-blue mt-0.5">
                            0{idx + 1}
                          </span>
                          <span>{category}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-[12.5px] text-graphite">
                      These represent specialist disciplines VYOMWAY invites to
                      collaborate on project opportunities, not an existing
                      roster of confirmed partners.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border-grey flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/partnerships"
                    className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-infra-blue"
                  >
                    Explore Partnership Opportunities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact?orgType=epc_contractor&requirement=engineering_epc_partnership"
                    className="text-[13.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
                  >
                    Introduce Your Firm &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 10: HIGH-CONVERSION PROJECT OPPORTUNITY SECTION (PART 10) */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="max-w-3xl">
              <SectionHeading
                eyebrow="Initiate a Project Discussion"
                title="Have a Connectivity Challenge Around Your Development?"
                description="Whether you are planning a township, developing a commercial destination or evaluating access to a nearby transport hub, VYOMWAY welcomes discussions around potential connectivity opportunities."
                theme="dark"
                accentDot
              />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CONVERSION_PATHWAYS.map((pathway) => {
                const Icon = pathway.icon;
                return (
                  <div
                    key={pathway.audience}
                    className="bg-[#0B3566] border border-white/15 p-8 flex flex-col justify-between"
                  >
                    <div>
                      <Icon
                        className="h-6 w-6 text-energy-orange"
                        aria-hidden="true"
                      />
                      <h3 className="mt-5 font-heading text-[22px] font-bold text-white">
                        {pathway.audience}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                        {pathway.description}
                      </p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/15">
                      <Link
                        href={pathway.href}
                        className="w-full inline-flex items-center justify-between bg-white px-5 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-infra-blue hover:text-white"
                      >
                        <span>{pathway.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

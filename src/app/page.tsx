import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { InteractiveCorridorDiagram } from "@/components/InteractiveCorridorDiagram";
import { HomeFaq } from "@/components/HomeFaq";
import { HomeEnquiryForm } from "@/components/HomeEnquiryForm";
import { SITE_CONFIG } from "@/lib/site-config";

const AUDIENCE_PATHWAYS = [
  {
    label: "Real Estate, Township & Commercial Developers",
    summary:
      "Plan and coordinate dedicated connectivity linking your development with metro hubs and surrounding destinations.",
    href: "/developers",
    linkText: "For Developers",
  },
  {
    label: "Private Campuses & Institutional Asset Owners",
    summary:
      "Evaluate internal passenger movement, sheltered links, and integrated access across large multi-building properties.",
    href: "/solutions",
    linkText: "Explore Solutions",
  },
  {
    label: "Public Authorities & Specialist EPC Partners",
    summary:
      "Collaborate on urban transit interfaces, specialist engineering packages, and coordinated project delivery.",
    href: "/partnerships",
    linkText: "Partnerships",
  },
];

const DISTINCTIVE_ROLE = [
  {
    code: "A",
    title: "Independent Solution Selection",
    body: "We assess whether a project requires a walkway, automated passenger system, ropeway or integrated solution.",
  },
  {
    code: "B",
    title: "Integrated Project Development",
    body: "We coordinate route assessment, engineering requirements, technology selection and stakeholder interfaces.",
  },
  {
    code: "C",
    title: "Coordinated Implementation",
    body: "We work with qualified engineering consultants, specialist suppliers and EPC contractors to take the selected solution towards implementation.",
  },
  {
    code: "D",
    title: "Lifecycle Thinking",
    body: "We consider accessibility, safety, operations, maintenance and long-term service requirements.",
  },
];

const CONNECTIVITY_APPLICATIONS = [
  {
    index: "01",
    title: "Metro-to-development connections",
    body: "Dedicated elevated links and access cores connecting residential townships and commercial properties directly across arterial roads to nearby metro stations.",
    image: "/images/connectivity-challenge.webp",
    alt: "Conceptual scenario showing an Indian metro viaduct separated from an urban residential development by a multi-lane road",
  },
  {
    index: "02",
    title: "Township internal connectivity",
    body: "Sheltered pedestrian corridors or dedicated passenger links connecting distant residential phases, retail zones, and arrival hubs within large master-planned townships.",
    image: "/images/township-connectivity.webp",
    alt: "Conceptual aerial scenario of a master-planned Indian residential township connected to a metro transit corridor",
  },
  {
    index: "03",
    title: "Campus passenger movement",
    body: "Barrier-free covered walkways, vertical access systems, or guided movement linking corporate blocks, institutional buildings, and transport drop-off points.",
    image: "/images/people-connected-city.webp",
    alt: "Conceptual scenario of commuters, families, and senior citizens moving through a covered elevated walkway",
  },
  {
    index: "04",
    title: "Complex urban connections",
    body: "Site-specific elevated spans navigating flyovers, rail lines, waterways, grade changes, and dense surrounding city blocks.",
    image: "/images/urban-infrastructure-future.webp",
    alt: "Conceptual scenario of a multi-level urban transit hub integrated with surrounding developments",
  },
];

const SOLUTIONS_CATALOGUE = [
  {
    group: "Connectivity Infrastructure",
    num: "01",
    title: "Elevated Walkways & Skywalks",
    body: "Covered elevated pedestrian bridges and skywalks connecting metro stations, residential townships, commercial campuses, and urban destinations safely above surface traffic.",
    image: "/images/elevated-walkway.webp",
    alt: "Conceptual scenario of a steel-and-glass covered elevated pedestrian bridge spanning an Indian urban avenue",
    caption: "Conceptual scenario — Illustrative, not a completed VYOMWAY project",
    href: "/solutions#elevated-walkways",
  },
  {
    group: "Connectivity Infrastructure",
    num: "02",
    title: "Integrated Access Infrastructure",
    body: "Passenger lifts, heavy-duty escalators, travellators, sheltered transfer terminals, and coordinated vertical circulation uniting concourse, street, and podium levels.",
    image: "/images/integrated-access-terminal.webp",
    alt: "Conceptual scenario of a passenger access terminal with lifts, escalators, and covered walkway",
    caption: "Conceptual scenario — Illustrative, not a completed VYOMWAY project",
    href: "/solutions#integrated-access",
  },
  {
    group: "Passenger Transport Systems",
    num: "03",
    title: "Automated Passenger Systems, Ropeways & Specialised Guided Transport",
    body: "Where site conditions, passenger requirements and operating economics justify it, we evaluate specialised passenger transportation systems including automated cabins, guided transport and ropeway-based connections. VYOMWAY is technology-neutral and does not manufacture or claim a proprietary certified system.",
    image: "/images/automated-passenger-system.webp",
    alt: "Conceptual scenario of an elevated guided passenger cabin along a concrete and steel guideway",
    caption:
      "Conceptual scenario · Exploratory — Illustrative, subject to feasibility and regulatory approvals",
    href: "/solutions#ropeways-guided",
  },
  {
    group: "Integrated Project Solutions",
    num: "04",
    title: "Hybrid and Custom Connectivity Infrastructure",
    body: "Tailored combinations of pedestrian links, access cores, and specialised systems structured around unique site geometry, phased masterplans, and engineering constraints.",
    image: "/images/structural-engineering.webp",
    alt: "Conceptual structural detail of deep-navy bridge girders, bolted connections, and fluted concrete pier",
    caption: "Conceptual scenario — Illustrative structural integration detail",
    href: "/solutions#custom-infrastructure",
  },
];

const ENGAGEMENT_TIERS = [
  {
    num: "01",
    title: "Initial Project Discussion",
    scope: "Preliminary Conversation",
    body: "An introductory conversation to understand your development context, connectivity challenge, surrounding transport network, and whether a formal assessment is worth pursuing.",
  },
  {
    num: "02",
    title: "Connectivity Opportunity Assessment",
    scope: "Separately Scoped Paid Engagement",
    body: "A structured paid study covering site review, potential routes, infrastructure alternatives (walkway, integrated access, automated cabin, ropeway, or hybrid), preliminary technical constraints, and next-stage recommendations.",
  },
  {
    num: "03",
    title: "Detailed Project Development",
    scope: "Coordinated Engineering & Delivery Phase",
    body: "Further multidisciplinary engineering coordination, detailed feasibility, authority interface planning, procurement structuring, and implementation integration with qualified consultants and EPC partners.",
  },
];

const CORE_PRINCIPLES = [
  {
    num: "01",
    title: "Developer-Side, Technology-Neutral",
    body: "We represent the project's connectivity requirement rather than any single equipment vendor or contractor—comparing walkways, access systems, cabins, and ropeways objectively.",
  },
  {
    num: "02",
    title: "Multidisciplinary Integration",
    body: "We align structural, civil, architectural, vertical transport, safety, and authority considerations into one coherent development brief alongside qualified licensed specialists.",
  },
  {
    num: "03",
    title: "Built Around Real Implementation",
    body: "We factor land interfaces, procurement packages, phased township timelines, and post-handover maintenance into decisions before major capital is committed.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[590px] sm:min-h-[650px] lg:min-h-[710px] flex items-center">
          <Image
            src="/images/hero-urban-connectivity.webp"
            alt="Conceptual architectural visualisation of a modern Indian metro station connected to a residential development through an elevated covered pedestrian link"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/94 via-[#082B55]/84 to-[#082B55]/38"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1220px] px-5 sm:px-8 py-20 sm:py-24 lg:py-28">
            <div className="max-w-[700px]">
              <h1 className="font-heading text-[38px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Developing Better Connections
                <br className="hidden sm:inline" /> Around Your Development.
              </h1>

              <div className="mt-7 space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-white/90 max-w-[630px]">
                <p>
                  We help real-estate developers and private asset owners plan
                  and implement dedicated connectivity infrastructure linking
                  their properties with transport networks, surrounding
                  destinations and connected developments.
                </p>
                <p className="text-white/82">
                  From elevated walkways and integrated access systems to
                  automated passenger transport, we develop the solution around
                  the site—not around a predefined technology.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="#project-enquiry"
                  className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-4 text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
                >
                  Discuss Your Connectivity Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center border border-white/70 px-7 py-4 text-[15.5px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  Explore Our Solutions
                </Link>
              </div>
            </div>
          </div>

          <span className="absolute bottom-3 right-5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/70">
            Conceptual scenario &middot; Illustrative
          </span>
        </div>
      </section>

      {/* 2. SIMPLIFIED THREE-COLUMN AUDIENCE STRIP */}
      <section
        aria-label="Audience pathways"
        className="bg-white border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-grey">
            {AUDIENCE_PATHWAYS.map((item) => (
              <div
                key={item.label}
                className="py-8 md:py-9 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
              >
                <div>
                  <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-navy">
                    {item.label}
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.62] text-graphite">
                    {item.summary}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-infra-blue hover:text-navy transition-colors w-fit"
                >
                  <span>{item.linkText}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VYOMWAY'S DISTINCTIVE ROLE */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                  Developer-Side Project Integration
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  One Connectivity Partner.
                  <br className="hidden sm:inline" /> From Concept to
                  Implementation.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.72] text-graphite">
                  VYOMWAY leads project development and integration
                  coordination—bringing qualified specialist consultants,
                  technology providers and EPC contractors into a unified
                  delivery structure without claiming to replace licensed
                  engineering or construction specialists.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-14 border-t border-border-grey grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-border-grey">
              {DISTINCTIVE_ROLE.map((item, idx) => (
                <div
                  key={item.code}
                  className={`py-8 sm:py-10 ${
                    idx % 2 === 0 ? "md:pr-10 lg:pr-12" : "md:pl-10 lg:pl-12 md:border-l border-border-grey"
                  } ${idx >= 2 ? "md:border-t border-border-grey" : ""}`}
                >
                  <span className="font-mono text-[12px] font-semibold text-infra-blue">
                    {item.code}.
                  </span>
                  <h3 className="mt-2.5 font-heading text-[22px] sm:text-[24px] font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.72] text-graphite">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. CONNECTIVITY APPLICATIONS (4 CONCEPTUAL SCENARIOS) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Connectivity Challenges We Help
                  <br className="hidden lg:inline" /> Develop Solutions For.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.7] text-graphite">
                  From metro last-mile links to large township and campus
                  movement, every site presents distinct physical barriers and
                  access opportunities.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {CONNECTIVITY_APPLICATIONS.map((app) => (
                <figure key={app.index}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                    <Image
                      src={app.image}
                      alt={app.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 pt-4 border-t border-border-grey">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-infra-blue">
                        APPLICATION {app.index}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-graphite/70">
                        Conceptual scenario &middot; Not a completed project
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-[22px] font-semibold text-navy">
                      {app.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-[1.68] text-graphite">
                      {app.body}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. RESTRUCTURED SOLUTIONS CATALOGUE (EDITORIAL ALTERNATING) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-14 border-b border-border-grey">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Infrastructure Matched
                  <br className="hidden sm:inline" /> to Each Site.
                </h2>
              </div>
              <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="text-[16px] leading-[1.7] text-graphite max-w-md">
                  Organised across connectivity infrastructure, passenger
                  transport systems, and integrated hybrid project solutions.
                </p>
                <Link
                  href="/compare-solutions"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-infra-blue hover:text-navy transition-colors whitespace-nowrap shrink-0"
                >
                  Compare Solutions
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-border-grey">
            {SOLUTIONS_CATALOGUE.map((sol, idx) => {
              const imageLeft = idx % 2 === 0;
              return (
                <Reveal key={sol.num}>
                  <article className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-7 ${
                        imageLeft ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <figure>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                          <Image
                            src={sol.image}
                            alt={sol.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.07em] text-graphite/70">
                          {sol.caption}
                        </figcaption>
                      </figure>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        imageLeft ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                        {sol.num} &middot; {sol.group}
                      </p>
                      <h3 className="mt-3 font-heading text-[24px] sm:text-[27px] font-bold leading-[1.2] text-navy">
                        {sol.title}
                      </h3>
                      <p className="mt-4 text-[16px] leading-[1.72] text-graphite">
                        {sol.body}
                      </p>
                      <div className="mt-6">
                        <Link
                          href={sol.href}
                          className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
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

      {/* 6. ARCHITECTURAL PASSENGER JOURNEY ILLUSTRATION (METRO USE CASE) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  One Continuous Journey
                  <br className="hidden sm:inline" /> From Station to
                  Development.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.72] text-graphite">
                  The journey between a transport station and a destination
                  should be considered as one connected experience, not a series
                  of disconnected access points.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-14 bg-white border border-border-grey p-6 sm:p-10">
              <InteractiveCorridorDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY VYOMWAY — DEEP NAVY EDITORIAL BAND */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
                  Why Developers Appoint VYOMWAY
                </p>
                <h2 className="mt-4 font-heading text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.12] text-white">
                  Better Infrastructure Begins With Better Project Thinking.
                </h2>
              </div>
              <Link
                href="/developers"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#79C4EC] hover:text-white transition-colors shrink-0"
              >
                See How We Work With Developers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-14 border-t border-white/15 divide-y divide-white/15">
              {CORE_PRINCIPLES.map((item) => (
                <div
                  key={item.num}
                  className="py-9 lg:py-11 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
                >
                  <div className="lg:col-span-1">
                    <span className="font-mono text-[13px] text-energy-orange">
                      {item.num}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-[16.5px] leading-[1.75] text-white/80 max-w-2xl">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. COMMERCIAL ENGAGEMENT CLARITY */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                  Commercial Engagement Structure
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Clear Scope at Every Stage of Engagement.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.72] text-graphite">
                  We distinguish clearly between an introductory project
                  conversation and formal technical assessment work so
                  expectations remain transparent from day one.
                </p>
                <p className="mt-6 pt-6 border-t border-border-grey text-[14px] leading-[1.68] text-graphite">
                  Detailed engineering, site surveys, and formal feasibility
                  studies are not included in an introductory conversation and
                  are undertaken only under a separately scoped engagement.
                </p>
              </div>

              <div className="lg:col-span-7 border-t border-border-grey divide-y divide-border-grey">
                {ENGAGEMENT_TIERS.map((tier) => (
                  <div
                    key={tier.num}
                    className="py-7 sm:py-8 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-[12px] font-semibold text-infra-blue">
                      {tier.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite/75">
                        {tier.scope}
                      </p>
                      <h3 className="mt-1.5 font-heading text-[22px] font-semibold text-navy">
                        {tier.title}
                      </h3>
                      <p className="mt-2.5 text-[16px] leading-[1.7] text-graphite">
                        {tier.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <h2 className="font-heading text-[32px] sm:text-[36px] font-bold leading-[1.15] text-navy">
                  Common Project Questions
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-graphite">
                  Practical context on land interfaces, private funding, mode
                  selection, authorities, and starting an assessment.
                </p>
                <div className="mt-6">
                  <Link
                    href="/developers#developer-faq"
                    className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-infra-blue hover:text-navy transition-colors"
                  >
                    Read Developer-Specific FAQ
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-8 bg-white border border-border-grey px-6 sm:px-8">
                <HomeFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. IMPROVED PRIMARY CALL TO ACTION & ENQUIRY FORM */}
      <section
        id="project-enquiry"
        className="bg-white py-20 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Have a Connectivity Challenge Around Your Development?
                </h2>
                <p className="mt-5 text-[16.5px] leading-[1.72] text-graphite">
                  Share your development location and the connectivity challenge
                  you are considering. We can begin by understanding the site
                  and identifying whether a dedicated infrastructure solution is
                  worth exploring.
                </p>

                <div className="mt-8 pt-6 border-t border-border-grey space-y-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-graphite/75">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="mt-1 inline-block font-heading text-[20px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>

                  <div className="space-y-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      Submit a Detailed Project Brief
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="text-[14px] text-graphite">
                      Prefer to include project stage, approximate hub distance,
                      and full technical context? Use our structured project
                      form.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-light-grey/50 border border-border-grey p-7 sm:p-10">
                <HomeEnquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

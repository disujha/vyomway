import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { InteractiveCorridorDiagram } from "@/components/InteractiveCorridorDiagram";
import { HomeFaq } from "@/components/HomeFaq";
import { HomeEnquiryForm } from "@/components/HomeEnquiryForm";

const AUDIENCE_PATHWAYS = [
  {
    label: "Real Estate & Township Developers",
    summary: "Explore connectivity opportunities around your development.",
    href: "/developers",
    linkText: "For Developers",
  },
  {
    label: "Public Authorities & Transport Agencies",
    summary: "Discuss pedestrian access and integrated urban infrastructure.",
    href: "/public-infrastructure",
    linkText: "Public Infrastructure",
  },
  {
    label: "Engineering & EPC Partners",
    summary:
      "Explore specialist engineering and implementation collaboration.",
    href: "/partnerships",
    linkText: "Partnerships",
  },
];

const EDITORIAL_SOLUTIONS = [
  {
    num: "01",
    title: "Elevated Walkways & Skywalks",
    body: "Elevated pedestrian links, covered walkways, pedestrian bridges and skywalks connecting transport stations and urban destinations across congested surface corridors.",
    image: "/images/elevated-walkway.webp",
    alt: "Architectural view of a covered steel-and-glass elevated pedestrian walkway spanning an Indian urban avenue",
    caption: "Illustrative — Elevated covered pedestrian span",
    href: "/solutions#elevated-walkways",
  },
  {
    num: "02",
    title: "Integrated Access Infrastructure",
    body: "Lifts, escalators, travellators, covered connections and integrated passenger circulation designed to remove friction between street, concourse and podium levels.",
    image: "/images/integrated-access-terminal.webp",
    alt: "Interior architectural view of a passenger access terminal with glass lifts, escalators, and covered pedestrian corridor",
    caption: "Illustrative — Multi-level passenger access terminal",
    href: "/solutions#integrated-access",
  },
  {
    num: "03",
    title: "Automated Passenger Systems",
    body: "Site-specific advanced passenger transport concepts explored where distance, alignment or grade constraints suggest a dedicated guided system may be appropriate. Technology selection and feasibility remain strictly site-dependent and subject to engineering and regulatory review.",
    image: "/images/automated-passenger-system.webp",
    alt: "Engineering visualisation of a compact elevated guided passenger cabin along a concrete and steel guideway",
    caption: "Illustrative · Exploratory — Subject to feasibility & approvals",
    href: "/solutions#automated-systems",
  },
  {
    num: "04",
    title: "Custom Connectivity Infrastructure",
    body: "Hybrid and specialised infrastructure solutions developed around site geography, phased township masterplans, access requirements and complex engineering constraints.",
    image: "/images/township-connectivity.webp",
    alt: "Aerial site view of a contemporary Indian township integrated with an adjacent elevated metro corridor",
    caption: "Illustrative — Masterplan-integrated corridor connection",
    href: "/solutions#custom-infrastructure",
  },
];

const FRAMEWORK_STEPS = [
  {
    num: "01",
    title: "Understand the Site",
    body: "Understand the development, transport proximity, physical barriers, access points and project objectives.",
  },
  {
    num: "02",
    title: "Assess the Options",
    body: "Examine possible alignments, infrastructure alternatives, site constraints and preliminary feasibility.",
  },
  {
    num: "03",
    title: "Develop the Solution",
    body: "Coordinate the appropriate structural, civil, architectural, transport and systems engineering inputs.",
  },
  {
    num: "04",
    title: "Coordinate Delivery",
    body: "Bring together relevant stakeholders, specialist contractors and implementation arrangements.",
  },
];

const CORE_PRINCIPLES = [
  {
    num: "01",
    title: "Problem First, Not Product Led",
    body: "We begin by understanding the site and its connectivity requirements instead of pushing a predefined infrastructure solution.",
  },
  {
    num: "02",
    title: "Multidisciplinary Engineering",
    body: "We consider the relationship between transport, structural, architectural, civil and systems engineering requirements.",
  },
  {
    num: "03",
    title: "Designed for Implementation",
    body: "We consider practical project constraints, stakeholders, specialist capabilities and long-term operating requirements.",
  },
];

const FIRST_DISCUSSION_OUTPUTS = [
  {
    num: "01",
    title: "Connectivity Opportunity Brief",
    body: "A summary of the project, access problem and intended outcome.",
  },
  {
    num: "02",
    title: "Preliminary Route Assessment",
    body: "Possible connections and major physical constraints.",
  },
  {
    num: "03",
    title: "Infrastructure Alternatives",
    body: "Walkway, integrated access, automated system or hybrid options.",
  },
  {
    num: "04",
    title: "Implementation Considerations",
    body: "Initial engineering, stakeholder and approval dependencies.",
  },
  {
    num: "05",
    title: "Next-Stage Recommendation",
    body: "Further studies and specialist inputs that may be required.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. ARCHITECTURAL HERO */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center">
          <Image
            src="/images/hero-urban-connectivity.webp"
            alt="Modern Indian metro station connected to a contemporary residential development through an elevated covered pedestrian link"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/92 via-[#082B55]/82 to-[#082B55]/35"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1220px] px-5 sm:px-8 py-20 sm:py-24 lg:py-28">
            <div className="max-w-[680px]">
              <h1 className="font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Connect Your Development
                <br className="hidden sm:inline" /> to the Metro.
              </h1>

              <div className="mt-7 space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-white/90 max-w-[600px]">
                <p>
                  We help developers explore and develop infrastructure
                  connections between residential and commercial destinations
                  and the urban transport networks around them.
                </p>
                <p className="text-white/80">
                  From elevated pedestrian links to integrated access systems,
                  we bring together the planning, engineering and specialist
                  capabilities needed to move a connectivity opportunity
                  forward.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="#project-enquiry"
                  className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-4 text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
                >
                  Discuss Your Development
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center border border-white/70 px-7 py-4 text-[15.5px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIMPLIFIED THREE-COLUMN AUDIENCE STRIP (NO CARDS, THIN VERTICAL SEPARATORS) */}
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
                  <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-navy">
                    {item.label}
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-graphite">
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

      {/* 3. CONNECTIVITY PROBLEM — EDITORIAL PHOTOGRAPHIC DIPTYCH */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  A Metro Station Is Only as Accessible
                  <br className="hidden lg:inline" /> as Its Last Connection.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16.5px] leading-[1.7] text-graphite">
                  Connectivity is not simply about distance. It is about how
                  people move between places.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                  <Image
                    src="/images/connectivity-challenge.webp"
                    alt="Indian metro viaduct separated from an adjoining residential township by a congested arterial road"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5 pt-4 border-t border-border-grey">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-[22px] font-semibold text-navy">
                      Disconnected Access
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/65">
                      Illustrative
                    </span>
                  </div>
                  <p className="mt-2.5 text-[16px] leading-[1.68] text-graphite">
                    A nearby metro station often remains inconvenient to reach
                    because of multi-lane road crossings, physical barriers,
                    weather exposure, or fragmented pedestrian routes.
                  </p>
                </figcaption>
              </figure>

              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                  <Image
                    src="/images/people-connected-city.webp"
                    alt="Everyday Indian commuters, families, and senior citizens walking through a bright, covered elevated pedestrian walkway"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5 pt-4 border-t border-navy/30">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-[22px] font-semibold text-navy">
                      Integrated Connection
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/65">
                      Illustrative
                    </span>
                  </div>
                  <p className="mt-2.5 text-[16px] leading-[1.68] text-graphite">
                    Planned elevated infrastructure creates a calmer, direct,
                    and weather-protected pedestrian journey linking rapid
                    transit to the surrounding urban community.
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SOLUTIONS — EDITORIAL ALTERNATING ASYMMETRIC LAYOUT (ZERO CARDS) */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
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
                <p className="text-[16.5px] leading-[1.7] text-graphite max-w-md">
                  Different locations call for different approaches. We evaluate
                  the connectivity requirement before identifying the
                  appropriate infrastructure solution.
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
            {EDITORIAL_SOLUTIONS.map((sol, idx) => {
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
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                          <Image
                            src={sol.image}
                            alt={sol.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/70">
                          {sol.caption}
                        </figcaption>
                      </figure>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        imageLeft ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <span className="font-mono text-[12px] font-medium text-infra-blue">
                        {sol.num}
                      </span>
                      <h3 className="mt-3 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.2] text-navy">
                        {sol.title}
                      </h3>
                      <p className="mt-4 text-[16.5px] leading-[1.72] text-graphite">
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

      {/* 5. ARCHITECTURAL PASSENGER JOURNEY ILLUSTRATION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                One Continuous Journey
                <br className="hidden sm:inline" /> From Station to Development.
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.72] text-graphite">
                The journey between a transport station and a destination should
                be considered as one connected experience, not a series of
                disconnected access points.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-14">
              <InteractiveCorridorDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PROJECT DEVELOPMENT FRAMEWORK — LARGE NUMBERS, HAIRLINE RULE, NO CARDS */}
      <section className="bg-white border-t border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Four Steps From Site Problem
                  <br className="hidden sm:inline" /> to Coordinated Delivery.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15.5px] leading-[1.68] text-graphite">
                  VYOMWAY structures each phase alongside qualified engineering
                  consultants, technology providers and EPC contractors.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-14 relative">
              {/* Single horizontal desktop rule */}
              <div
                className="hidden lg:block h-[1px] w-full bg-border-grey mb-10"
                aria-hidden="true"
              />
              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                {FRAMEWORK_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="border-t lg:border-t-0 border-border-grey pt-6 lg:pt-0"
                  >
                    <span className="block font-heading text-[44px] lg:text-[52px] font-light leading-none tracking-[-0.04em] text-navy/25">
                      {step.num}
                    </span>
                    <h3 className="mt-5 font-heading text-[21px] font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-graphite">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY VYOMWAY — DEEP NAVY EDITORIAL BAND */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
                Project Philosophy
              </p>
              <h2 className="mt-4 font-heading text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.12] text-white">
                Better Infrastructure Begins With Better Project Thinking.
              </h2>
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
                    <p className="text-[16.5px] leading-[1.75] text-white/78 max-w-2xl">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FIRST DISCUSSION — EDITORIAL LEFT HEADING + NUMBERED RIGHT LIST */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  What You Get From
                  <br className="hidden sm:inline" /> a First Discussion.
                </h2>
                <p className="mt-5 text-[16.5px] leading-[1.72] text-graphite">
                  A preliminary discussion helps establish whether a
                  connectivity opportunity is worth developing further and what
                  information may be required to assess it.
                </p>
                <p className="mt-6 pt-6 border-t border-border-grey text-[14px] leading-[1.68] text-graphite/85">
                  Detailed site surveys, structural feasibility, and engineering
                  studies may require a separately scoped engagement.
                </p>
              </div>

              <div className="lg:col-span-7 border-t border-border-grey divide-y divide-border-grey">
                {FIRST_DISCUSSION_OUTPUTS.map((output) => (
                  <div
                    key={output.num}
                    className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-[12px] font-medium text-infra-blue">
                      {output.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-heading text-[20px] font-semibold text-navy">
                        {output.title}
                      </h3>
                      <p className="mt-1.5 text-[16px] leading-[1.68] text-graphite">
                        {output.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. EDITORIAL STRUCTURAL INTERLUDE — VARIED PHOTOGRAPHIC TEXTURE */}
      <section
        aria-label="Engineering precision context"
        className="bg-light-grey border-y border-border-grey"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="md:col-span-7 relative aspect-[16/9] overflow-hidden bg-white">
              <Image
                src="/images/engineering-integration.webp"
                alt="Infrastructure engineers and architects reviewing structural bridge drawings and a site model"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="md:col-span-5 relative aspect-[4/3] md:aspect-[16/12] overflow-hidden bg-white">
              <Image
                src="/images/structural-engineering.webp"
                alt="Close-up architectural detail of deep-navy structural steel bridge girders, bolted connections, and concrete pier"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
            Multidisciplinary design review &amp; structural detailing &middot; Illustrative
          </p>
        </div>
      </section>

      {/* 10. REFINED FAQ — MINIMAL ARCHITECTURAL ACCORDION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <h2 className="font-heading text-[32px] sm:text-[36px] font-bold leading-[1.15] text-navy">
                  Common Project Questions
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-graphite">
                  Practical context on land interfaces, funding, mode selection,
                  approvals, and starting an assessment.
                </p>
              </div>
              <div className="lg:col-span-8">
                <HomeFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. DEVELOPER CONVERSION & ENQUIRY SECTION */}
      <section
        id="project-enquiry"
        className="bg-light-grey border-t border-border-grey py-20 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Have a Connectivity Challenge Around Your Development?
                </h2>
                <p className="mt-5 text-[16.5px] leading-[1.72] text-graphite">
                  Whether you are planning a township, developing a commercial
                  destination or evaluating access to a nearby transport hub,
                  VYOMWAY welcomes discussions around potential connectivity
                  opportunities.
                </p>

                <div className="mt-8 pt-6 border-t border-border-grey space-y-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-graphite/75">
                      Direct Email
                    </p>
                    <a
                      href="mailto:enquiry@vyomway.com"
                      className="mt-1 inline-block font-heading text-[20px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      enquiry@vyomway.com
                    </a>
                  </div>

                  <div className="space-y-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      Submit a Full Project Enquiry
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="text-[14px] text-graphite">
                      Prefer to share project stage, approximate station
                      distance, and full technical parameters? Use our
                      structured project brief form.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-border-grey p-7 sm:p-10">
                <HomeEnquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

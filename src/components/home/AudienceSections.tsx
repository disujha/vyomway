import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

const STREET_OBSERVATIONS = [
  {
    index: "01",
    title: "The longer way around.",
    note: "A property two hundred metres from a station can still take ten minutes on foot.",
  },
  {
    index: "02",
    title: "The difficult crossing.",
    note: "Arterial roads and highway carriageways turn everyday walks into daily friction.",
  },
  {
    index: "03",
    title: "The missing connection.",
    note: "Stations and neighbouring developments are rarely designed as one continuous journey.",
  },
];

const URBAN_IMPACT_MECHANISMS = [
  {
    index: "01",
    text: "Reducing dependence on short feeder-vehicle journeys to Metro stations.",
  },
  {
    index: "02",
    text: "Reducing some station-area pick-up and drop-off pressure.",
  },
  {
    index: "03",
    text: "Improving pedestrian circulation and road-crossing conditions.",
  },
  {
    index: "04",
    text: "Reducing walking detours and improving station access time.",
  },
  {
    index: "05",
    text: "Making public transport more practical for surrounding communities.",
  },
];

const FOUR_CAPABILITIES = [
  {
    step: "01",
    phase: "CONSULT",
    title: "Understand the place",
    summary:
      "Pedestrian demand, access gaps, station interfaces, traffic conditions, development context and site constraints.",
    imageSrc: "/images/redesign/pedestrian-journey-mumbai.webp",
    imageAlt:
      "Street-level documentary view of Mumbai commuters walking toward an elevated Metro corridor",
    imageNote: "Site & pedestrian context",
  },
  {
    step: "02",
    phase: "DESIGN",
    title: "Find the right solution",
    summary:
      "Compare at-grade, covered and elevated alternatives. Develop architectural concepts, preliminary engineering briefs, feasibility assessments and cost frameworks with qualified specialists.",
    imageSrc: "/images/redesign/institutional-collaboration.webp",
    imageAlt:
      "Urban planners and architects evaluating Mumbai corridor maps and pedestrian infrastructure concepts",
    imageNote: "Alternatives & feasibility",
  },
  {
    step: "03",
    phase: "DELIVER",
    title: "Build smarter",
    summary:
      "Coordinate structural engineering, fabrication, procurement, construction and installation through qualified partners — emphasising modular and prefabricated construction where suitable, efficient installation methodology, reduced site disruption and quality control.",
    imageSrc: "/images/redesign/engineering-craft-bridge.webp",
    imageAlt:
      "Conceptual architectural visualization of a modular steel and glass elevated pedestrian link designed for Mumbai",
    imageNote: "Conceptual delivery illustration",
  },
  {
    step: "04",
    phase: "ENABLE",
    title: "Make infrastructure work better",
    summary:
      "Design for durability, accessibility, lighting, wayfinding, security, inspection, maintenance and appropriate technology-enabled monitoring.",
    imageSrc: "/images/redesign/solution-covered-walkway.webp",
    imageAlt:
      "Conceptual architectural view of a sunlit, well-maintained covered pedestrian walkway",
    imageNote: "Conceptual lifecycle illustration",
  },
];

const SOLUTION_GROUPS = [
  {
    number: "01",
    title: "Better pedestrian streets",
    description:
      "Wide, shaded, barrier-free footpaths and clear crossings where surface streets can carry the walk safely.",
    imageSrc: "/images/redesign/solution-better-streets.webp",
    imageAlt:
      "Conceptual architectural view of a contemporary Mumbai street with wide shaded footpaths, tactile paving, and clear zebra crossings",
    href: "/solutions#at-grade-note",
    caption: "Conceptual streetscape illustration",
  },
  {
    number: "02",
    title: "Covered walkways",
    description:
      "Weather-protected walking corridors integrated cleanly into residential and commercial frontages for heat and monsoon comfort.",
    imageSrc: "/images/redesign/solution-covered-walkway.webp",
    imageAlt:
      "Conceptual architectural view of a shaded steel-and-timber covered pedestrian walkway integrated alongside a Mumbai commercial plaza",
    href: "/solutions#skywalks",
    caption: "Conceptual architectural visualization",
  },
  {
    number: "03",
    title: "Direct Metro connections",
    description:
      "Dedicated pedestrian links connecting commercial towers, mixed-use podiums, and townships directly to station concourses.",
    imageSrc: "/images/redesign/connectivity-possibilities.webp",
    imageAlt:
      "Conceptual architectural visualization of a direct elevated pedestrian link connecting a commercial podium to a Mumbai Metro station",
    href: "/solutions#direct-metro",
    caption: "Conceptual architectural visualization — not an approved project",
  },
  {
    number: "04",
    title: "Foot overbridges and skywalks",
    description:
      "Grade-separated pedestrian structures evaluated objectively only where arterial roads or urban barriers rule out safe crossings.",
    imageSrc: "/images/redesign/solution-direct-metro-link.webp",
    imageAlt:
      "Conceptual architectural visualization of an elevated foot overbridge and skywalk with accessible lift core spanning a Mumbai arterial road",
    href: "/solutions#fobs",
    caption: "Conceptual architectural visualization — subject to site feasibility",
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    code: "01",
    title: "Mumbai-ready materials & corrosion protection",
    detail:
      "Material selection and protective coatings specified for coastal humidity, heavy monsoon exposure, and high daily footfall.",
  },
  {
    code: "02",
    title: "Structural optimisation & long-life design",
    detail:
      "Efficient structural framing developed with licensed engineers for slender visual profiles and durable multi-decade service life.",
  },
  {
    code: "03",
    title: "Modular fabrication where site conditions permit",
    detail:
      "Off-site prefabricated steel and architectural assemblies prioritised where geometry and logistics support controlled factory quality.",
  },
  {
    code: "04",
    title: "Reduced on-site assembly & disruption where feasible",
    detail:
      "Installation methodologies planned to minimise arterial lane closures and neighbourhood disruption during erection.",
  },
  {
    code: "05",
    title: "Safe & accessible pedestrian circulation",
    detail:
      "Barrier-free lifts, ramps, comfortable walkway widths, weather shelter, and clear sightlines for commuters of all ages.",
  },
  {
    code: "06",
    title: "Appropriate lighting, CCTV provisions & wayfinding",
    detail:
      "Well-lit evening visibility, integrated security provisions, and legible navigation between station exits and destinations.",
  },
  {
    code: "07",
    title: "Planned inspection & lifecycle maintenance",
    detail:
      "Maintainable drainage, glazing, mechanical access, and structured inspection regimes embedded from concept stage.",
  },
  {
    code: "08",
    title: "Technology-enabled asset monitoring where justified",
    detail:
      "Practical condition, footfall, and maintenance monitoring deployed selectively where operational value is clear.",
  },
];

const DEVELOPER_SEQUENCE = [
  { step: "01", label: "Property and access assessment." },
  { step: "02", label: "Connectivity alternatives." },
  { step: "03", label: "Preliminary design and feasibility." },
  { step: "04", label: "Engineering and authority coordination." },
  { step: "05", label: "Delivery planning and implementation coordination." },
];

export function HumanStorySection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                01 &middot; The Human Story
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[64px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                A station can be close. Getting there can still be difficult.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-[18px] sm:text-[20px] leading-[1.55] text-graphite">
                A short distance on the map can become a difficult journey on
                the street.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <figure className="mt-12 lg:mt-16">
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-light-grey">
              <Image
                src="/images/redesign/pedestrian-journey-mumbai.webp"
                alt="Mumbai commuters walking along a busy city footpath and road crossing toward an elevated Metro station ahead"
                fill
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] tracking-[0.04em] text-graphite/75">
              Illustrative street-level documentary scene — everyday pedestrian
              movement toward an elevated Metro corridor in Mumbai.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pt-10 border-t border-border-grey">
            {STREET_OBSERVATIONS.map((item) => (
              <div key={item.index} className="space-y-3">
                <span className="font-mono text-[12px] font-semibold tracking-[0.12em] text-energy-orange">
                  {item.index}
                </span>
                <h3 className="font-heading text-[26px] sm:text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy">
                  {item.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-graphite">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function UrbanImpactSection() {
  return (
    <section className="bg-navy text-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              02 &middot; Broader Urban Impact
            </p>
            <h2 className="font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
              Better connections. Less dependence on short vehicle trips.
            </h2>
            <p className="text-[18px] sm:text-[19.5px] leading-[1.6] text-white/85 max-w-[560px]">
              When people can reach Metro safely and directly on foot, some
              short feeder journeys by private vehicles and auto-rickshaws may
              no longer be necessary.
            </p>

            <figure className="pt-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15">
                <Image
                  src="/images/redesign/urban-impact-mumbai-feeder.webp"
                  alt="Mumbai Metro station-area street showing kerbside feeder auto-rickshaws and drop-off vehicles alongside commuters walking toward the station"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] text-white/60">
                Illustrative urban street scene — station-area feeder traffic
                and pedestrian access conditions.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-6 lg:pt-12 space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-energy-orange">
                How Better Pedestrian Access Can Contribute
              </p>
              <p className="text-[15.5px] leading-relaxed text-white/75">
                Pedestrian infrastructure alone does not solve city-wide traffic
                congestion, and actual outcomes vary by station. Where walking
                becomes direct, safe, and sheltered, better connections can
                contribute to:
              </p>
            </div>

            <ul className="divide-y divide-white/15 border-y border-white/15">
              {URBAN_IMPACT_MECHANISMS.map((item) => (
                <li
                  key={item.index}
                  className="py-5 flex items-baseline gap-5"
                >
                  <span className="font-mono text-[12px] font-semibold text-energy-orange shrink-0">
                    {item.index}
                  </span>
                  <span className="font-heading text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-white/95">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <p className="font-mono text-[11.5px] leading-relaxed text-white/60">
              Potential urban outcomes shown above are distinguished from
              measured results. Station-specific traffic, feeder-trip, and
              pedestrian assessments are documented individually as field data
              is collected.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FourCapabilitiesSection() {
  return (
    <section className="bg-light-grey py-24 lg:py-32 border-y border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                05 &middot; End-to-End Project Development &amp; Delivery
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[64px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                From a missing connection to a working solution.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1 space-y-2">
              <p className="font-heading text-[20px] font-bold text-navy">
                We build the missing walk.
              </p>
              <p className="text-[16px] leading-[1.6] text-graphite">
                Four disciplined stages coordinating site planning, concept
                design, engineering delivery, and long-term usability with
                qualified specialists and partners.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Image-Led 4-Stage Editorial Architecture */}
        <div className="mt-14 lg:mt-18 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {FOUR_CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.phase} delayMs={idx * 55}>
              <article className="bg-white border border-border-grey h-full flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                    <Image
                      src={cap.imageSrc}
                      alt={cap.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between">
                      <span className="bg-navy px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                        {cap.step} &middot; {cap.phase}
                      </span>
                      <span className="bg-white/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-navy">
                        {cap.imageNote}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-9 space-y-3.5">
                    <h3 className="font-heading text-[28px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-navy">
                      {cap.title}
                    </h3>
                    <p className="text-[16px] leading-[1.68] text-graphite">
                      {cap.summary}
                    </p>
                  </div>
                </div>

                <div className="px-7 sm:px-9 py-4 border-t border-border-grey font-mono text-[11px] uppercase tracking-[0.12em] text-infra-blue">
                  Stage {cap.step} &mdash; {cap.phase}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-[13.5px] leading-relaxed text-graphite/85 max-w-4xl">
          VYOMWAY acts as an urban connectivity project-development and delivery
          coordination partner. Formal structural design sign-offs, statutory
          clearances, and civil construction are executed with licensed
          engineering consultants, qualified EPC partners, and relevant public
          authorities.
        </p>
      </div>
    </section>
  );
}

export function SolutionsEditorialSection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-[820px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              06 &middot; Pedestrian Infrastructure Typologies
            </p>
            <h2 className="mt-4 font-heading text-[36px] sm:text-[52px] lg:text-[66px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
              Different places. Different connections.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
          {SOLUTION_GROUPS.map((sol, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
            const aspectClass =
              idx === 0 || idx === 3
                ? "aspect-[16/10]"
                : "aspect-[16/10] lg:aspect-[4/3]";

            return (
              <Reveal key={sol.number} delayMs={idx * 50} className={spanClass}>
                <Link href={sol.href} className="group block">
                  <figure>
                    <div
                      className={`relative ${aspectClass} w-full overflow-hidden bg-light-grey`}
                    >
                      <Image
                        src={sol.imageSrc}
                        alt={sol.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                      <span className="absolute bottom-3 left-3 bg-[#082B55]/82 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                        {sol.caption}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="font-heading text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-navy group-hover:text-infra-blue transition-colors">
                        {sol.title}
                      </h3>
                      <span className="font-mono text-[12px] text-graphite/60 shrink-0">
                        {sol.number}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[16px] leading-[1.6] text-graphite max-w-xl">
                      {sol.description}
                    </p>
                  </figure>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={100}>
          <div className="mt-20 lg:mt-24 pt-12 border-t border-navy/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <blockquote className="font-heading text-[26px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-navy max-w-[900px]">
              &ldquo;Not every problem needs a bridge. The right solution starts
              with understanding the place.&rdquo;
            </blockquote>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Compare solution types
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function EngineeringDifferenceSection() {
  return (
    <section className="bg-light-grey py-24 lg:py-32 border-t border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                07 &middot; Design &amp; Delivery Principles
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[52px] lg:text-[64px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                Engineered for the city. Designed for the long run.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[17px] sm:text-[18px] leading-[1.62] text-graphite">
                Every pedestrian connection is scoped around Mumbai&apos;s
                climate, site constructability, accessibility, and multi-decade
                maintainability — coordinated with qualified structural
                engineers and fabrication partners.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Full-Width Architectural Engineering Visual */}
        <Reveal delayMs={70}>
          <figure className="mt-12 lg:mt-14">
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-navy border border-border-grey">
              <Image
                src="/images/redesign/engineering-craft-bridge.webp"
                alt="Conceptual architectural visualization of a weather-protected, corrosion-resistant modular steel pedestrian bridge and accessible lift core in Mumbai"
                fill
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] text-graphite/75">
              Conceptual architectural visualization illustrating VYOMWAY&apos;s
              design and delivery principles — not a constructed or approved
              project.
            </figcaption>
          </figure>
        </Reveal>

        {/* 8 Design & Delivery Principles (Clean Editorial Spec Grid) */}
        <Reveal delayMs={110}>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-navy/20">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="py-7 md:pr-7 border-b border-border-grey space-y-2.5"
              >
                <span className="font-mono text-[11.5px] font-semibold text-energy-orange">
                  {item.code}
                </span>
                <h3 className="font-heading text-[19px] font-bold leading-[1.22] text-navy">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <p className="mt-8 font-mono text-[11.5px] leading-relaxed text-graphite/80 max-w-4xl">
          Principles above represent VYOMWAY&apos;s design and delivery
          objectives. Modular fabrication, installation timelines, and
          monitoring provisions remain project-dependent and subject to
          site-specific structural engineering and statutory approvals.
        </p>
      </div>
    </section>
  );
}

export function DevelopersEditorialSection() {
  return (
    <section className="bg-navy text-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
                08 &middot; For Developers, Builders &amp; Property Owners
              </p>
              <h2 className="mt-4 font-heading text-[38px] sm:text-[52px] lg:text-[64px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                Your development can be part of the Metro journey.
              </h2>
              <p className="mt-6 text-[18px] sm:text-[19px] leading-[1.6] text-white/85 max-w-[580px]">
                VYOMWAY works with developers and property owners to identify,
                assess and develop suitable pedestrian connections to Metro
                infrastructure.
              </p>
            </div>

            <ol className="divide-y divide-white/15 border-y border-white/15">
              {DEVELOPER_SEQUENCE.map((item) => (
                <li
                  key={item.step}
                  className="py-3.5 flex items-baseline gap-4"
                >
                  <span className="font-mono text-[12px] font-semibold text-energy-orange shrink-0">
                    {item.step}
                  </span>
                  <span className="text-[17px] font-medium text-white/95">
                    {item.label}
                  </span>
                </li>
              ))}
            </ol>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
              >
                Discuss a Connectivity Opportunity
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developers"
                className="inline-flex items-center gap-2 border border-white/35 px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                How We Work With Developers
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-white/15">
                <Image
                  src="/images/redesign/connectivity-possibilities.webp"
                  alt="Conceptual architectural visualization of a contemporary mixed-use commercial development directly connected to an elevated Metro station"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] text-white/60">
                Conceptual architectural visualization — all connections are
                subject to site survey, licensed engineering feasibility, and
                statutory authority approvals.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ResidentsEditorialSection() {
  return (
    <section className="bg-light-grey py-24 lg:py-32 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-7 order-2 lg:order-1">
            <figure>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                <Image
                  src="/images/redesign/human-participation-mumbai.webp"
                  alt="Mumbai commuters, families, and senior citizens walking comfortably along a shaded urban pedestrian walkway near a Metro corridor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] text-graphite/70">
                Illustrative urban pedestrian scene — every community submission
                is reviewed privately before any public update.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal
            delayMs={80}
            className="lg:col-span-5 order-1 lg:order-2 space-y-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              09 &middot; For Residents &amp; Commuters
            </p>
            <h2 className="font-heading text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
              Know a difficult route? Help us identify it.
            </h2>
            <p className="text-[18px] leading-[1.6] text-graphite">
              Tell us where the journey to your Metro station could be better.
            </p>
            <div className="pt-2">
              <Link
                href="/participate"
                className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-infra-blue"
              >
                Report a Connectivity Issue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-[13.5px] text-graphite/80">
              Select a Metro station, describe the walking barrier, and attach
              an optional photograph. All reports enter a moderated review
              process.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AuthoritiesEditorialSection() {
  return (
    <section className="bg-white py-24 lg:py-32 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              10 &middot; For Public Authorities
            </p>
            <h2 className="font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
              Better pedestrian connectivity needs collaboration.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.65] text-graphite">
              VYOMWAY seeks to support evidence-led identification and
              development of urban connectivity opportunities through
              collaboration with developers, communities, technical specialists
              and public authorities.
            </p>
            <div className="pt-2">
              <Link
                href="/participate?category=public_authority_metro"
                className="inline-flex items-center gap-2.5 border border-navy px-7 py-4 text-[15px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Institutional Collaboration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-graphite/75 pt-2 border-t border-border-grey">
              VYOMWAY is an independent private initiative of{" "}
              {SITE_CONFIG.parentCompany} and does not represent or hold
              endorsement from MMRDA, BMC, or any public authority.
            </p>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                <Image
                  src="/images/redesign/institutional-collaboration.webp"
                  alt="Urban planners and architects reviewing printed Mumbai transit corridor maps and site drawings around a studio table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] text-graphite/70">
                Editorial studio scene — structured station-area observations
                and preliminary feasibility coordination.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HomepageParticipationSection({
  liveEngagement,
}: {
  liveEngagement?: {
    totalSupport: number;
    totalApprovedSuggestions: number;
    activeProjects: number;
  } | null;
}) {
  return (
    <section className="bg-white py-24 lg:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                Public Participation
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                Mumbai&apos;s connectivity. Shaped together.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1 space-y-4">
              <p className="text-[18px] leading-[1.6] text-graphite">
                Know a difficult route? See an opportunity? Help us understand
                how Metro access can be improved.
              </p>
              <Link
                href="/atlas#station-studies"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Explore and Participate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-navy/20">
            <Link
              href="/atlas#station-studies"
              className="group py-8 md:pr-8 border-b md:border-b-0 md:border-r border-border-grey space-y-3 block"
            >
              <span className="font-mono text-[11.5px] font-semibold text-energy-orange">
                01
              </span>
              <h3 className="font-heading text-[26px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                Explore projects
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-graphite">
                Discover connectivity opportunities around selected Metro
                stations and express support where better walking access matters
                most.
              </p>
            </Link>

            <Link
              href="/atlas"
              className="group py-8 md:px-8 border-b md:border-b-0 md:border-r border-border-grey space-y-3 block"
            >
              <span className="font-mono text-[11.5px] font-semibold text-energy-orange">
                02
              </span>
              <h3 className="font-heading text-[26px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                Share your experience
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-graphite">
                Report a pedestrian access problem with an optional map pin or
                photograph, or suggest how a station connection could work
                better.
              </p>
            </Link>

            <Link
              href="/developers"
              className="group py-8 md:pl-8 space-y-3 block"
            >
              <span className="font-mono text-[11.5px] font-semibold text-energy-orange">
                03
              </span>
              <h3 className="font-heading text-[26px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                Partner with us
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-graphite">
                Developers, housing societies, and organisations can register
                interest to explore or support a Metro connectivity project.
              </p>
            </Link>
          </div>
        </Reveal>

        {liveEngagement &&
          (liveEngagement.totalSupport > 0 ||
            liveEngagement.totalApprovedSuggestions > 0) && (
            <div className="bg-light-grey border border-border-grey px-6 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] text-navy">
              <span>
                Live public engagement across{" "}
                <strong>{liveEngagement.activeProjects}</strong> station studies:
              </span>
              <div className="flex flex-wrap items-center gap-6">
                <span>
                  <strong>{liveEngagement.totalSupport}</strong> support
                  expressions
                </span>
                <span>
                  <strong>{liveEngagement.totalApprovedSuggestions}</strong>{" "}
                  approved suggestions
                </span>
              </div>
            </div>
          )}
      </div>
    </section>
  );
}

export function FinalClosingSection() {
  return (
    <section className="relative bg-navy text-white overflow-hidden">
      <div className="relative py-28 sm:py-36 lg:py-44">
        <Image
          src="/images/redesign/solution-direct-metro-link.webp"
          alt="Conceptual architectural visualization of an elevated pedestrian foot overbridge connecting a Mumbai Metro station across an arterial road"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[#051B38]/82"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[920px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#79C4EC]">
              Better connections are built together.
            </p>
            <h2 className="mt-5 font-heading text-[42px] sm:text-[62px] lg:text-[78px] font-extrabold leading-[1.0] tracking-[-0.035em] text-white">
              Let&apos;s make the journey better.
            </h2>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/20">
              <Link
                href="/atlas"
                className="group flex items-center justify-between gap-3 py-2 text-[17px] font-semibold text-white hover:text-energy-orange transition-colors"
              >
                <span>Explore connectivity opportunities</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="group flex items-center justify-between gap-3 py-2 text-[17px] font-semibold text-white hover:text-energy-orange transition-colors"
              >
                <span>Discuss a connectivity opportunity</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/participate"
                className="group flex items-center justify-between gap-3 py-2 text-[17px] font-semibold text-white hover:text-energy-orange transition-colors"
              >
                <span>Report an access problem</span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/65">
              <span>
                {SITE_CONFIG.brand} &mdash; {SITE_CONFIG.tagline}
              </span>
              <span>Conceptual architectural background visual</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

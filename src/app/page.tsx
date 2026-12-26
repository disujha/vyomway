import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Landmark,
  Handshake,
  Check,
  Compass,
  Layers,
  Clock3,
  FileText,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { InteractiveCorridorDiagram } from "@/components/InteractiveCorridorDiagram";
import { HomeFaq } from "@/components/HomeFaq";
import { HomeEnquiryForm } from "@/components/HomeEnquiryForm";

const AUDIENCE_PATHS = [
  {
    icon: Building2,
    title: "Real-Estate & Township Developers",
    benefit:
      "Turn nearby metro proximity into safe, sheltered daily access for residents and commercial tenants.",
    cta: "For Developers",
    href: "/developers",
  },
  {
    icon: Landmark,
    title: "Public Authorities & Transit Agencies",
    benefit:
      "Explore last-mile pedestrian links, multimodal access, and structured private-sector station interfaces.",
    cta: "Public Infrastructure",
    href: "/public-infrastructure",
  },
  {
    icon: Handshake,
    title: "Engineering & EPC Partners",
    benefit:
      "Collaborate across structural, bridge, architecture, MEP, safety, and civil execution packages.",
    cta: "Explore Partnerships",
    href: "/partnerships",
  },
];

const COMPACT_SOLUTIONS = [
  {
    title: "Elevated Walkways & Skywalks",
    image: "/images/elevated-walkway.webp",
    alt: "Illustrative elevated covered steel-and-glass pedestrian walkway over an Indian urban avenue",
    points: [
      "Weather-protected pedestrian bridges across arterial roads",
      "Direct concourse-to-development elevated alignment",
      "Accessible entry cores with lifts and escalators",
    ],
    href: "/solutions#elevated-walkways",
    tag: "Illustrative",
  },
  {
    title: "Integrated Access Infrastructure",
    image: "/images/integrated-access-terminal.webp",
    alt: "Illustrative modern passenger access terminal with glass lifts, escalators, and covered walkway",
    points: [
      "Passenger lifts, heavy-duty escalators, and travellators",
      "Sheltered transfer terminals across elevation changes",
      "Coordinated circulation, lighting, and upkeep access",
    ],
    href: "/solutions#integrated-access",
    tag: "Illustrative",
  },
  {
    title: "Automated Passenger Systems",
    image: "/images/automated-passenger-system.webp",
    alt: "Illustrative exploratory elevated guided passenger cabin linking a metro station and township",
    points: [
      "Dedicated elevated guideway concepts for longer spans",
      "Evaluated only where walking infrastructure falls short",
      "Exploratory — subject to feasibility and approvals",
    ],
    href: "/solutions#automated-systems",
    tag: "Exploratory · Illustrative",
  },
  {
    title: "Custom Connectivity Infrastructure",
    image: "/images/urban-infrastructure-future.webp",
    alt: "Illustrative integrated Indian urban district with multi-level walkways and transit hub",
    points: [
      "Hybrid pedestrian and assisted-access combinations",
      "Bespoke spans navigating flyovers, rail lines, or drains",
      "Phased integration around multi-parcel masterplans",
    ],
    href: "/solutions#custom-infrastructure",
    tag: "Illustrative",
  },
];

const FOUR_STEP_PROCESS = [
  {
    num: "01",
    title: "Understand",
    body: "Define the connectivity gap, commuter profile, development phasing, and stakeholder objectives.",
  },
  {
    num: "02",
    title: "Assess",
    body: "Review corridor distance, physical barriers, right-of-way, elevation, and feasible infrastructure options.",
  },
  {
    num: "03",
    title: "Design & Approve",
    body: "Structure multidisciplinary engineering briefs, authority interfaces, and statutory approval pathways.",
  },
  {
    num: "04",
    title: "Coordinate Delivery",
    body: "Align qualified specialist consultants, manufacturers, and EPC contractors through execution and handover.",
  },
];

const WHY_VYOMWAY_THREE = [
  {
    icon: Compass,
    title: "Problem-First, Not Product-Led",
    body: "We evaluate your site and passenger movement objectively—recommending walkways, access cores, hybrid links, or exploratory systems strictly on technical and commercial fit.",
  },
  {
    icon: Layers,
    title: "Single-Point Multidisciplinary Integration",
    body: "Urban connections cross structural, architectural, vertical transport, land, and authority boundaries. We align these moving parts into one structured development plan.",
  },
  {
    icon: Clock3,
    title: "Designed for Operations & Lifecycle Reliability",
    body: "Every concept weighs universal accessibility, monsoon and heat resilience, maintainability, and clear post-handover upkeep alongside initial capital cost.",
  },
];

const FIRST_DISCUSSION_DELIVERABLES = [
  {
    num: "01",
    title: "Initial Corridor & Barrier Review",
    body: "A practical walk-through of the distance, road or rail barriers, and metro station entry geometry around your site.",
  },
  {
    num: "02",
    title: "Shortlisted Infrastructure Options",
    body: "An honest view of which connectivity pathway—elevated walkway, integrated access core, hybrid link, or exploratory concept—merits deeper study.",
  },
  {
    num: "03",
    title: "Key Land, Authority & Risk Map",
    body: "Early visibility into right-of-way interfaces, statutory dependencies, and engineering inputs needed before committing design budgets.",
  },
  {
    num: "04",
    title: "Clear Feasibility Next-Step Scope",
    body: "A concrete outline of what a formal site survey, alignment study, and indicative cost evaluation would cover.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex items-center">
          <Image
            src="/images/hero-urban-connectivity.webp"
            alt="Illustrative architectural visualisation of a modern Indian metro station connected to a residential township by an elevated covered skywalk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Stronger dark contrast scrim for crisp readability across mobile & desktop */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#04162E]/96 via-[#062246]/90 to-[#082B55]/55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#04162E]/80 via-transparent to-[#04162E]/35"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-24 lg:py-28">
            <div className="max-w-2xl lg:max-w-3xl">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8AD0F5]">
                Urban Infrastructure &middot; Mobility &middot; Project Integration
              </p>

              <h1 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.06] tracking-[-0.025em] text-white">
                Connect Your Development to the Metro.
              </h1>

              <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.65] text-white/95 max-w-2xl">
                VYOMWAY plans and integrates covered skywalks, vertical access
                infrastructure, and guided passenger systems linking urban
                developments with metro stations and transport hubs.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#project-enquiry"
                  className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-4 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-[#D96E12]"
                >
                  Request a Connectivity Discussion
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/85 bg-navy/55 px-7 py-4 text-[16px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  View Solutions
                </Link>
              </div>
            </div>
          </div>

          <span className="absolute bottom-3 right-4 sm:right-8 bg-navy/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] uppercase text-white/80">
            Illustrative
          </span>
        </div>
      </section>

      {/* 2. THREE AUDIENCE CARDS DIRECTLY BELOW HERO */}
      <section
        aria-label="Choose your path"
        className="bg-light-grey border-b border-border-grey py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUDIENCE_PATHS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border border-border-grey border-t-3 border-t-navy p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <Icon
                        className="h-5 w-5 text-infra-blue shrink-0"
                        aria-hidden="true"
                      />
                      <h2 className="font-heading text-[18px] sm:text-[19px] font-bold text-navy leading-snug">
                        {card.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-[16px] leading-[1.65] text-graphite">
                      {card.benefit}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 border border-navy bg-white px-5 py-2.5 text-[15px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      {card.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM: SIDE-BY-SIDE BEFORE / AFTER (DIFFERENT VIEWPOINTS) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="The Connectivity Gap"
              title="A Metro Station Is Only as Accessible as Its Last Connection."
              description="Proximity does not equal access. Busy arterial roads, rail lines, drains, and broken footpaths often separate developments from nearby transit."
            />
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <figure className="border border-border-grey bg-light-grey flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/connectivity-challenge.webp"
                    alt="Illustrative scene of an Indian metro station separated from a residential township by a congested multi-lane road"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-graphite/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                    Before &middot; Disconnected
                  </span>
                  <span className="absolute bottom-3 right-3 bg-navy/80 px-2.5 py-0.5 text-[11px] uppercase tracking-[0.06em] text-white/90">
                    Illustrative
                  </span>
                </div>
                <figcaption className="p-6">
                  <h3 className="font-heading text-[20px] font-bold text-navy">
                    Fragmented Street Access
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.68] text-graphite">
                    Nearby rapid transit remains inconvenient when commuters
                    must cross multi-lane traffic, exposed roadsides, and
                    indirect boundaries on foot.
                  </p>
                </figcaption>
              </figure>

              <figure className="border border-navy/25 bg-white flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/elevated-walkway.webp"
                    alt="Illustrative covered elevated steel-and-glass pedestrian walkway linking a metro corridor across an urban boulevard"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                    After &middot; Connected
                  </span>
                  <span className="absolute bottom-3 right-3 bg-navy/80 px-2.5 py-0.5 text-[11px] uppercase tracking-[0.06em] text-white/90">
                    Illustrative
                  </span>
                </div>
                <figcaption className="p-6">
                  <h3 className="font-heading text-[20px] font-bold text-navy">
                    Integrated Elevated Connection
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.68] text-graphite">
                    A covered, grade-separated connection with vertical access
                    delivers direct, sheltered, and predictable everyday
                    movement.
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SOLUTIONS: FOUR COMPACT IMAGE CARDS (3 POINTS EACH) + LINK TO COMPARE SOLUTIONS */}
      <section className="bg-light-grey border-y border-border-grey py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Solutions"
                title="Infrastructure Matched to Each Site."
                description="We start with the connectivity problem—not a fixed product—and evaluate four core pathways."
              />
              <Link
                href="/compare-solutions"
                className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white shrink-0 self-start lg:self-end"
              >
                Compare Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {COMPACT_SOLUTIONS.map((sol) => (
                <article
                  key={sol.title}
                  className="bg-white border border-border-grey flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
                      <Image
                        src={sol.image}
                        alt={sol.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <span className="absolute bottom-3 right-3 bg-navy/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                        {sol.tag}
                      </span>
                    </div>
                    <div className="p-6 sm:p-7">
                      <h3 className="font-heading text-[21px] font-bold text-navy">
                        {sol.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {sol.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[16px] leading-[1.55] text-graphite"
                          >
                            <Check
                              className="h-4 w-4 text-infra-blue shrink-0 mt-1.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-6 sm:px-7 pb-6 pt-2">
                    <Link
                      href={sol.href}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-infra-blue transition-colors"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. ONE INTERACTIVE DIAGRAM: METRO -> WALKWAY -> ACCESS CORE -> DEVELOPMENT */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="How It Connects"
              title="One Continuous Journey From Station to Development."
              description="Every successful link integrates four elements—concourse tie-in, elevated span, vertical access core, and destination arrival."
            />
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10">
              <InteractiveCorridorDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PROCESS: ONE 4-STEP TIMELINE */}
      <section className="bg-light-grey border-y border-border-grey py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="Four Clear Steps From Site Problem to Coordinated Delivery."
              description="VYOMWAY leads project scoping, feasibility, and integration—and coordinates licensed specialist engineering consultants, technology providers, and EPC contractors for design sign-offs and construction."
            />
          </Reveal>

          <Reveal delayMs={70}>
            <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FOUR_STEP_PROCESS.map((step) => (
                <li
                  key={step.num}
                  className="bg-white border border-border-grey p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-border-grey">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-navy font-mono text-[13px] font-bold text-white">
                      {step.num}
                    </span>
                    <span className="h-[2px] w-10 bg-infra-blue" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.68] text-graphite">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY VYOMWAY: 3 FOCUSED POINTS */}
      <section className="bg-navy text-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Why VYOMWAY"
              title="Three Reasons Project Teams Engage Us Early."
              theme="dark"
            />
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/15 border border-white/15">
              {WHY_VYOMWAY_THREE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-navy p-8 sm:p-9">
                    <Icon
                      className="h-6 w-6 text-[#79C4EC]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-heading text-[21px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-white/82">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. WHAT YOU GET FROM A FIRST DISCUSSION */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="First Conversation"
                  title="What You Get From a First Discussion."
                  description="An initial technical call is structured to give your team practical clarity on whether a dedicated connectivity link is worth pursuing."
                />
                <div className="mt-8 flex items-center gap-3 text-[15px] text-graphite bg-light-grey border border-border-grey p-4">
                  <FileText
                    className="h-5 w-5 text-infra-blue shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Practical, site-specific input—no sales pitch for a single
                    hardware product.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {FIRST_DISCUSSION_DELIVERABLES.map((item) => (
                  <div
                    key={item.num}
                    className="border border-border-grey bg-light-grey/60 p-6 sm:p-7"
                  >
                    <span className="font-mono text-[13px] font-bold text-infra-blue">
                      {item.num}
                    </span>
                    <h3 className="mt-3 font-heading text-[19px] font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[16px] leading-[1.68] text-graphite">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. FAQ (Section 9 Team & Experience omitted per instruction as verified details were not supplied) */}
      <section className="bg-light-grey border-y border-border-grey py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4">
                <SectionHeading
                  eyebrow="Key Questions"
                  title="Practical Answers Before You Commit."
                  description="Straightforward context on costs, phasing, statutory approvals, land interfaces, and long-term maintenance."
                />
              </div>
              <div className="lg:col-span-8 bg-white border border-border-grey px-6 sm:px-8">
                <HomeFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. SHORT ENQUIRY FORM */}
      <section
        id="project-enquiry"
        className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Start a Discussion"
                  title="Request a Connectivity Discussion."
                  description="Share your site location and connectivity challenge. We will review the surrounding transit context and follow up to schedule an introductory conversation."
                />
                <div className="mt-8 border-t border-border-grey pt-6 space-y-3 text-[16px] text-graphite">
                  <p>
                    Need to share detailed corridor specifications or project
                    stage?{" "}
                    <Link
                      href="/contact"
                      className="font-semibold text-navy underline decoration-infra-blue underline-offset-4 hover:text-infra-blue transition-colors"
                    >
                      Use our full project assessment form
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <HomeEnquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

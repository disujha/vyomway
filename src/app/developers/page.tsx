import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DeveloperFaq } from "@/components/DeveloperFaq";
import {
  MetroToTownshipDiagram,
  StakeholderEcosystemDiagram,
} from "@/components/diagrams/TechnicalDiagrams";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "For Developers — Dedicated Connectivity Project Development",
  description:
    "VYOMWAY is a developer-side urban connectivity project development and integration partner helping real-estate developers, township owners, and commercial asset owners plan and coordinate dedicated connectivity infrastructure.",
  alternates: { canonical: "/developers" },
};

const EVALUATION_DIMENSIONS = [
  {
    num: "01",
    title: "Site Geography & Barriers",
    detail:
      "Arterial roads, railway corridors, urban drains, elevation differences, and station entry levels.",
  },
  {
    num: "02",
    title: "Passenger Profiles & Demand",
    detail:
      "Residential, office, retail, or campus movement patterns, peak loads, and universal accessibility.",
  },
  {
    num: "03",
    title: "Right-of-Way & Interfaces",
    detail:
      "Development boundaries, municipal road easements, pier zones, underground utilities, and station tie-ins.",
  },
  {
    num: "04",
    title: "Mode & Technology Fit",
    detail:
      "Objective comparison of walkways, access cores, automated cabins, ropeways, and hybrid systems.",
  },
  {
    num: "05",
    title: "Capital & Lifecycle Economics",
    detail:
      "Indicative structure, M&E, and long-term operations, energy, and maintenance considerations.",
  },
  {
    num: "06",
    title: "Statutory & Approval Path",
    detail:
      "Transit operators, municipal bodies, safety codes, and realistic institutional sequencing.",
  },
];

const ALTERNATIVES_CONSIDERED = [
  {
    group: "Connectivity Infrastructure",
    title: "Elevated Walkways, Skywalks & Integrated Access",
    summary:
      "Covered pedestrian bridges, lifts, escalators, travellators, and arrival terminals for direct, weather-protected walking and vertical access.",
  },
  {
    group: "Passenger Transport Systems",
    title: "Automated Passenger Systems, Ropeways & Guided Transport",
    summary:
      "Evaluated where corridor distance, grade separation, passenger demand, and operating economics warrant assessing specialised transport options—subject to feasibility and approvals.",
  },
  {
    group: "Integrated Project Solutions",
    title: "Hybrid & Phased Connectivity Infrastructure",
    summary:
      "Tailored multi-element infrastructure aligned to multi-phase township expansion, mixed-use podiums, and complex urban sites.",
  },
];

const APPOINTMENT_STAGES = [
  {
    num: "01",
    title: "Initial Project Assessment",
    description:
      "We review the development masterplan, surrounding transport hubs, physical barriers, land boundaries, and commercial objectives with your leadership and architect.",
    deliverable:
      "Connectivity Requirement Brief, barrier & interface map, and defined assessment boundaries.",
  },
  {
    num: "02",
    title: "Connectivity Option Evaluation",
    description:
      "We compare suitable alignments and infrastructure alternatives—walkways, integrated access cores, automated cabins, ropeways, or hybrid concepts—against technical and lifecycle realities.",
    deliverable:
      "Comparative Options Report covering preliminary alignments, indicative cost drivers, statutory dependencies, and recommended pathway.",
  },
  {
    num: "03",
    title: "Solution and Engineering Development",
    description:
      "Once an option is selected, we structure and coordinate formal engineering inputs across qualified structural, civil, architectural, MEP, traffic, and safety consultants.",
    deliverable:
      "Coordinated multidisciplinary design brief, integrated technical basis, and specialist engineering package alignment.",
  },
  {
    num: "04",
    title: "Implementation Planning and Procurement",
    description:
      "We support authority interface documentation, technical scope partitioning, vendor evaluation criteria, and EPC contracting structure aligned with your PMC.",
    deliverable:
      "Approval dependency roadmap, technical tender specifications, and specialist supplier / EPC shortlisting framework.",
  },
  {
    num: "05",
    title: "Project Integration and Delivery Coordination",
    description:
      "During execution by appointed EPC contractors and equipment suppliers, we coordinate cross-discipline technical interfaces between civil structures, access systems, and development boundaries.",
    deliverable:
      "Interface coordination schedule, technical review checkpoints, and operational handover readiness checklist.",
  },
];

const ENGAGEMENT_LEVELS = [
  {
    num: "01",
    title: "Initial Project Discussion",
    tag: "Introductory Conversation",
    detail:
      "A preliminary conversation to understand your site context, connectivity objective, and whether dedicated connectivity infrastructure merits formal evaluation.",
  },
  {
    num: "02",
    title: "Connectivity Opportunity Assessment",
    tag: "Separately Scoped Paid Engagement",
    detail:
      "A dedicated paid assessment covering site review, potential routes, infrastructure alternatives, preliminary technical constraints, and next-stage recommendations.",
  },
  {
    num: "03",
    title: "Detailed Project Development",
    tag: "Engineering & Delivery Coordination",
    detail:
      "Structured multidisciplinary engineering coordination, authority submission support, procurement scoping, and delivery integration with qualified consultants and EPC partners.",
  },
];

export default function DevelopersPage() {
  return (
    <>
      {/* 1. EDITORIAL DEVELOPER HERO */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[540px] sm:min-h-[600px] flex items-center">
          <Image
            src="/images/township-connectivity.webp"
            alt="Conceptual aerial scenario of a master-planned Indian residential township connected to a metro station corridor"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/95 via-[#082B55]/86 to-[#082B55]/45"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1220px] px-5 sm:px-8 py-20 sm:py-24 lg:py-28">
            <div className="max-w-[720px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
                For Real-Estate, Township &amp; Commercial Developers
              </p>
              <h1 className="mt-4 font-heading text-[38px] sm:text-[50px] lg:text-[58px] font-bold leading-[1.07] tracking-[-0.03em] text-white">
                Dedicated Connectivity Around Your Development.
              </h1>
              <p className="mt-6 text-[17px] sm:text-[18px] leading-[1.68] text-white/90 max-w-[620px]">
                VYOMWAY acts as your developer-side connectivity partner—helping
                plan, evaluate and coordinate elevated walkways, access systems,
                or specialised passenger transport linking your property with
                metro hubs, internal phases, and surrounding city destinations.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
                  className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-4 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#after-appointment"
                  className="inline-flex items-center justify-center border border-white/70 px-7 py-4 text-[15.5px] font-medium text-white transition-colors hover:bg-white hover:text-navy"
                >
                  How Appointment Works
                </a>
              </div>
            </div>
          </div>

          <span className="absolute bottom-3 right-5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/70">
            Conceptual scenario &middot; Illustrative
          </span>
        </div>
      </section>

      {/* 2. THE DEVELOPER'S CONNECTIVITY PROBLEM & WHY IT MATTERS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                  The Developer&apos;s Problem
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                  Proximity on a Map Does Not Guarantee Usable Access.
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-4 text-[16.5px] leading-[1.75] text-graphite">
                <p>
                  Large residential townships, office campuses, and mixed-use
                  developments are frequently situated within a few hundred
                  metres of metro corridors or major urban destinations—yet
                  remain cut off by multi-lane arterial highways, railway lines,
                  drains, heat and monsoon exposure, or fragmented footpaths.
                </p>
                <p>
                  Solving external or inter-parcel connectivity requires
                  disciplines outside standard real-estate construction: route
                  alignment, public right-of-way navigation, transit operator
                  interfaces, bridge or mobility engineering, and long-term
                  accessibility planning.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden bg-light-grey">
                  <Image
                    src="/images/connectivity-challenge.webp"
                    alt="Conceptual scenario of a metro corridor separated from residential towers by a congested road"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.07em] text-graphite/70">
                  Conceptual scenario — Arterial barrier separating transit and
                  development
                </figcaption>
              </figure>
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden bg-light-grey">
                  <Image
                    src="/images/people-connected-city.webp"
                    alt="Conceptual scenario of residents and commuters using a covered elevated walkway"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.07em] text-graphite/70">
                  Conceptual scenario — Sheltered barrier-free pedestrian
                  connection
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHAT VYOMWAY EVALUATES & ALTERNATIVES CONSIDERED */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                  Technical Evaluation Scope
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] font-bold leading-[1.12] text-navy">
                  What We Assess Before Recommending Infrastructure.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[16px] leading-[1.7] text-graphite">
                  Before a developer spends capital on detailed drawings or
                  vendor negotiations, we assess six practical site dimensions
                  and compare infrastructure alternatives without technology
                  bias.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-border-grey pt-10">
              {EVALUATION_DIMENSIONS.map((item) => (
                <div key={item.num}>
                  <span className="font-mono text-[11.5px] font-semibold text-infra-blue">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-heading text-[20px] font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-[1.68] text-graphite">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="bg-white border border-border-grey p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border-grey">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                    Technology-Neutral Spectrum
                  </p>
                  <h3 className="mt-1.5 font-heading text-[24px] font-bold text-navy">
                    Infrastructure Alternatives Evaluated
                  </h3>
                </div>
                <Link
                  href="/compare-solutions"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-infra-blue hover:text-navy transition-colors"
                >
                  Compare Solutions
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border-grey">
                {ALTERNATIVES_CONSIDERED.map((alt) => (
                  <div
                    key={alt.title}
                    className="py-6 lg:py-2 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                  >
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite/70">
                      {alt.group}
                    </p>
                    <h4 className="mt-2 font-heading text-[19px] font-semibold text-navy leading-snug">
                      {alt.title}
                    </h4>
                    <p className="mt-2.5 text-[15.5px] leading-[1.68] text-graphite">
                      {alt.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <MetroToTownshipDiagram />
          </Reveal>
        </div>
      </section>

      {/* 4. WHAT HAPPENS AFTER YOU APPOINT VYOMWAY? (5 STAGES + DELIVERABLES) */}
      <section
        id="after-appointment"
        className="bg-white py-20 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                Developer Execution Roadmap
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.12] text-navy">
                What Happens After You Appoint VYOMWAY?
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.72] text-graphite">
                A structured five-stage sequence designed to give developer
                leadership decision clarity, cost visibility, and disciplined
                specialist coordination at every gate.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <ol className="mt-14 border-t border-border-grey divide-y divide-border-grey">
              {APPOINTMENT_STAGES.map((stage) => (
                <li
                  key={stage.num}
                  className="py-9 lg:py-11 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-1">
                    <span className="font-heading text-[36px] lg:text-[42px] font-light leading-none text-navy/30">
                      {stage.num}
                    </span>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold text-navy leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-graphite">
                      {stage.description}
                    </p>
                  </div>
                  <div className="lg:col-span-6 lg:border-l lg:border-border-grey lg:pl-10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                      What the Developer Receives
                    </p>
                    <p className="mt-2 text-[16px] leading-[1.7] text-navy font-medium">
                      {stage.deliverable}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 5. SPECIALIST PARTNER SELECTION & IMPLEMENTATION CREDIBILITY */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#79C4EC]">
                  Partner Selection &amp; Delivery Model
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] font-bold leading-[1.14] text-white">
                  Independent Integration. Qualified Specialist Execution.
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-4 text-[16px] leading-[1.75] text-white/82">
                <p>
                  VYOMWAY&apos;s role is project development and integration
                  coordination. We do not manufacture passenger systems or
                  operate as a civil EPC contractor.
                </p>
                <p>
                  For each project, qualified structural consultants,
                  architects, MEP specialists, equipment suppliers, and EPC
                  contractors are evaluated and selected around the chosen
                  solution&apos;s technical scope, site constraints, and
                  statutory requirements—preserving competitive transparency for
                  the developer.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <StakeholderEcosystemDiagram />
          </Reveal>
        </div>
      </section>

      {/* 6. COMMERCIAL ENGAGEMENT CLARITY */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                Commercial Engagement Clarity
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[38px] font-bold leading-[1.14] text-navy">
                How Engagements Are Structured.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-graphite">
                Detailed site studies, route engineering, and specialist
                feasibility evaluations are separately scoped paid engagements
                and are not part of an introductory conversation.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 border-t border-border-grey divide-y lg:divide-y-0 lg:divide-x divide-border-grey">
              {ENGAGEMENT_LEVELS.map((lvl) => (
                <div
                  key={lvl.num}
                  className="py-8 lg:py-9 lg:px-8 first:lg:pl-0 last:lg:pr-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-semibold text-infra-blue">
                      {lvl.num}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-graphite/75">
                      {lvl.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-[22px] font-semibold text-navy">
                    {lvl.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-graphite">
                    {lvl.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. DEVELOPER FAQ (7 QUESTIONS) */}
      <section
        id="developer-faq"
        className="bg-light-grey border-y border-border-grey py-20 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
                  Developer FAQ
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[36px] font-bold leading-[1.15] text-navy">
                  Questions Developers Ask Before Starting.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-graphite">
                  Direct answers on working alongside your architect and PMC,
                  technology comparisons, engineering responsibility, EPC
                  delivery, and phasing.
                </p>
              </div>
              <div className="lg:col-span-8 bg-white border border-border-grey px-6 sm:px-8">
                <DeveloperFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. DEVELOPER CTA BAND */}
      <section className="bg-navy text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <h2 className="font-heading text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.14] text-white">
                Have a Connectivity Challenge Around Your Development?
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.72] text-white/82 max-w-2xl">
                Share your development location and the connectivity challenge
                you are considering. We can begin by understanding the site and
                identifying whether a dedicated infrastructure solution is worth
                exploring.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <Link
                href="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#DC6F12]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-mono text-[13px] text-white/75 hover:text-white transition-colors"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

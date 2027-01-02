import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  DraftingCompass,
  HardHat,
  Landmark,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ChallengeComparison } from "@/components/metrolink/ChallengeComparison";
import { SharedInfrastructureVisual } from "@/components/visuals/SharedInfrastructureVisual";
import { DownloadableResources } from "@/components/DownloadableResources";
import { WhatsAppContactButton } from "@/components/WhatsAppContactButton";
import { SITE_CONFIG } from "@/lib/site-config";

const ACCESS_GAP_ISSUES = [
  {
    index: "01",
    title: "Disconnected residential developments",
    detail:
      "Housing societies, townships, and commercial towers sit near metro lines on the map yet lack a direct, legible walking link to station gates.",
  },
  {
    index: "02",
    title: "Difficult road crossings",
    detail:
      "Multi-lane arterial roads, highway medians, and fast vehicular junctions turn short station approaches into hazardous crossings.",
  },
  {
    index: "03",
    title: "Indirect pedestrian routes",
    detail:
      "Compound walls, fragmented footpaths, and roundabout detours lengthen daily walks and push commuters onto short auto or cab rides.",
  },
  {
    index: "04",
    title: "Inadequate weather protection",
    detail:
      "Exposed street stretches leave daily commuters unprotected from intense summer heat and heavy seasonal monsoon rain.",
  },
  {
    index: "05",
    title: "Inaccessible station approaches",
    detail:
      "Broken kerbs, unassisted level changes, and stair-only bridges exclude senior citizens, wheelchair users, and families with strollers.",
  },
];

const SHARED_PRINCIPLES = [
  {
    code: "01",
    title: "Shared Corridor, Distributed Cost",
    detail:
      "Neighbouring residential developments, housing societies, institutions, and commercial properties share one coordinated pedestrian access corridor rather than attempting isolated plot-by-plot links.",
  },
  {
    code: "02",
    title: "Benefit-Assessed Participation",
    detail:
      "Contributions are structured through a project-specific benefit assessment reflecting proximity, direct podium tie-in, frontage, and expected user convenience — not assumed as equal splits.",
  },
  {
    code: "03",
    title: "Contracted Pre-Implementation",
    detail:
      "Participation terms, interface rights, capital milestones, and recurring operations governance are agreed clearly before construction commitments are made.",
  },
];

const STAKEHOLDER_CARDS = [
  {
    id: "authorities",
    icon: Landmark,
    accent: "border-t-urban-green",
    badge: "Public Authorities",
    badgeTone: "text-urban-green",
    title: "Public Authorities",
    points: [
      "A pipeline of identified connectivity opportunities.",
      "Potential mobilisation of private beneficiary capital.",
      "Reduced fragmentation of individual development proposals.",
      "Defined operations and maintenance arrangements.",
      "Potential project-specific development fees, concession payments or revenue sharing where legally permitted and expressly agreed.",
    ],
    ctaLabel: "For Public Authorities",
    ctaHref: "/public-authorities",
  },
  {
    id: "developers",
    icon: Building2,
    accent: "border-t-navy",
    badge: "Developers & Property Owners",
    badgeTone: "text-navy",
    title: "Developers",
    points: [
      "Improved metro accessibility.",
      "Shared infrastructure costs.",
      "Better integration of development projects.",
      "One coordinating project-development interface.",
    ],
    ctaLabel: "For Developers",
    ctaHref: "/developers",
  },
  {
    id: "communities",
    icon: Users,
    accent: "border-t-infra-blue",
    badge: "Housing Societies & Commuters",
    badgeTone: "text-infra-blue",
    title: "Communities",
    points: [
      "Safer pedestrian routes.",
      "Weather protection.",
      "Step-free accessibility.",
      "Improved connection to transport infrastructure.",
    ],
    ctaLabel: "For Communities",
    ctaHref: "/participate",
  },
  {
    id: "partners",
    icon: Wrench,
    accent: "border-t-energy-orange",
    badge: "Engineers, Architects & EPC",
    badgeTone: "text-energy-orange",
    title: "Technical Partners",
    points: [
      "Structured project opportunities.",
      "Early engineering participation.",
      "Coordination through a defined project-development process.",
    ],
    ctaLabel: "Partner With VyomWay",
    ctaHref: "/contact?route=technical_partnership",
  },
];

const SIX_STAGE_PROCESS = [
  {
    step: "01",
    title: "Identify station catchment",
    detail:
      "Screen operational, under-construction, and planned metro stations to map urban density, arterial corridors, and daily transit demand.",
  },
  {
    step: "02",
    title: "Map access gaps and beneficiaries",
    detail:
      "Document physical crossing barriers, walking detours, and surrounding developments, housing societies, and institutions within the catchment.",
  },
  {
    step: "03",
    title: "Aggregate interested participants",
    detail:
      "Convene neighbouring developers, property owners, housing societies, and institutional stakeholders around one shared access opportunity.",
  },
  {
    step: "04",
    title: "Structure feasibility and financial participation",
    detail:
      "Evaluate site-appropriate solutions, align benefit-assessed capital contributions, and establish maintenance and legal participation terms.",
  },
  {
    step: "05",
    title: "Coordinate authorities, engineering and implementation",
    detail:
      "Align statutory submissions and station interfaces with public authorities while coordinating licensed design specialists and qualified EPC delivery.",
  },
  {
    step: "06",
    title: "Establish lifecycle operations and maintenance",
    detail:
      "Put contracted maintenance SLAs, lift availability tracking, lighting, monsoon drainage, and periodic inspections in place for long-term reliability.",
  },
];

const CORE_CAPABILITIES = [
  "Urban connectivity opportunity identification",
  "Station catchment analysis",
  "Beneficiary aggregation",
  "Project and financial structuring",
  "Public authority and institutional coordination",
  "Engineering and EPC partner coordination",
  "Infrastructure lifecycle management",
];

const METROLINK_CAPABILITIES = [
  {
    code: "01",
    title: "Interactive 3D Model",
    detail: "Inspect all 21 structural, canopy, facade, and vertical-access assemblies in real time.",
    href: "/metrolink#interactive-3d-experience",
  },
  {
    code: "02",
    title: "Structural Alternatives",
    detail: "Compare intermediate-pier spans against clear-span truss/box frames for arterial crossings.",
    href: "/metrolink#structural-alternatives",
  },
  {
    code: "03",
    title: "Reference Drawings",
    detail: "Review seven zoomable schematic CAD sheets prepared on a common preliminary ML-01 basis.",
    href: "/metrolink#technical-drawings",
  },
  {
    code: "04",
    title: "Design Configurator",
    detail: "Explore span, enclosure, vertical access, and architectural finish combinations interactively.",
    href: "/metrolink#design-configurator",
  },
  {
    code: "05",
    title: "Proposed Lifecycle Monitoring Concepts",
    detail: "Illustrative asset-visibility concept using sample data — never implying live monitored assets.",
    href: "/metrolink#vyomway-insight",
  },
];

const GOVERNANCE_ROLES = [
  {
    code: "01",
    role: "VyomWay",
    badge: "Urban Connectivity Development Partner",
    icon: Compass,
    detail:
      "Project origination, stakeholder aggregation, structuring, coordination and lifecycle management.",
  },
  {
    code: "02",
    role: "Licensed Specialists",
    badge: "Independent Design & Certification",
    icon: DraftingCompass,
    detail:
      "Structural engineering, traffic planning, architecture, professional certification and independent safety review.",
  },
  {
    code: "03",
    role: "EPC Partners",
    badge: "Construction & Commissioning",
    icon: HardHat,
    detail:
      "Fabrication, civil construction, erection and commissioning.",
  },
  {
    code: "04",
    role: "Public Authorities",
    badge: "Statutory Jurisdiction & Oversight",
    icon: Landmark,
    detail:
      "Land, right-of-way, statutory permissions, station interfaces and regulatory oversight.",
  },
];

/**
 * SECTION 2 — THE URBAN ACCESS GAP (White)
 */
export function UrbanAccessGapSection() {
  return (
    <section className="bg-white py-20 lg:py-26 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Section 02 &middot; The Urban Access Gap
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Great Metro Systems Still Struggle at the Final Connection.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-[16.5px] sm:text-[18px] leading-[1.64] text-graphite max-w-[620px]">
                Even where stations are operational, pedestrians routinely face
                physical barriers between metro exits and surrounding
                developments. Solving the last connection requires coordinated
                urban planning—not ad-hoc construction.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Five Core Urban Access Barriers */}
        <Reveal delayMs={45}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ACCESS_GAP_ISSUES.map((item) => (
              <div
                key={item.index}
                className="border border-border-grey border-t-2 border-t-navy bg-light-grey/45 p-5 space-y-2"
              >
                <span className="font-mono text-[11px] font-bold text-energy-orange">
                  {item.index}
                </span>
                <h3 className="font-heading text-[17.5px] font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interactive Before-and-After Visual */}
        <Reveal delayMs={80}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-navy font-semibold">
                Before &amp; After Illustrative Comparison
              </p>
              <p className="font-mono text-[11px] text-steel-grey">
                Illustrative urban contrast &mdash; site interventions depend on
                feasibility and approvals
              </p>
            </div>
            <ChallengeComparison />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 3 — THE SHARED INFRASTRUCTURE MODEL (Light Grey)
 */
export function SharedInfrastructureSection() {
  return (
    <section
      id="shared-model"
      className="bg-light-grey py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                Section 03 &middot; The Shared Infrastructure Model
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                One Connection. Multiple Beneficiaries.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1 space-y-3">
              <p className="text-[16.5px] leading-[1.64] text-graphite max-w-[620px]">
                Neighbouring residential developments, housing societies,
                institutions, and commercial properties often share the exact
                same access barrier to a metro station. Participating in one
                shared pedestrian corridor makes infrastructure practical,
                coordinated, and maintainable.
              </p>
              <Link
                href="/developers#shared-model"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors"
              >
                Explore the shared participation model
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={55}>
          <SharedInfrastructureVisual
            labels={{
              developerA: "Residential Development",
              developerB: "Housing Society",
              developerC: "Commercial / Institution",
              sharedInfrastructure: "Shared Pedestrian Access Corridor",
              metroStation: "Metro Station",
            }}
            caption="Illustrative architectural concept — neighbouring developments, housing societies, institutions, and commercial properties participating in one shared pedestrian access corridor to a metro station."
          />
        </Reveal>

        <Reveal delayMs={90}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHARED_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-border-grey border-t-3 border-t-navy p-6 space-y-2.5"
              >
                <span className="font-mono text-[11px] font-bold text-energy-orange">
                  {item.code}
                </span>
                <h3 className="font-heading text-[19px] font-bold text-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 4 — WHAT EACH STAKEHOLDER GAINS (White)
 */
export function StakeholderGainsSection() {
  return (
    <section className="bg-white py-20 lg:py-26 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Section 04 &middot; Aligned Urban Ecosystem
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                What Each Stakeholder Gains.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.64] text-graphite">
                Shared pedestrian infrastructure works when public authorities,
                property owners, daily commuters, and technical specialists each
                see clear, realistic alignment.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STAKEHOLDER_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.id} delayMs={idx * 45}>
                <article
                  className={`border border-border-grey border-t-3 ${card.accent} bg-light-grey/35 p-7 sm:p-8 h-full flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] ${card.badgeTone}`}
                      >
                        {card.badge}
                      </span>
                      <Icon
                        className={`h-5 w-5 ${card.badgeTone}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-heading text-[24px] sm:text-[26px] font-bold text-navy leading-tight">
                      {card.title}
                    </h3>
                    <ul className="space-y-2.5 text-[14.5px] leading-[1.6] text-graphite">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 bg-energy-orange shrink-0"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border-grey">
                    <Link
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-navy hover:text-energy-orange transition-colors"
                    >
                      {card.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="border-l-4 border-navy bg-light-grey px-5 py-4 text-[13.5px] leading-relaxed text-graphite">
          <strong className="text-navy">Commercial realism:</strong> VyomWay
          does not promise guaranteed financial returns, ridership volumes, or
          property value appreciation. Project participation is assessed on
          practical pedestrian utility, site feasibility, shared capital
          structure, and statutory approvals.
        </p>
      </div>
    </section>
  );
}

/**
 * SECTION 5 — HOW VYOMWAY WORKS (Light Grey)
 */
export function HowVyomWayWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-light-grey py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Section 05 &middot; How VyomWay Works
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Six Stages From Catchment Screening to Lifecycle Care.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.64] text-graphite">
                VyomWay operates as an Urban Connectivity Development Partner —
                not a conventional construction contractor, advertising agency,
                or real estate developer.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Clean Architectural 6-Stage Process Flow Diagram */}
        <Reveal delayMs={45}>
          <div className="bg-white border border-border-grey p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border-grey">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy font-semibold">
                End-to-End Connectivity Development Process
              </p>
              <span className="font-mono text-[10.5px] text-steel-grey">
                Origination &rarr; Aggregation &rarr; Structuring &rarr; Delivery &rarr; Operations
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SIX_STAGE_PROCESS.map((stage, idx) => (
                <li
                  key={stage.step}
                  className="relative border border-border-grey bg-light-grey/40 p-6 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-navy px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                        STAGE {stage.step}
                      </span>
                      {idx < SIX_STAGE_PROCESS.length - 1 && (
                        <ArrowRight
                          className="h-4 w-4 text-energy-orange hidden lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="font-heading text-[19px] font-bold text-navy leading-snug pt-1">
                      {stage.title}
                    </h3>
                    <p className="text-[14px] leading-[1.62] text-graphite">
                      {stage.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Core Capabilities Strip */}
            <div className="pt-5 border-t border-border-grey space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-infra-blue font-semibold">
                VyomWay Core Capabilities
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="border border-border-grey bg-light-grey px-3 py-1.5 text-[12.5px] font-medium text-navy"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 6 — FUNDING AND SUSTAINABILITY (Dark Navy)
 */
export function FundingAndSustainabilitySection() {
  return (
    <section
      id="funding-sustainability"
      className="bg-navy text-white py-20 lg:py-26 border-b border-white/10 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                Section 06 &middot; Funding &amp; Sustainability
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-white">
                Structured to Build. Ring-Fenced to Maintain.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.64] text-white/82">
                Pedestrian infrastructure fails when operations are treated as
                an afterthought. VyomWay separates initial capital, recurring
                maintenance, secondary commercial potential, and any separate
                authority fee or concession arrangements.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Three Distinct Funding Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Reveal delayMs={40}>
            <div className="border border-white/15 border-t-3 border-t-energy-orange bg-navy-dark p-7 h-full space-y-3">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-energy-orange">
                01 &middot; Initial Capital
              </span>
              <h3 className="font-heading text-[22px] font-bold text-white">
                Initial Capital
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-white/80">
                Project-specific beneficiary contributions from participating
                developments, housing societies, and institutions, alongside
                other agreed project funding sources, structured prior to
                construction.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="border border-white/15 border-t-3 border-t-[#4FB592] bg-navy-dark p-7 h-full space-y-3">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#8CD9BE]">
                02 &middot; Ongoing Operations
              </span>
              <h3 className="font-heading text-[22px] font-bold text-white">
                Ongoing Operations
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-white/80">
                Contracted maintenance and operating contributions covering
                preventive lift upkeep, architectural lighting, monsoon
                drainage, structural inspections, and daily housekeeping.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="border border-white/15 border-t-3 border-t-[#79C4EC] bg-navy-dark p-7 h-full space-y-3">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#79C4EC]">
                03 &middot; Secondary &amp; Permitted Only
              </span>
              <h3 className="font-heading text-[22px] font-bold text-white">
                Supplementary Commercial Potential
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-white/80">
                Advertising, retail, sponsorship, and other approved commercial
                opportunities — treated strictly as secondary supporting
                options. Public access, unobstructed movement, and pedestrian
                safety always remain priorities.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Separate Authority Participation Model — Explicitly Distinguished from Maintenance */}
        <Reveal delayMs={120}>
          <div className="border border-[#8CD9BE]/35 bg-white/[0.05] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8CD9BE] font-semibold">
                Separate Authority Participation Model
              </p>
              <h3 className="font-heading text-[22px] sm:text-[25px] font-bold text-white leading-snug">
                Maintenance Payments Are Distinct From Authority Concession Payments.
              </h3>
              <p className="text-[14.5px] leading-[1.68] text-white/82">
                Where formally agreed and legally permissible under applicable
                metro or municipal frameworks, a project may incorporate a
                separate authority participation arrangement involving prescribed
                development fees, concession payments, or revenue sharing. These
                statutory or contractual payments are structured and accounted
                for separately from contracted operations and maintenance
                contributions so asset upkeep is never compromised.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 text-[13.5px]">
              <div className="border border-white/15 bg-navy-dark p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8CD9BE] block">
                  Operations &amp; Maintenance Account
                </span>
                <p className="mt-1 text-white/85">
                  Dedicated to lift uptime, lighting, cleaning, drainage, and
                  structural inspections.
                </p>
              </div>
              <div className="border border-dashed border-energy-orange/60 bg-navy-dark p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-energy-orange block">
                  Authority Fee / Concession Framework (Separate)
                </span>
                <p className="mt-1 text-white/85">
                  Applicable only where legally permissible and expressly agreed
                  with the relevant public authority.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * SECTION 8 — METROLINK ENGINEERING REFERENCE (White)
 */
export function MetroLinkReferenceSection() {
  return (
    <section className="bg-white py-20 lg:py-26 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                Section 08 &middot; MetroLink ML-01 Engineering Reference
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                A Preliminary Architectural &amp; Engineering Reference Platform.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1 space-y-3">
              <p className="text-[16px] leading-[1.64] text-graphite">
                Where site barriers warrant a grade-separated elevated walkway,
                MetroLink ML-01 provides a modular architectural and engineering
                reference baseline for early stakeholder and technical review.
              </p>
              <Link
                href="/metrolink"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors"
              >
                Explore MetroLink ML-01 Interactive Reference
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Mandatory Clear Conceptual Disclaimer Banner */}
        <div className="border-l-4 border-energy-orange bg-[#FFF8F1] border border-energy-orange/30 px-5 py-4 text-[14px] text-navy">
          <strong>Conceptual reference platform.</strong> Not a certified,
          construction-ready or site-specific design. All illustrative
          monitoring values shown in VyomWay Insight are{" "}
          <strong>sample data</strong> and do not imply live monitored
          infrastructure assets.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[380px] border border-border-grey overflow-hidden bg-navy">
            <Image
              src="/images/metrolink/hero-exterior.webp"
              alt="Illustrative architectural rendering of VyomWay MetroLink ML-01 conceptual elevated pedestrian reference platform"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 bg-navy/92 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8CD9BE]">
              MetroLink ML-01 &middot; Conceptual Reference
            </span>
            <span className="absolute bottom-3 left-3 right-3 bg-[#051D3B]/88 px-3 py-2 font-mono text-[10.5px] text-white/90">
              Conceptual reference platform. Not a certified, construction-ready
              or site-specific design.
            </span>
          </div>

          <div className="lg:col-span-6 divide-y divide-border-grey border border-border-grey bg-light-grey/35">
            {METROLINK_CAPABILITIES.map((cap) => (
              <Link
                key={cap.code}
                href={cap.href}
                className="group p-5 flex items-start justify-between gap-4 hover:bg-white transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[11px] font-bold text-energy-orange pt-1">
                    {cap.code}
                  </span>
                  <div>
                    <h3 className="font-heading text-[17.5px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                      {cap.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-graphite">
                      {cap.detail}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-navy/50 group-hover:text-energy-orange shrink-0 mt-1 transition-colors"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 9 — GOVERNANCE AND ROLE BOUNDARIES (Light Grey)
 */
export function GovernanceRoleBoundariesSection() {
  return (
    <section className="bg-light-grey py-20 lg:py-26 border-b border-border-grey">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Section 09 &middot; Governance &amp; Role Boundaries
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Clear Institutional Accountability at Every Stage.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.64] text-graphite">
                VyomWay separates project development and lifecycle coordination
                from licensed engineering certification, physical construction,
                and statutory government oversight.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GOVERNANCE_ROLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="bg-white border border-border-grey border-t-3 border-t-navy p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-energy-orange">
                    {item.code}
                  </span>
                  <Icon
                    className="h-4 w-4 text-infra-blue"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel-grey">
                  {item.badge}
                </p>
                <h3 className="font-heading text-[20px] font-bold text-navy">
                  {item.role}
                </h3>
                <p className="text-[14px] leading-[1.65] text-graphite">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5 max-w-4xl">
            <ShieldCheck
              className="h-5 w-5 text-[#8CD9BE] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[14.5px] leading-[1.68] text-white/88">
              <strong className="text-white">
                Independent private initiative:
              </strong>{" "}
              VyomWay ({SITE_CONFIG.parentAttribution}) is an independent
              private initiative and does <strong>not</strong> claim government
              endorsement, existing concessions, or completed infrastructure
              deliveries.
            </p>
          </div>
          <Link
            href="/about#governance"
            className="inline-flex items-center gap-2 border border-white/40 px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white hover:text-navy transition-colors shrink-0 self-start lg:self-center"
          >
            Company &amp; Governance
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 10 — FINAL CALL TO ACTION (Dark Navy)
 */
export function FinalClosingSection() {
  return (
    <section className="relative bg-navy-dark text-white overflow-hidden">
      <div className="relative py-20 lg:py-26">
        <Image
          src="/images/vw-solutions-pedestrian-corridor.webp"
          alt="Illustrative architectural rendering of an integrated urban pedestrian corridor linking developments and metro transit"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-15"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#051D3B]/95 via-[#051D3B]/92 to-[#051D3B]/98"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                {SITE_CONFIG.tagline}
              </p>
              <h2 className="font-heading text-[36px] sm:text-[50px] lg:text-[60px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
                Let&apos;s Identify the Next Connectivity Opportunity.
              </h2>
              <p className="text-[17px] leading-[1.64] text-white/84 max-w-[620px]">
                Start with a concise conversation—whether you represent a
                development or housing society, a public transit or municipal
                authority, or a specialist engineering and EPC organisation.
              </p>

              {/* Three Explicit Action Routes */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?route=project_enquiry"
                  className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Discuss a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?route=public_authority"
                  className="inline-flex items-center gap-2 border border-white/50 bg-white/[0.06] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
                >
                  Explore Institutional Partnership
                </Link>
                <Link
                  href="/contact?route=technical_partnership"
                  className="inline-flex items-center gap-2 border border-white/35 px-6 py-3.5 text-[14.5px] font-semibold text-white/90 hover:border-white hover:text-white transition-colors"
                >
                  Become an Infrastructure Partner
                </Link>
              </div>
            </Reveal>

            {/* Direct Contact Panel */}
            <Reveal delayMs={60} className="lg:col-span-5">
              <div className="border border-white/15 bg-white/[0.05] p-6 sm:p-7 space-y-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#79C4EC] font-semibold">
                  Direct Contact Details
                </p>
                <div className="space-y-3 text-[15px]">
                  <a
                    href={`mailto:${SITE_CONFIG.founderEmail}`}
                    className="flex items-center gap-3 font-semibold text-white hover:text-[#79C4EC] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#79C4EC] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.founderEmail}</span>
                    <span className="font-mono text-[10.5px] text-white/55 font-normal">
                      ({SITE_CONFIG.founderName})
                    </span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="flex items-center gap-3 font-semibold text-white hover:text-[#79C4EC] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#79C4EC] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contactPhoneHref}
                    className="flex items-center gap-3 font-mono text-[15px] font-semibold text-white hover:text-[#8CD9BE] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#8CD9BE] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactPhone}</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                  <WhatsAppContactButton
                    variant="dark"
                    label="WhatsApp Contact"
                  />
                  <span className="font-mono text-[10px] text-white/55">
                    {SITE_CONFIG.parentAttribution}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Downloadable Brochures */}
          <div className="pt-10 border-t border-white/15">
            <DownloadableResources variant="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ConnectivityAssessmentFlowDiagram } from "@/components/diagrams/TechnicalDiagrams";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About VYOMWAY — Metro Access Infrastructure Development & Management",
  description:
    "VYOMWAY bridges the gap between urban transit and the places people live, work, and visit by developing shared metro-access infrastructure with property owners, engineering partners, and public authorities.",
  alternates: { canonical: "/about" },
};

const FOUR_PILLARS = [
  {
    code: "01",
    phase: "PLANNING",
    title: "Urban connectivity planning",
    detail:
      "Mapping metro stations, surrounding residential and commercial catchments, pedestrian barriers, and opportunities where shared infrastructure unlocks daily walkability.",
    imageSrc: "/images/vw-process-identify.webp",
    imageAlt:
      "Aerial architectural view of an urban metro corridor surrounded by residential and commercial buildings",
    caption: "Illustrative urban corridor planning",
  },
  {
    code: "02",
    phase: "COLLABORATION",
    title: "Collaborative project development",
    detail:
      "Bringing neighbouring property owners, developers, and building stakeholders together around shared capital structuring, benefit allocation, and pre-implementation agreements.",
    imageSrc: "/images/vw-process-structure.webp",
    imageAlt:
      "Architects, engineers, and property stakeholders reviewing urban connectivity plans and a physical architectural site model",
    caption: "Illustrative planning & stakeholder coordination",
  },
  {
    code: "03",
    phase: "ENGINEERING",
    title: "Technical & delivery coordination",
    detail:
      "Coordinating licensed structural engineers, architects, traffic specialists, modular fabricators, EPC contractors, and statutory approvals cleanly through handover.",
    imageSrc: "/images/vw-process-develop.webp",
    imageAlt:
      "Illustrative construction scene showing modular steel pedestrian walkway assembly under engineering supervision",
    caption: "Illustrative modular construction coordination",
  },
  {
    code: "04",
    phase: "OPERATIONS",
    title: "Long-term operations management",
    detail:
      "Embedding lift uptime, lighting, monsoon drainage, structural inspections, housekeeping, and owner reporting into the asset lifecycle from inception.",
    imageSrc: "/images/vw-operations-monitoring.webp",
    imageAlt:
      "Operations engineers reviewing pedestrian infrastructure monitoring telemetry and maintenance status",
    caption: "Illustrative asset operations environment",
  },
];

const SPECIALIST_PARTNERS = [
  {
    code: "01",
    title: "Structural & Bridge Engineering",
    detail:
      "Steel, composite, and concrete footbridge specialists handling spans, seismic detailing, and independent proof-checking.",
  },
  {
    code: "02",
    title: "Civil & EPC Contractors",
    detail:
      "Turnkey bridge and civil contractors experienced in urban foundations, factory steel fabrication, and low-disruption modular erection.",
  },
  {
    code: "03",
    title: "Architecture & Urban Design",
    detail:
      "Practices shaping contextual civic identity, coastal monsoon shading, natural ventilation, and barrier-free public realms.",
  },
  {
    code: "04",
    title: "MEP, Lifts & Smart Monitoring",
    detail:
      "Specialists covering public passenger lifts, outdoor-rated escalators, power distribution, architectural LED lighting, and condition telemetry.",
  },
  {
    code: "05",
    title: "Commercial Media & Retail Operators",
    detail:
      "Specialised urban media and curated commuter retail partners engaged selectively where separate statutory permissions are secured.",
  },
  {
    code: "06",
    title: "Operations & Facility Management",
    detail:
      "Preventive maintenance, lift AMC, housekeeping, and security partners supporting multi-decade asset quality and commuter safety.",
  },
];

const ROLE_BOUNDARIES = [
  {
    role: "VYOMWAY",
    scope: "Metro-access infrastructure development & management",
    detail:
      "Identifies connectivity opportunities, structures collaborative multi-owner projects, coordinates licensed specialists and EPC delivery, and plans long-term asset operations.",
  },
  {
    role: "Licensed Engineers, Architects & Traffic Specialists",
    scope: "Independent technical design & certification",
    detail:
      "Qualified structural engineers, architects, surveyors, and transport planners execute formal calculations, working drawings, safety audits, and professional certifications.",
  },
  {
    role: "Qualified EPC & Fabrication Partners",
    scope: "Fabrication, civil construction & erection",
    detail:
      "Independent civil and bridge contractors execute off-site steel fabrication, foundation works, on-site installation, quality assurance, and site safety compliance.",
  },
  {
    role: "Metro & Statutory Authorities",
    scope: "Statutory review, NOCs & approvals",
    detail:
      "Metro rail operators (such as MMRDA, MMRC, MMMOCL), municipal corporations (such as BMC), and road/traffic agencies retain sole statutory jurisdiction and approval authority.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Large Cityscape Architectural Hero */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[540px] sm:min-h-[620px] flex items-end">
          <Image
            src="/images/vw-solutions-pedestrian-corridor.webp"
            alt="Illustrative architectural rendering of a professionally planned pedestrian connection integrated into a modern cityscape with landscaped public spaces and elevated metro transit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/92 via-[#051B38]/62 to-[#051B38]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/58 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
              About {SITE_CONFIG.brand} &middot; {SITE_CONFIG.parentCompany}
            </p>
            <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[74px] font-extrabold leading-[1.01] tracking-[-0.035em] text-white max-w-4xl">
              Bridging Urban Transit and Everyday Destinations.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.6] text-white/88 max-w-3xl">
              VYOMWAY is focused on bridging the gap between urban transit and
              the places people live, work and visit.
            </p>
            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
              <a
                href="#approach"
                className="hover:text-[#8CD9BE] transition-colors"
              >
                Our Identity &amp; Approach
              </a>
              <a
                href="#partnerships"
                className="hover:text-[#8CD9BE] transition-colors"
              >
                Ecosystem Partners
              </a>
              <a
                href="#governance"
                className="hover:text-[#8CD9BE] transition-colors"
              >
                Role Boundaries
              </a>
              <Link
                href="/public-authorities"
                className="hover:text-[#8CD9BE] transition-colors"
              >
                For Public Authorities &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Positioning & Narrative */}
      <section
        id="approach"
        className="bg-white py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Metro Access Infrastructure Development &amp; Management
                </p>
                <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  The bridge is one component. The real product is the
                  connection.
                </h2>
                <div className="pt-5 border-t border-border-grey space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel-grey">
                    Venture Background
                  </p>
                  <p className="font-heading text-[18px] font-bold text-navy">
                    {SITE_CONFIG.parentAttribution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="font-heading text-[21px] sm:text-[24px] font-semibold leading-[1.42] tracking-[-0.02em] text-navy">
                  We develop integrated metro-access infrastructure by bringing
                  together property owners, developers, engineering partners and
                  public authorities.
                </p>
                <p className="text-[16.5px] leading-[1.72] text-graphite">
                  Our approach combines connectivity planning, shared
                  infrastructure development, technical coordination and
                  long-term operations. A metro-access link should not be
                  treated as an isolated construction tender — when framed as
                  shared urban infrastructure across neighbouring properties, it
                  becomes technically, commercially, and operationally
                  achievable.
                </p>
                <p className="text-[15.5px] leading-[1.72] text-graphite">
                  VYOMWAY is an independent urban infrastructure development
                  initiative rather than a steel fabrication shop, standalone
                  EPC contractor, or advertising agency. Engineering and
                  construction are essential capabilities coordinated alongside
                  commercial structuring, statutory alignment, and long-term
                  asset management.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Four Image-Led Supporting Disciplines */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
              {FOUR_PILLARS.map((item) => (
                <article
                  key={item.code}
                  className="border border-border-grey bg-light-grey/40 flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full bg-navy">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-navy/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      {item.code} &middot; {item.phase}
                    </span>
                  </div>
                  <div className="p-5 space-y-2 flex-1">
                    <p className="font-mono text-[10px] text-steel-grey">
                      {item.caption}
                    </p>
                    <h3 className="font-heading text-[19px] font-bold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-graphite">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <ConnectivityAssessmentFlowDiagram />
          </Reveal>
        </div>
      </section>

      {/* Specialist & Ecosystem Partners */}
      <section
        id="partnerships"
        className="bg-light-grey py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Infrastructure Ecosystem Partners
                </p>
                <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  Coordinating specialist engineering, construction, commercial
                  and operations partners.
                </h2>
                <p className="mt-4 text-[16.5px] leading-[1.65] text-graphite">
                  Delivering and managing metro-access infrastructure requires
                  deep specialist capability across six domains. We welcome
                  capability introductions as corridor opportunities advance.
                </p>
              </div>
              <Link
                href="/contact?orgType=epc_contractor&requirement=engineering_epc_partnership"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors shrink-0"
              >
                Introduce Your Capability
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIALIST_PARTNERS.map((p) => (
              <div
                key={p.code}
                className="bg-white border border-border-grey p-7 space-y-2.5"
              >
                <span className="font-mono text-[11px] font-bold text-infra-blue">
                  {p.code}
                </span>
                <h3 className="font-heading text-[20px] font-bold text-navy leading-snug">
                  {p.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-graphite">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[13.5px] leading-relaxed text-graphite/85 max-w-4xl">
            <strong className="text-navy">Factual accuracy note:</strong> The
            domains above describe the specialist partner categories VYOMWAY
            coordinates on project opportunities — not a claim of pre-contracted
            vendor alliances or completed joint ventures. Teams are appointed
            specifically for each project.
          </p>
        </div>
      </section>

      {/* Governance & Clear Role Boundaries */}
      <section
        id="governance"
        className="bg-navy text-white py-20 lg:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              Transparency &amp; Institutional Integrity
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Clear boundaries across development, engineering, construction and
              statutory approvals.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROLE_BOUNDARIES.map((item) => (
              <div
                key={item.role}
                className="border border-white/15 bg-white/5 p-7 sm:p-8 space-y-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-energy-orange">
                  {item.scope}
                </p>
                <h3 className="font-heading text-[22px] font-bold text-white">
                  {item.role}
                </h3>
                <p className="text-[15px] leading-[1.68] text-white/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-[14px] leading-relaxed text-white/72 max-w-2xl">
              VYOMWAY is an independent private initiative of{" "}
              {SITE_CONFIG.parentCompany} and does not claim completed
              infrastructure deliveries, government endorsements, or in-house
              engineering certifications. All conceptual visuals are clearly
              labelled as illustrative until assessed, engineered, and approved
              for a specific site.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-energy-orange px-7 py-4 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
            >
              Discuss a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

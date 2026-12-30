import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ConnectivityAssessmentFlowDiagram } from "@/components/diagrams/TechnicalDiagrams";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About VYOMWAY — Approach, Partnerships & Public Infrastructure",
  description:
    "VYOMWAY is an urban infrastructure and mobility initiative combining location intelligence, problem-first engineering coordination, specialist partnerships, and institutional clarity to connect Mumbai with the Metro.",
  alternates: { canonical: "/about" },
};

const FOUR_CAPABILITIES = [
  {
    code: "01",
    phase: "CONSULT",
    title: "Urban connectivity assessment",
    detail:
      "Walking real routes on the ground — measuring crossing friction, feeder-vehicle dependence, station exits, and surrounding development context.",
  },
  {
    code: "02",
    phase: "DESIGN",
    title: "Concept & feasibility coordination",
    detail:
      "Comparing at-grade streets, covered walkways, direct links, and elevated bridges objectively, then building technical briefs and cost frameworks with qualified specialists.",
  },
  {
    code: "03",
    phase: "DELIVER",
    title: "Engineering & project coordination",
    detail:
      "Structuring owner-side technical briefs, authority interface pathways, procurement readiness, and delivery coordination with licensed engineers and EPC partners.",
  },
  {
    code: "04",
    phase: "ENABLE",
    title: "Long-life usability & monitoring",
    detail:
      "Using geospatial intelligence to spot high-value station access gaps, and planning for accessibility, drainage, lighting, inspection, and lifecycle upkeep.",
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
      "Turnkey bridge and civil contractors experienced in urban foundations, factory steel fabrication, and night-window modular erection.",
  },
  {
    code: "03",
    title: "Architecture & Urban Design",
    detail:
      "Practices shaping contextual civic identity, coastal shading, natural ventilation, and barrier-free public realms.",
  },
  {
    code: "04",
    title: "MEP & Vertical Transport",
    detail:
      "Specialists covering public passenger lifts, outdoor-rated escalators, power distribution, architectural LED lighting, and stormwater drainage.",
  },
  {
    code: "05",
    title: "Survey, Geotech & Traffic",
    detail:
      "Licensed topographic surveyors, GPR utility mappers, geotechnical labs, and pedestrian/traffic safety consultants.",
  },
  {
    code: "06",
    title: "Safety & Statutory Compliance",
    detail:
      "Fire life-safety, universal accessibility, and statutory approval specialists aligning submissions with local regulations.",
  },
];

const PUBLIC_STAKEHOLDERS = [
  "Metro rail authorities & operators",
  "Urban development authorities",
  "Municipal corporations",
  "Road-owning & traffic agencies",
  "Public-sector infrastructure project teams",
];

const ROLE_BOUNDARIES = [
  {
    role: "VYOMWAY",
    scope: "Project-development & delivery coordination partner",
    detail:
      "Identifies connectivity opportunities, assesses site conditions, frames preliminary concepts, structures feasibility studies, and coordinates property owners, specialists, and statutory interfaces.",
  },
  {
    role: "Licensed Engineers, Architects & Traffic Specialists",
    scope: "Independent technical design & certification",
    detail:
      "Qualified structural engineers, architects, surveyors, and transport planners perform formal calculations, working drawings, safety audits, and professional sign-offs.",
  },
  {
    role: "Qualified EPC & Fabrication Partners",
    scope: "Fabrication, civil construction & erection",
    detail:
      "Independent civil and bridge contractors execute off-site fabrication, foundation works, on-site installation, quality assurance, and site safety compliance.",
  },
  {
    role: "Metro & Statutory Authorities",
    scope: "Statutory review, NOCs & approvals",
    detail:
      "MMRDA, MMMOCL, MMRC, municipal corporations (such as BMC), and traffic agencies retain sole statutory jurisdiction, review authority, and approval rights.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[480px] sm:min-h-[560px] flex items-end">
          <Image
            src="/images/redesign/institutional-collaboration.webp"
            alt="Urban planners and architects reviewing printed Mumbai transit corridor maps and site plans in a studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051B38]/74"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/65 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              About {SITE_CONFIG.brand} &middot; {SITE_CONFIG.parentCompany}
            </p>
            <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[74px] font-extrabold leading-[1.01] tracking-[-0.03em] text-white max-w-4xl">
              We build the missing walk.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.58] text-white/88 max-w-3xl">
              An urban connectivity project-development partner helping
              neighbourhoods, commercial developments, and public agencies turn
              Metro proximity into safe, everyday pedestrian access.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
              <a href="#approach" className="hover:text-[#79C4EC] transition-colors">
                Our Approach
              </a>
              <a href="#partnerships" className="hover:text-[#79C4EC] transition-colors">
                Specialist Partners
              </a>
              <a href="#public-infrastructure" className="hover:text-[#79C4EC] transition-colors">
                Public Authorities
              </a>
              <a href="#governance" className="hover:text-[#79C4EC] transition-colors">
                Role Boundaries
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Positioning & Problem-First Approach (Consolidated from /approach) */}
      <section
        id="approach"
        className="bg-white py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                  Our Approach &middot; Problem-First Discipline
                </p>
                <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  We don&apos;t start with a bridge. We start with the walk.
                </h2>
                <div className="pt-5 border-t border-border-grey space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite/70">
                    Parent Organisation
                  </p>
                  <p className="font-heading text-[18px] font-bold text-navy">
                    {SITE_CONFIG.parentAttribution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="font-heading text-[21px] sm:text-[25px] font-semibold leading-[1.4] tracking-[-0.02em] text-navy">
                  VYOMWAY combines location intelligence, urban planning,
                  preliminary infrastructure concepts, and project-development
                  coordination to turn Metro access gaps into practical,
                  buildable projects.
                </p>
                <p className="text-[16.5px] leading-[1.72] text-graphite">
                  Urban connectivity projects stall when hardware is picked
                  before street realities, land edges, utility corridors, and
                  maintenance responsibilities are understood. We aren&apos;t a
                  bridge contractor pitching one structure for every plot, nor a
                  mapping studio stopping at desktop slides. We evaluate
                  at-grade streets, covered links, and elevated bridges
                  objectively — and stay with the owner to coordinate the right
                  specialists from feasibility to delivery.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Four Capabilities */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FOUR_CAPABILITIES.map((cap) => (
                <div
                  key={cap.code}
                  className="bg-light-grey/60 border border-border-grey border-t-2 border-t-navy p-6 sm:p-7 space-y-3"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-energy-orange">
                    {cap.code} &middot; {cap.phase}
                  </span>
                  <h3 className="font-heading text-[20px] font-bold leading-snug text-navy">
                    {cap.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.68] text-graphite">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <ConnectivityAssessmentFlowDiagram />
          </Reveal>
        </div>
      </section>

      {/* Specialist & EPC Collaboration (Consolidated from /partnerships) */}
      <section
        id="partnerships"
        className="bg-light-grey py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                  Specialist &amp; EPC Collaboration
                </p>
                <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  Bringing the right engineering disciplines together.
                </h2>
                <p className="mt-4 text-[16.5px] leading-[1.65] text-graphite">
                  Delivering safe pedestrian infrastructure takes multiple
                  licensed disciplines. We welcome capability introductions from
                  experienced firms across six domains as project opportunities
                  take shape.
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
            <strong className="text-navy">Collaboration note:</strong> The
            disciplines above reflect the types of specialist firms VYOMWAY
            coordinates with on project opportunities — not a pre-contracted
            partner roster. Teams are assembled specifically for each site.
          </p>
        </div>
      </section>

      {/* Public Infrastructure Context & Clear Governance Boundaries (Consolidated from /public-infrastructure) */}
      <section
        id="public-infrastructure"
        className="bg-navy text-white py-20 lg:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          {/* Public Authorities & Civic Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-14 border-b border-white/15">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
                Public Infrastructure Context
              </p>
              <h2 className="font-heading text-[34px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Extending the everyday reach of rapid transit.
              </h2>
              <p className="text-[16.5px] leading-[1.68] text-white/82">
                Mass transit stations work best when commuters can cross busy
                arterial roads safely, stay sheltered during Mumbai&apos;s heat
                and monsoon, and navigate level changes comfortably. We welcome
                preliminary technical conversations around station-area
                connectivity and responsible private-sector participation.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white/5 border border-white/15 p-7 sm:p-8 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8CD9BE]">
                Public-Sector Stakeholders We Engage With
              </p>
              <ul className="space-y-2.5">
                {PUBLIC_STAKEHOLDERS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-white/90"
                  >
                    <span
                      className="h-1.5 w-1.5 bg-energy-orange shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/contact?orgType=government_public_authority&requirement=metro_connectivity"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-energy-orange hover:text-white transition-colors"
                >
                  Initiate a public-infrastructure discussion
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Governance & Role Boundaries */}
          <div id="governance" className="space-y-10 scroll-mt-24">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
                Transparency &amp; Institutional Integrity
              </p>
              <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Clear boundaries across planning, engineering, construction, and
                approvals.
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
              <p className="text-[14px] leading-relaxed text-white/70 max-w-2xl">
                VYOMWAY is an independent private initiative of{" "}
                {SITE_CONFIG.parentCompany} and does not claim completed
                infrastructure projects, formal government endorsements, or
                in-house engineering certifications. Every concept shown on this
                site is illustrative until assessed, engineered, and approved by
                the appropriate specialists and authorities.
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
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ConnectivityAssessmentFlowDiagram } from "@/components/diagrams/TechnicalDiagrams";
import { DownloadableResources } from "@/components/DownloadableResources";
import { WhatsAppContactButton } from "@/components/WhatsAppContactButton";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About VyomWay — Organisation, Leadership & Governance",
  description:
    "VyomWay is an Urban Connectivity Development Partner and venture of Rethela Technology, led by Founder & CEO Sunil Jha, coordinating shared metro-access pedestrian infrastructure with clear institutional role boundaries.",
  alternates: { canonical: "/about" },
};

const CORE_CAPABILITIES = [
  {
    code: "01",
    title: "Urban connectivity opportunity identification",
    detail:
      "Systematic screening of operational, under-construction, and planned metro stations to surface high-friction walking gaps.",
  },
  {
    code: "02",
    title: "Station catchment analysis",
    detail:
      "Mapping surrounding residential societies, developments, institutions, commercial clusters, and arterial road barriers.",
  },
  {
    code: "03",
    title: "Beneficiary aggregation",
    detail:
      "Convening neighbouring developers, housing societies, institutions, and property owners around a single shared pedestrian corridor.",
  },
  {
    code: "04",
    title: "Project and financial structuring",
    detail:
      "Developing benefit-assessed capital participation structures, contracted O&M arrangements, and transparent commercial frameworks.",
  },
  {
    code: "05",
    title: "Public authority and institutional coordination",
    detail:
      "Preparing consolidated corridor briefs that respect statutory jurisdictions, existing policies, and station-interface rules.",
  },
  {
    code: "06",
    title: "Engineering and EPC partner coordination",
    detail:
      "Working alongside independent licensed structural engineers, architects, traffic specialists, lift OEMs, and qualified EPC contractors.",
  },
  {
    code: "07",
    title: "Infrastructure lifecycle management",
    detail:
      "Structuring preventive maintenance SLAs, lift uptime tracking, lighting, monsoon drainage, and periodic inspection governance.",
  },
];

const SPECIALIST_PARTNERS = [
  {
    code: "01",
    title: "Structural & Bridge Engineering",
    detail:
      "Licensed steel, composite, and concrete footbridge consultants handling site calculations, wind/seismic design, and independent proof-checking.",
  },
  {
    code: "02",
    title: "Civil & EPC Contractors",
    detail:
      "Turnkey bridge and civil contractors executing urban foundations, off-site steel fabrication, and low-disruption modular erection.",
  },
  {
    code: "03",
    title: "Architecture & Urban Design",
    detail:
      "Practices shaping contextual civic identity, monsoon shading, natural cross-ventilation, and universal accessibility.",
  },
  {
    code: "04",
    title: "Traffic Planning & Pedestrian Safety",
    detail:
      "Specialists conducting pedestrian counts, crossing safety audits, feeder-vehicle surveys, and construction traffic management plans.",
  },
  {
    code: "05",
    title: "Lifts, MEP & Lifecycle Monitoring",
    detail:
      "Specialists providing public passenger lifts, optional escalators, power/lighting circuits, and preventive condition telemetry.",
  },
  {
    code: "06",
    title: "Operations & Facility Management",
    detail:
      "Preventive maintenance, lift AMC, housekeeping, and security partners maintaining multi-decade asset quality.",
  },
];

const ROLE_BOUNDARIES = [
  {
    role: "VyomWay",
    scope: "Urban Connectivity Development Partner",
    detail:
      "Project origination, stakeholder aggregation, structuring, coordination, and lifecycle management.",
  },
  {
    role: "Licensed Specialists",
    scope: "Independent Technical Design & Certification",
    detail:
      "Structural engineering, traffic planning, architecture, professional certification, and independent safety review.",
  },
  {
    role: "EPC Partners",
    scope: "Fabrication, Civil Construction & Commissioning",
    detail:
      "Off-site fabrication, civil foundations, site erection, quality assurance, and commissioning.",
  },
  {
    role: "Public Authorities",
    scope: "Land, Permissions & Regulatory Oversight",
    detail:
      "Land, right-of-way, statutory permissions, station interfaces, and regulatory oversight.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[500px] sm:min-h-[580px] flex items-end">
          <Image
            src="/images/vw-solutions-pedestrian-corridor.webp"
            alt="Illustrative architectural rendering of a coordinated urban pedestrian connection integrated with elevated metro transit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/92 via-[#051B38]/64 to-[#051B38]/22"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/60 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
              About VyomWay &middot; {SITE_CONFIG.parentCompany}
            </p>
            <h1 className="font-heading text-[38px] sm:text-[54px] lg:text-[68px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white max-w-4xl">
              An Urban Connectivity Development Partner.
            </h1>
            <p className="text-[17.5px] sm:text-[19.5px] leading-[1.62] text-white/88 max-w-3xl">
              {SITE_CONFIG.positioning}
            </p>
            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
              <a href="#organisation" className="hover:text-[#8CD9BE] transition-colors">
                Organisation &amp; Leadership
              </a>
              <a href="#approach" className="hover:text-[#8CD9BE] transition-colors">
                Capabilities
              </a>
              <a href="#partnerships" className="hover:text-[#8CD9BE] transition-colors">
                Specialist Partner Model
              </a>
              <a href="#governance" className="hover:text-[#8CD9BE] transition-colors">
                Role Boundaries
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANISATION & LEADERSHIP CREDIBILITY SECTION */}
      <section
        id="organisation"
        className="bg-white py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Organisation &amp; Leadership
              </p>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-navy">
                Venture Structure, Stage &amp; Accountability.
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-graphite">
                VyomWay is an urban connectivity development venture of{" "}
                <strong className="text-navy">{SITE_CONFIG.parentCompany}</strong>
                . We operate as an independent project origination, stakeholder
                aggregation, structuring, and lifecycle-coordination partner—not
                as a conventional construction contractor, advertising agency,
                or real estate developer.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Leadership Card */}
              <div className="border border-border-grey border-t-3 border-t-navy bg-light-grey/40 p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-infra-blue font-semibold">
                    Leadership
                  </span>
                  <UserCheck className="h-4 w-4 text-navy" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-[22px] font-bold text-navy">
                    {SITE_CONFIG.founderName}
                  </h3>
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-steel-grey mt-0.5">
                    {SITE_CONFIG.founderTitle} &middot; VyomWay ({SITE_CONFIG.parentCompany})
                  </p>
                </div>
                <p className="text-[14px] leading-[1.65] text-graphite">
                  Leads VyomWay&apos;s corridor opportunity origination,
                  station-catchment screening, multi-beneficiary project
                  structuring, and institutional stakeholder outreach with
                  developers, housing societies, technical specialists, and
                  public authorities.
                </p>
                <div className="pt-3 border-t border-border-grey space-y-1.5 text-[13.5px]">
                  <a
                    href={`mailto:${SITE_CONFIG.founderEmail}`}
                    className="flex items-center gap-2 font-semibold text-navy hover:text-infra-blue"
                  >
                    <Mail className="h-3.5 w-3.5 text-infra-blue" aria-hidden="true" />
                    <span>{SITE_CONFIG.founderEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contactPhoneHref}
                    className="flex items-center gap-2 font-mono text-[13px] text-navy hover:text-infra-blue"
                  >
                    <Phone className="h-3.5 w-3.5 text-urban-green" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactPhone}</span>
                  </a>
                </div>
              </div>

              {/* Legal Entity & Current Development Stage Card */}
              <div className="border border-border-grey border-t-3 border-t-urban-green bg-light-grey/40 p-6 sm:p-7 space-y-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-urban-green font-semibold block">
                  Venture &amp; Development Stage
                </span>
                <h3 className="font-heading text-[21px] font-bold text-navy">
                  {SITE_CONFIG.parentCompany}
                </h3>
                <dl className="space-y-2.5 text-[13.5px]">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
                      Venture Attribution
                    </dt>
                    <dd className="text-navy font-medium">
                      VyomWay — an urban connectivity initiative of{" "}
                      {SITE_CONFIG.parentCompany}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
                      Current Stage
                    </dt>
                    <dd className="text-graphite">
                      Active corridor screening (Connectivity Atlas), reference
                      architecture development (MetroLink ML-01), and
                      preliminary stakeholder engagement.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
                      Delivery Model
                    </dt>
                    <dd className="text-graphite">
                      Independent licensed engineering consultants and qualified
                      EPC contractors appointed per project.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
                      Business Contact
                    </dt>
                    <dd className="text-navy">
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="font-semibold hover:text-infra-blue"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>{" "}
                      &middot; {SITE_CONFIG.contactPhone}
                    </dd>
                  </div>
                </dl>
                <div className="pt-2">
                  <WhatsAppContactButton variant="light" label="WhatsApp Contact" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-l-4 border-energy-orange bg-[#FFF8F1] border border-energy-orange/30 p-5 sm:p-6 text-[14px] leading-relaxed text-navy">
            <strong>Transparent stage disclosure:</strong> VyomWay is an
            independent private initiative of {SITE_CONFIG.parentCompany}. We do
            not claim government endorsement, existing concessions, appointed
            public-sector mandates, in-house professional engineering
            certifications, or completed infrastructure deliveries.
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section
        id="approach"
        className="bg-light-grey py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Core Capabilities
              </p>
              <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                Infrastructure Development &amp; Management — Not Merely Bridge
                Construction.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="bg-white border border-border-grey border-t-2 border-t-navy p-6 space-y-2.5"
              >
                <span className="font-mono text-[11px] font-bold text-energy-orange">
                  {cap.code}
                </span>
                <h3 className="font-heading text-[18px] font-bold text-navy leading-snug">
                  {cap.title}
                </h3>
                <p className="text-[14px] leading-[1.62] text-graphite">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>

          <Reveal delayMs={70}>
            <ConnectivityAssessmentFlowDiagram />
          </Reveal>
        </div>
      </section>

      {/* INDEPENDENT SPECIALIST & EPC PARTNER MODEL */}
      <section
        id="partnerships"
        className="bg-white py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Independent Specialist &amp; EPC Partner Model
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  Coordinating Qualified Engineering, EPC &amp; Operations
                  Specialists.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-graphite">
                  VyomWay works through independent licensed specialists and
                  qualified EPC contractors appointed specifically for each
                  project.
                </p>
              </div>
              <Link
                href="/contact?route=technical_partnership"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors shrink-0"
              >
                Register Technical Capability
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIALIST_PARTNERS.map((p) => (
              <div
                key={p.code}
                className="bg-light-grey/40 border border-border-grey p-6 sm:p-7 space-y-2.5"
              >
                <span className="font-mono text-[11px] font-bold text-infra-blue">
                  {p.code}
                </span>
                <h3 className="font-heading text-[19px] font-bold text-navy leading-snug">
                  {p.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-graphite">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[13.5px] leading-relaxed text-graphite/85 max-w-4xl">
            <strong className="text-navy">Factual accuracy note:</strong> The
            categories above describe specialist disciplines VyomWay coordinates
            on project opportunities — not a claim of pre-contracted vendor
            alliances or completed joint ventures.
          </p>
        </div>
      </section>

      {/* GOVERNANCE & ROLE BOUNDARIES */}
      <section
        id="governance"
        className="bg-navy text-white py-20 lg:py-26 scroll-mt-20 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
              Governance &amp; Role Boundaries
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Clear Boundaries Across Origination, Engineering, Construction &amp;
              Statutory Oversight.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROLE_BOUNDARIES.map((item) => (
              <div
                key={item.role}
                className="border border-white/15 bg-white/5 p-7 sm:p-8 space-y-2.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-energy-orange">
                  {item.scope}
                </p>
                <h3 className="font-heading text-[22px] font-bold text-white">
                  {item.role}
                </h3>
                <p className="text-[15px] leading-[1.68] text-white/82">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-3 max-w-3xl">
              <ShieldCheck
                className="h-5 w-5 text-[#8CD9BE] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[14px] leading-relaxed text-white/78">
                VyomWay is an independent private initiative of{" "}
                {SITE_CONFIG.parentCompany} and does not claim government
                endorsement, existing concessions, or completed infrastructure
                deliveries.
              </p>
            </div>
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

      {/* DOWNLOADABLE MATERIALS */}
      <section className="bg-light-grey py-16 lg:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <DownloadableResources variant="light" />
        </div>
      </section>
    </>
  );
}

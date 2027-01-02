import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck } from "lucide-react";
import { SharedInfrastructureModelDiagram } from "@/components/visuals/SharedInfrastructureModelDiagram";
import { DownloadableResources } from "@/components/DownloadableResources";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "For Public Authorities — Coordinated Metro Access Infrastructure",
  description:
    "How VyomWay collaborates with metro agencies, municipal corporations, and urban development authorities to identify connectivity pipelines, mobilise private beneficiary capital, reduce fragmentation, and establish long-term O&M under full statutory oversight.",
  keywords: [
    "metro station connectivity",
    "metro pedestrian access",
    "public-private metro access coordination",
    "multi-beneficiary pedestrian infrastructure",
    "transit-oriented pedestrian infrastructure",
  ],
  alternates: { canonical: "/public-authorities" },
};

const AUTHORITY_GAINS = [
  {
    code: "01",
    title: "Identify a pipeline of connectivity projects",
    detail:
      "Structured station-catchment screening through the Connectivity Atlas highlights where metro-area pedestrian gaps affect dense residential, commercial, and institutional clusters.",
  },
  {
    code: "02",
    title: "Mobilise capital from multiple benefiting properties",
    detail:
      "Aggregates neighbouring developers, housing societies, and commercial property owners around a single shared connection rather than relying on isolated plot proposals.",
  },
  {
    code: "03",
    title: "Reduce direct public capital requirements",
    detail:
      "Where appropriate, private beneficiary participation funds shared last-mile pedestrian links without assuming capital contributions from metro or municipal authorities.",
  },
  {
    code: "04",
    title: "Reduce fragmentation through coordinated development",
    detail:
      "Replaces uncoordinated building-by-building tie-in requests with one cohesive corridor concept, unified licensed engineering brief, and consolidated station-interface coordination.",
  },
  {
    code: "05",
    title: "Establish long-term maintenance and SLA arrangements",
    detail:
      "Embeds contracted operating and maintenance contributions covering lift availability, lighting, monsoon drainage, housekeeping, and periodic inspections before commissioning.",
  },
  {
    code: "06",
    title: "Explore project-specific development fees or concession structures",
    detail:
      "Where legally permissible and expressly agreed, projects may incorporate prescribed development fees, concession payments, or contractual revenue-share arrangements separate from maintenance budgets.",
  },
];

const FRAMEWORK_DISTINCTIONS = [
  {
    code: "A",
    badge: "Existing Statutory Baseline",
    badgeTone: "text-navy bg-light-grey border-border-grey",
    title: "Existing Direct-Access Policy Arrangements",
    whoPays: "Individual adjoining developer or property owner",
    mechanism:
      "Standard metro-agency or municipal direct-connectivity policies allowing a single adjacent plot to tie into a station concourse under prescribed policy charges and NOC conditions.",
    authorityRole:
      "Governed strictly by published authority rules, standard fee schedules, and statutory technical approvals.",
  },
  {
    code: "B",
    badge: "VyomWay Proposed Framework",
    badgeTone: "text-infra-blue bg-[#E8F4FB] border-[#B6D9EE]",
    title: "VyomWay Multi-Beneficiary Participation Model",
    whoPays: "Multiple neighbouring beneficiaries (developers, societies, institutions)",
    mechanism:
      "VyomWay aggregates multiple properties sharing a common station access barrier, structures benefit-assessed capital and contracted O&M contributions, and coordinates licensed engineering and EPC delivery.",
    authorityRole:
      "Authority retains full statutory review, right-of-way permissions, station-interface control, and safety oversight — with no assumption of public capital funding.",
  },
  {
    code: "C",
    badge: "Separate · Only Where Permitted & Agreed",
    badgeTone: "text-urban-green bg-urban-green-soft border-urban-green/30",
    title: "Future Concession or Revenue-Sharing Proposal",
    whoPays: "Project-specific contractual arrangement separate from O&M funding",
    mechanism:
      "Any prescribed authority development fee, concession payment, or share of separately permitted commercial income (advertising, retail, sponsorship) is ring-fenced from ongoing maintenance obligations.",
    authorityRole:
      "Applicable solely where legally permissible under statutory frameworks, separately permitted by the authority, and expressly agreed in a formal contract.",
  },
];

const PUBLIC_AGENCIES = [
  "Metro rail authorities & transit operators (such as MMRDA, MMRC, MMMOCL, and equivalent regional agencies)",
  "Municipal corporations & urban local bodies (such as BMC and metropolitan municipal authorities)",
  "Urban development & metropolitan planning authorities",
  "Road-owning, highway & traffic engineering departments",
];

const AUTHORITY_MEETING_TOPICS = [
  {
    title: "Introductory Meeting",
    detail:
      "Overview of VyomWay's urban connectivity development partner model and role boundaries.",
    href: "/contact?route=public_authority&topic=introductory_meeting",
  },
  {
    title: "Technical Discussion",
    detail:
      "Station concourse interfaces, structural isolation, universal accessibility, and lifecycle O&M standards.",
    href: "/contact?route=public_authority&topic=technical_discussion",
  },
  {
    title: "Pilot Catchment Assessment",
    detail:
      "Joint review of candidate station precincts experiencing multi-property pedestrian access friction.",
    href: "/contact?route=public_authority&topic=pilot_catchment_assessment",
  },
  {
    title: "Policy Framework Discussion",
    detail:
      "How multi-beneficiary participation aligns with existing direct-access policies and statutory norms.",
    href: "/contact?route=public_authority&topic=policy_framework_discussion",
  },
];

export default function PublicAuthoritiesPage() {
  return (
    <>
      {/* HERO — URBAN INTEGRATION AERIAL */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[560px] sm:min-h-[630px] lg:min-h-[74vh] flex items-end">
          <Image
            src="/images/metrolink/aerial-view.webp"
            alt="Illustrative aerial architectural visualisation showing an elevated urban metro station integrated with surrounding developments, public roads, and coordinated pedestrian connections"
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
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/58 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <div className="max-w-3xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                For Metro Agencies, Municipal Bodies &amp; Urban Authorities
              </p>
              <h1 className="font-heading text-[38px] sm:text-[54px] lg:text-[68px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
                Coordinated Station-Area Access Under Full Statutory Oversight.
              </h1>
              <p className="text-[17.5px] sm:text-[19.5px] leading-[1.62] text-white/88 max-w-2xl">
                VyomWay helps identify metro-area pedestrian access gaps,
                aggregate private beneficiary capital across surrounding
                properties, reduce fragmented tie-in proposals, and establish
                contracted long-term maintenance — while public authorities
                retain full statutory powers and approval jurisdiction.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?route=public_authority"
                  className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Request an Introductory Meeting
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="/downloads/VyomWay-Institutional-Concept-Brief-v2.0.pdf"
                  download
                  className="inline-flex items-center gap-2 border border-white/50 bg-[#051D3B]/50 px-6 py-4 text-[15px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
                >
                  Download Institutional Concept Brief (PDF)
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-white/18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-white/70">
              <span>
                Illustrative architectural rendering &mdash; station-area
                pedestrian integration concept
              </span>
              <span>
                Independent private initiative &mdash; no claimed agency
                appointment, concession, or endorsement
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PROMINENT SECTION: WHAT PUBLIC AUTHORITIES GAIN */}
      <section
        id="what-authorities-gain"
        className="bg-white py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                01 &middot; Institutional Value Proposition
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                What Public Authorities Gain.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.65] text-graphite">
                VyomWay does not assume public authorities will contribute
                project capital. Instead, our structuring approach focuses on
                unlocking coordinated private participation while preserving
                complete statutory control.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AUTHORITY_GAINS.map((item) => (
              <div
                key={item.code}
                className="border border-border-grey border-t-3 border-t-urban-green bg-light-grey/40 p-6 sm:p-7 space-y-2.5"
              >
                <span className="font-mono text-[11.5px] font-bold text-urban-green">
                  {item.code}
                </span>
                <h3 className="font-heading text-[20px] font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="border-l-4 border-navy bg-light-grey p-6 text-[14.5px] leading-relaxed text-graphite">
            <strong className="text-navy">
              Statutory powers remain unchanged:
            </strong>{" "}
            Metro agencies, municipal corporations, and road/planning
            authorities retain full jurisdiction over land, right-of-way,
            station concourse interfaces, technical design standards, safety
            proof-checking, commercial permissions, and final project approvals.
          </div>
        </div>
      </section>

      {/* DISTINGUISHING THE THREE INSTITUTIONAL & COMMERCIAL ARRANGEMENTS */}
      <section
        id="policy-distinctions"
        className="bg-light-grey py-20 lg:py-26 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                02 &middot; Policy &amp; Structuring Clarity
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                Clear Distinction Between Existing Policy, Multi-Beneficiary
                Participation &amp; Concession Proposals.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.65] text-graphite">
                Every institutional dialogue begins by separating established
                direct-access rules from VyomWay&apos;s proposed multi-party
                model and any future project-specific concession terms.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FRAMEWORK_DISTINCTIONS.map((item) => (
              <article
                key={item.code}
                className="bg-white border border-border-grey p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${item.badgeTone}`}
                  >
                    {item.code} &middot; {item.badge}
                  </span>
                  <h3 className="font-heading text-[21px] font-bold text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-graphite">
                    {item.mechanism}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-grey space-y-2.5 text-[13.5px]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey block">
                      Funding Basis
                    </span>
                    <span className="font-semibold text-navy">
                      {item.whoPays}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey block">
                      Statutory &amp; Authority Role
                    </span>
                    <span className="text-graphite">{item.authorityRole}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Public-Private Coordination Context + Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-white border border-border-grey p-6 sm:p-7 space-y-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy font-semibold">
                  Public-Sector Stakeholders We Seek to Engage
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-graphite">
                  {PUBLIC_AGENCIES.map((agency) => (
                    <li key={agency} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 bg-urban-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{agency}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grey bg-white">
                  <Image
                    src="/images/vw-process-structure.webp"
                    alt="Illustrative planning session showing technical planners, engineers, and urban stakeholders reviewing architectural connectivity plans and a physical site model"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    Illustrative planning &amp; technical coordination
                  </span>
                </div>
              </figure>
            </div>
          </div>

          <SharedInfrastructureModelDiagram
            title="How Multi-Beneficiary Participation Aligns With Public Oversight"
            subtitle="Beneficiary properties fund capital works and contracted maintenance while public authorities retain full statutory powers, approval control, and optional separate fee or concession frameworks where legally permitted."
          />
        </div>
      </section>

      {/* PUBLIC BENEFIT & ACCESSIBLE MOVEMENT */}
      <section className="bg-white py-20 lg:py-26 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                03 &middot; Everyday Public Benefit
              </p>
              <h2 className="mt-3 font-heading text-[34px] sm:text-[46px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Safe, Step-Free, Weather-Protected Movement for All Commuters.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] leading-[1.65] text-graphite">
                Public access and pedestrian safety remain priorities across
                every station-area link — incorporating lifts, covered stairs,
                tactile paving, lighting, and monsoon shelter for the wider
                walking public.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <figure className="lg:col-span-7 border border-border-grey bg-light-grey/40 overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/metrolink/pedestrian-comfort.webp"
                  alt="Illustrative concept visualisation showing senior citizens, a wheelchair user, families, and commuters safely using a wide weather-protected metro walkway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Illustrative concept &middot; Universal accessibility
                </span>
              </div>
              <figcaption className="p-5 text-[14px] text-graphite">
                Unobstructed circulation widths, tactile guidance paths, dual
                handrails, and monsoon shelter supporting commuters of all ages
                and abilities.
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 border border-border-grey bg-light-grey/40 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] lg:flex-1 w-full min-h-[260px]">
                <Image
                  src="/images/metrolink/vertical-lift.webp"
                  alt="Illustrative concept visualisation of a glazed panoramic passenger lift tower and accessible street plaza connecting urban footpaths to an elevated walkway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Illustrative concept &middot; Step-free street landing
                </span>
              </div>
              <figcaption className="p-5 text-[14px] text-graphite">
                Glazed vertical passenger lifts, covered staircases, and shaded
                street landings designed for seamless public access.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* DOWNLOADABLE INSTITUTIONAL BRIEF & INTRODUCTORY MEETING REQUESTS */}
      <section className="bg-light-grey py-18 lg:py-24 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <DownloadableResources
            variant="light"
            filterIds={[
              "institutional-concept-brief",
              "metrolink-reference-overview",
            ]}
            heading="Institutional Brief & Technical Reference Downloads"
            subheading="Shareable A4 PDF documents outlining VyomWay's multi-beneficiary participation model, policy distinctions, and preliminary engineering reference."
          />

          <div className="bg-white border border-border-grey p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-urban-green font-semibold flex items-center gap-1.5">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Public Authority Engagement
                </p>
                <h2 className="mt-1.5 font-heading text-[24px] sm:text-[30px] font-bold text-navy">
                  Request an Introductory Institutional Discussion
                </h2>
              </div>
              <Link
                href="/contact?route=public_authority"
                className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Open Authority Engagement Form
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AUTHORITY_MEETING_TOPICS.map((topic) => (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="group border border-border-grey bg-light-grey/40 p-5 hover:border-navy hover:bg-white transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-heading text-[16.5px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite">
                      {topic.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-navy group-hover:text-energy-orange">
                    Request discussion
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATUTORY INDEPENDENCE CLOSING BAND */}
      <section className="bg-navy text-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="border-l-4 border-[#8CD9BE] bg-white/[0.06] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#8CD9BE]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold">
                Statutory Independence &amp; Non-Endorsement Statement
              </p>
            </div>
            <p className="text-[15px] leading-[1.7] text-white/90 max-w-4xl">
              VyomWay ({SITE_CONFIG.parentAttribution}) is an independent
              private initiative. VyomWay does <strong>not</strong> claim
              appointment, endorsement, empanelment, existing concessions, or
              completed infrastructure deliveries with MMRDA, MMRC, MMMOCL, BMC,
              or any government authority.
            </p>
            <p className="text-[14px] leading-[1.7] text-white/78 max-w-4xl">
              Private beneficiary participation never bypasses statutory
              approvals, engineering proof-checking, right-of-way clearances,
              public-procurement rules, or separate regulatory approvals for
              commercial advertising, retail, or concession arrangements.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-heading text-[24px] sm:text-[30px] font-bold text-white">
                Direct Institutional Contact
              </h2>
              <p className="text-[15px] text-white/78">
                Write to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.founderEmail}`}
                  className="text-white font-semibold underline decoration-[#79C4EC] underline-offset-4 hover:text-[#79C4EC]"
                >
                  {SITE_CONFIG.founderEmail}
                </a>{" "}
                or{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-white font-semibold underline decoration-[#79C4EC] underline-offset-4 hover:text-[#79C4EC]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>{" "}
                &middot;{" "}
                <a
                  href={SITE_CONFIG.contactPhoneHref}
                  className="font-mono text-white hover:text-[#8CD9BE]"
                >
                  {SITE_CONFIG.contactPhone}
                </a>
              </p>
            </div>
            <Link
              href="/contact?route=public_authority"
              className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
            >
              Request Introductory Meeting
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SharedInfrastructureModelDiagram } from "@/components/visuals/SharedInfrastructureModelDiagram";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "For Public Authorities — Collaborative Metro Access Infrastructure",
  description:
    "VYOMWAY explores collaborative approaches with metro agencies, urban development authorities, and municipal bodies to connect transit infrastructure with surrounding developments through coordinated planning, private participation, and managed operations.",
  keywords: [
    "metro station connectivity",
    "metro pedestrian access",
    "transit-oriented pedestrian infrastructure",
    "shared pedestrian infrastructure",
    "public-private metro access coordination",
  ],
  alternates: { canonical: "/public-authorities" },
};

const PUBLIC_BENEFITS = [
  {
    code: "01",
    title: "Improved pedestrian access",
    detail:
      "Safer, sheltered, step-free walking connections linking dense residential and commercial catchments directly to station concourses and public footpaths.",
  },
  {
    code: "02",
    title: "Better integration with surrounding developments",
    detail:
      "Coordinated podium interfaces and multi-building access corridors reduce fragmented private proposals and align adjoining plots around a single station entry.",
  },
  {
    code: "03",
    title: "Potential mobilisation of private capital",
    detail:
      "By aggregating neighbouring beneficiary developments around shared access infrastructure, private capital can be structured to support capital works without assuming public funding.",
  },
  {
    code: "04",
    title: "Defined maintenance arrangements",
    detail:
      "Operations, lift availability, lighting, drainage, housekeeping, and inspection schedules are framed upfront so completed infrastructure stays clean, safe, and usable.",
  },
  {
    code: "05",
    title: "Coordinated infrastructure delivery",
    detail:
      "One structured point of technical coordination aligning licensed engineers, traffic planners, utilities, and property owners with authority standards.",
  },
];

const PUBLIC_AGENCIES = [
  "Metro rail authorities & transit operators (such as MMRDA, MMRC, MMMOCL, and equivalent regional agencies)",
  "Municipal corporations & urban local bodies (such as BMC and metropolitan municipal authorities)",
  "Urban development & planning authorities",
  "Road-owning, highway & traffic engineering departments",
];

export default function PublicAuthoritiesPage() {
  return (
    <>
      {/* =====================================================================
          HERO & VISUAL 1 — URBAN INTEGRATION AERIAL
      ===================================================================== */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[580px] sm:min-h-[650px] lg:min-h-[76vh] flex items-end">
          <Image
            src="/images/metrolink/aerial-view.webp"
            alt="Aerial architectural visualisation showing an elevated urban metro station integrated with surrounding residential and commercial developments, public roads, and coordinated pedestrian connections"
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
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/94 via-[#051B38]/55 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <div className="max-w-3xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                For Metro Agencies, Municipal Bodies &amp; Urban Authorities
              </p>
              <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[74px] font-extrabold leading-[1.01] tracking-[-0.035em] text-white">
                Collaborative Infrastructure for Better Metro Access.
              </h1>
              <p className="text-[18px] sm:text-[20px] leading-[1.6] text-white/88 max-w-2xl">
                VYOMWAY explores collaborative approaches to connecting transit
                infrastructure with surrounding developments through coordinated
                planning, private participation and long-term infrastructure
                management.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?orgType=government_public_authority&requirement=metro_connectivity"
                  className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Initiate a Technical Discussion
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/atlas"
                  className="inline-flex items-center gap-2 border border-white/45 bg-[#051D3B]/45 px-6 py-4 text-[15px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
                >
                  View Connectivity Atlas
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-white/18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-white/68">
              <span>
                Illustrative architectural rendering &mdash; station-area urban
                pedestrian integration
              </span>
              <span>
                Independent private initiative &mdash; no claimed agency
                endorsement or approval
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          VISUAL 1 EXTENDED — URBAN INTEGRATION & PUBLIC BENEFITS
      ===================================================================== */}
      <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                01 &middot; Station-Area Urban Integration
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Extending the public reach of rapid transit investments.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.65] text-graphite">
                Metro systems perform best when surrounding neighbourhoods,
                workplaces, and public streets connect cleanly to station
                concourses. Coordinated private participation can help bridge
                missing links while respecting statutory governance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pt-6 border-t border-border-grey">
            {PUBLIC_BENEFITS.map((b) => (
              <div key={b.code} className="space-y-2.5">
                <span className="font-mono text-[11.5px] font-bold text-urban-green">
                  {b.code}
                </span>
                <h3 className="font-heading text-[19px] font-bold leading-snug text-navy">
                  {b.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-graphite">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          VISUAL 2 — PUBLIC-PRIVATE INFRASTRUCTURE COORDINATION
      ===================================================================== */}
      <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                02 &middot; Public-Private Infrastructure Coordination
              </p>
              <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                Coordinated planning that respects statutory authority.
              </h2>
              <p className="text-[16.5px] leading-[1.68] text-graphite">
                Rather than presenting fragmented, building-by-building tie-in
                requests, VYOMWAY works to consolidate adjoining beneficiary
                stakeholders, licensed engineering briefs, pedestrian demand
                context, and lifecycle maintenance plans before formal technical
                submissions.
              </p>

              <div className="bg-white border border-border-grey p-6 space-y-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy font-semibold">
                  Public-Sector Stakeholders We Seek to Engage
                </p>
                <ul className="space-y-2 text-[14px] text-graphite">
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
                    alt="Technical planners, engineers, and urban stakeholders reviewing architectural connectivity plans, urban maps, and a physical site model around a conference table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    Illustrative planning &amp; technical coordination
                  </span>
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-graphite/75">
                  Structured pre-submission coordination bringing together urban
                  planning, licensed structural engineering, and property
                  stakeholders.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Reusable Shared Infrastructure Business Model Diagram */}
          <SharedInfrastructureModelDiagram
            title="How Private Participation Aligns With Public Oversight"
            subtitle="Beneficiary developments fund the common project structure while public authorities retain full statutory jurisdiction, technical standards, and approval control."
          />
        </div>
      </section>

      {/* =====================================================================
          VISUAL 3 — PUBLIC BENEFIT & ACCESSIBLE URBAN MOVEMENT
      ===================================================================== */}
      <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                03 &middot; Everyday Public Benefit
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Safe, step-free, weather-protected movement for all commuters.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.65] text-graphite">
                Well-designed metro-access infrastructure serves not only
                adjoining private buildings, but also the wider walking public
                through accessible street landings, lifts, tactile paving, and
                monsoon-ready shelter.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <figure className="lg:col-span-7 border border-border-grey bg-light-grey/40 overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/metrolink/pedestrian-comfort.webp"
                  alt="Pedestrian-level concept visualisation showing senior citizens, a wheelchair user, families, and commuters safely using a wide weather-protected metro walkway with tactile paving and handrails"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation &middot; Universal accessibility
                </span>
              </div>
              <figcaption className="p-5 text-[14px] text-graphite">
                Unobstructed circulation widths, tactile guidance paths, dual
                handrails, and monsoon shelter designed for commuters of all
                ages and abilities.
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 border border-border-grey bg-light-grey/40 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] lg:flex-1 w-full min-h-[260px]">
                <Image
                  src="/images/metrolink/vertical-lift.webp"
                  alt="Concept visualisation of a glazed panoramic passenger lift tower and accessible street plaza connecting urban footpaths cleanly to an elevated metro walkway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation &middot; Step-free street landing
                </span>
              </div>
              <figcaption className="p-5 text-[14px] text-graphite">
                Glazed vertical passenger lifts, covered staircases, and
                shaded street-level plazas supporting seamless public access.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          GOVERNANCE & STATUTORY INTEGRITY CLOSING BAND
      ===================================================================== */}
      <section className="bg-navy text-white py-18 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="border-l-4 border-[#8CD9BE] bg-white/[0.06] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#8CD9BE]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold">
                Statutory Independence &amp; Compliance Statement
              </p>
            </div>
            <p className="text-[15.5px] leading-[1.7] text-white/90 max-w-4xl">
              {SITE_CONFIG.brand} ({SITE_CONFIG.parentAttribution}) is an
              independent private metro-access infrastructure development
              initiative. VYOMWAY does{" "}
              <strong>not</strong> claim any existing partnership, endorsement,
              concession, empanelment, or project approval from MMRDA, MMRC,
              MMMOCL, BMC, or any municipal or government authority.
            </p>
            <p className="text-[14.5px] leading-[1.7] text-white/78 max-w-4xl">
              Private capital participation never replaces or bypasses statutory
              approvals, engineering proof checks, right-of-way permissions,
              public-procurement rules, or separate regulatory clearances for
              commercial advertising or retail rights.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
            <div className="space-y-1">
              <h2 className="font-heading text-[26px] sm:text-[32px] font-bold text-white">
                Interested in a station-area connectivity dialogue?
              </h2>
              <p className="text-[15px] text-white/75">
                Reach our team directly at{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-white font-semibold underline decoration-[#79C4EC] underline-offset-4 hover:text-[#79C4EC] transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>{" "}
                or request an introductory briefing.
              </p>
            </div>
            <Link
              href="/contact?orgType=government_public_authority&requirement=metro_connectivity"
              className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
            >
              Discuss a Public-Access Concept
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { DeveloperMeetingForm } from "@/components/DeveloperMeetingForm";
import { DownloadableResources } from "@/components/DownloadableResources";
import { SharedInfrastructureVisual } from "@/components/visuals/SharedInfrastructureVisual";
import {
  CommercialOperationsSupportDiagram,
  SharedInfrastructureModelDiagram,
} from "@/components/visuals/SharedInfrastructureModelDiagram";
import { EDITORIAL_MUMBAI_STATIONS } from "@/lib/editorial-stations";

export const metadata: Metadata = {
  title: "For Developers — Shared Metro Access Infrastructure",
  description:
    "Connect your residential or commercial development to the Metro through shared pedestrian access infrastructure, collaborative investment structuring, and long-term managed operations.",
  keywords: [
    "metro access solutions for developers",
    "building-to-metro connectivity",
    "shared pedestrian infrastructure",
    "metro skywalk development",
    "transit-oriented pedestrian infrastructure",
  ],
  alternates: { canonical: "/developers" },
};

const SHARED_MODEL_PRINCIPLES = [
  {
    code: "01",
    title: "Anchor or joint participation",
    detail:
      "A single flagship development may initiate as an anchor participant, or several neighbouring residential and commercial developers may participate jointly around one shared connection.",
  },
  {
    code: "02",
    title: "Benefit-assessed contribution shares",
    detail:
      "Developers do not automatically contribute equally. Contribution shares can be structured through a project-specific benefit assessment reflecting proximity, direct tie-ins, frontage, and user demand.",
  },
  {
    code: "03",
    title: "Agreements established pre-implementation",
    detail:
      "Participation agreements, land/podium interface terms, capital milestones, and operations governance are defined transparently before major construction commitments.",
  },
  {
    code: "04",
    title: "Honest engineering evaluation first",
    detail:
      "Every corridor is screened objectively — comparing upgraded streets, covered links, building tie-ins, and elevated structures before recommending capital deployment.",
  },
];

const COORDINATION_PILLARS = [
  {
    step: "01",
    title: "Site assessment & opportunity identification",
    detail:
      "Walk the corridor, map neighbouring beneficiaries, inspect station concourse interfaces, and establish whether direct or shared metro access is technically practical.",
    imageSrc: "/images/vw-process-identify.webp",
    imageAlt:
      "Elevated aerial view of a metro corridor surrounded by residential and commercial developments illustrating site and beneficiary assessment",
    caption: "Illustrative urban corridor view",
  },
  {
    step: "02",
    title: "Stakeholder & commercial project structuring",
    detail:
      "Bring neighbouring developers, societies, and building owners together around a shared project structure, benefit-based funding allocation, and statutory roadmap.",
    imageSrc: "/images/vw-process-structure.webp",
    imageAlt:
      "Architects, engineers, and property stakeholders reviewing urban connectivity plans and a site scale model around a studio table",
    caption: "Illustrative planning & structuring scene",
  },
  {
    step: "03",
    title: "Engineering & project delivery",
    detail:
      "Coordinate licensed structural engineers, architects, traffic specialists, authority NOCs, modular fabrication, and qualified EPC contractors cleanly through commissioning.",
    imageSrc: "/images/vw-process-develop.webp",
    imageAlt:
      "Illustrative construction visualisation showing modular steel pedestrian walkway assembly beside a metro corridor under engineering supervision",
    caption: "Illustrative construction visualisation",
  },
  {
    step: "04",
    title: "Long-term operations",
    detail:
      "Structure lifecycle maintenance, lift availability monitoring, lighting, monsoon drainage, inspections, housekeeping, and owner reporting from inception.",
    imageSrc: "/images/vw-operations-monitoring.webp",
    imageAlt:
      "Operations engineers monitoring pedestrian infrastructure lifts, lighting, and maintenance telemetry in a modern office",
    caption: "Illustrative operations environment",
  },
];

export default async function DevelopersPage(props: {
  searchParams: Promise<{ station?: string; name?: string }>;
}) {
  const sp = await props.searchParams;
  const matchedStation = sp.station
    ? EDITORIAL_MUMBAI_STATIONS.find((s) => s.slug === sp.station)
    : undefined;
  const defaultStationName = sp.name || matchedStation?.stationName || "";
  const defaultLocation = matchedStation?.locality || "";

  return (
    <>
      {/* =====================================================================
          HERO & VISUAL 1 — THE DEVELOPER BENEFIT
      ===================================================================== */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[580px] sm:min-h-[660px] lg:min-h-[78vh] flex items-end">
          <Image
            src="/images/vw-developers-building-access.webp"
            alt="Concept visualisation of a flagship contemporary residential and commercial tower directly connected via an elevated covered pedestrian walkway to an adjacent urban metro station"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/90 via-[#051B38]/55 to-[#051B38]/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/94 via-[#051B38]/52 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <div className="max-w-3xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                For Developers, Property Owners &amp; Asset Managers
              </p>
              <h1 className="font-heading text-[42px] sm:text-[60px] lg:text-[76px] font-extrabold leading-[1.0] tracking-[-0.035em] text-white">
                Connect Your Development to the Metro.
              </h1>
              <p className="text-[18px] sm:text-[20px] leading-[1.6] text-white/88 max-w-2xl">
                VYOMWAY helps property owners and developers explore direct
                metro connectivity through shared infrastructure, collaborative
                investment and managed operations.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#developer-enquiry"
                  className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Explore a Shared Metro Access Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#shared-model"
                  className="inline-flex items-center gap-2 border border-white/45 bg-[#051D3B]/40 px-6 py-4 text-[15px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
                >
                  See the Shared Model
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-white/18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-white/68">
              <span>
                Concept visualisation &mdash; residential &amp; commercial
                podium integrated with urban metro transit
              </span>
              <span>
                Not a delivered or approved project; subject to feasibility and
                statutory approvals
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Station Context Banner when linked from a Station Case Study */}
      {defaultStationName && (
        <div className="bg-[#FFF8F1] border-b border-energy-orange/35">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4 text-[14.5px] text-navy">
            <p>
              Exploring a metro connection near{" "}
              <strong>{defaultStationName}</strong>
              {defaultLocation ? ` (${defaultLocation})` : ""}. Your potential
              metro station has been pre-filled below.
            </p>
            <a
              href="#developer-enquiry"
              className="font-semibold text-energy-orange hover:text-navy transition-colors"
            >
              Jump to enquiry form &darr;
            </a>
          </div>
        </div>
      )}

      {/* =====================================================================
          DEVELOPER BENEFIT — ARCHITECTURAL VALUE PROPOSITION
      ===================================================================== */}
      <section className="bg-white py-20 lg:py-26 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                01 &middot; The Developer Benefit
              </p>
              <h2 className="font-heading text-[34px] sm:text-[46px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Turn transit proximity into direct, everyday building access.
              </h2>
              <p className="text-[16.5px] leading-[1.68] text-graphite">
                A residential tower, office campus, or mixed-use development
                located near a metro station delivers far greater everyday
                convenience when residents, tenants, and visitors can move
                directly between the podium and the station without fighting
                arterial traffic or monsoon weather.
              </p>
              <div className="border-l-4 border-navy bg-light-grey p-5 flex items-start gap-3">
                <Info
                  className="h-5 w-5 text-navy shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-[13.5px] leading-relaxed text-graphite">
                  <strong className="text-navy">Commercial realism:</strong>{" "}
                  VYOMWAY does not promise guaranteed rental uplift, absorption
                  speed, or property valuation returns. Every connection is
                  assessed on site geometry, user demand, shared capital
                  feasibility, and statutory viability.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grey bg-light-grey">
                  <Image
                    src="/images/vw-solutions-building-link.webp"
                    alt="Concept visualisation showing a contemporary stone-and-glass building podium directly connected via an elevated pedestrian walkway to an urban metro station"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    Concept visualisation
                  </span>
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-graphite/75">
                  Illustrative podium-to-station integration — building identity
                  and access control remain preserved alongside seamless transit
                  arrival.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          VISUAL 2 — MULTIPLE DEVELOPERS, ONE CONNECTION
      ===================================================================== */}
      <section
        id="shared-model"
        className="bg-light-grey py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                02 &middot; Multiple Developers, One Connection
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                Shared infrastructure makes direct metro access achievable.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.65] text-graphite">
                Funding a standalone metro link can be difficult for one plot
                alone. When neighbouring residential and commercial developments
                participate around a common spine, capital outlay is distributed
                and a wider precinct benefits.
              </p>
            </div>
          </div>

          {/* Reusable Isometric Shared Visual */}
          <SharedInfrastructureVisual />

          {/* Four Clear Structuring Rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHARED_MODEL_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-border-grey border-t-3 border-t-navy p-6 space-y-2.5"
              >
                <span className="font-mono text-[11.5px] font-bold text-energy-orange">
                  {item.code}
                </span>
                <h3 className="font-heading text-[19px] font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Reusable Shared Infrastructure Business Model Diagram */}
          <SharedInfrastructureModelDiagram />
        </div>
      </section>

      {/* =====================================================================
          VISUAL 3 — WHAT DOES VYOMWAY COORDINATE? (4 STRONG IMAGES)
      ===================================================================== */}
      <section
        id="process"
        className="bg-white py-20 lg:py-28 border-b border-border-grey scroll-mt-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                03 &middot; End-to-End Coordination
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                What Does VYOMWAY Coordinate?
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.62] text-graphite max-w-2xl">
                We act as the dedicated project-development and management
                coordinator across technical consultants, neighbouring owners,
                authorities, EPC contractors, and operations providers.
              </p>
            </div>
            <Link
              href="/about#governance"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              See role boundaries &amp; governance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COORDINATION_PILLARS.map((pillar) => (
              <article
                key={pillar.step}
                className="border border-border-grey bg-light-grey/40 flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-navy px-3 py-1 font-mono text-[11px] font-semibold text-white">
                    STAGE {pillar.step}
                  </span>
                </div>
                <div className="p-6 sm:p-7 space-y-2.5 flex-1">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    {pillar.caption}
                  </p>
                  <h3 className="font-heading text-[22px] font-bold text-navy leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-graphite">
                    {pillar.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          VISUAL 4 — HOW THE INFRASTRUCTURE MAY SUPPORT OPERATIONS
      ===================================================================== */}
      <section className="bg-navy text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
                04 &middot; Operations &amp; Commercial Potential
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-white">
                How the Infrastructure May Support Long-Term Operations.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.65] text-white/82">
                Contracted maintenance contributions from participating
                developments form the foundation of lifecycle care. Where
                separately permitted by relevant authorities, integrated
                advertising and retail interfaces may supplement ongoing
                operations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <figure className="border border-white/15 bg-navy-dark overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/vw-commercial-advertising.webp"
                  alt="Concept visualisation of discreet architectural advertising panels integrated into an elevated metro pedestrian walkway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation &middot; Integrated media
                </span>
              </div>
              <figcaption className="p-6 space-y-2">
                <h3 className="font-heading text-[21px] font-bold text-white">
                  Integrated Urban Advertising
                </h3>
                <p className="text-[14.5px] leading-relaxed text-white/78">
                  Architecturally recessed display zones planned without
                  compromising pedestrian comfort, safety sightlines, or visual
                  restraint.
                </p>
              </figcaption>
            </figure>

            <figure className="border border-white/15 bg-navy-dark overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/integrated-access-terminal.webp"
                  alt="Concept visualisation of a spacious covered metro pedestrian landing interface suitable for compact permitted retail kiosks outside main circulation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                  Concept visualisation &middot; Landing interface
                </span>
              </div>
              <figcaption className="p-6 space-y-2">
                <h3 className="font-heading text-[21px] font-bold text-white">
                  Spacious Landing &amp; Convenience Interfaces
                </h3>
                <p className="text-[14.5px] leading-relaxed text-white/78">
                  Compact commuter convenience outlets considered only where
                  generous landing geometry preserves unobstructed accessibility
                  and emergency exits.
                </p>
              </figcaption>
            </figure>
          </div>

          <CommercialOperationsSupportDiagram variant="dark" />

          <div className="border-l-4 border-[#79C4EC] bg-white/[0.05] p-5 text-[13.5px] leading-relaxed text-white/80">
            <strong className="text-white">Important regulatory notice:</strong>{" "}
            Advertising, sponsorship, and retail rights are not automatic and
            require separate statutory approvals, land/authority permissions,
            and commercial agreements. They are not presented as guaranteed
            revenue or automatic self-financing.
          </div>
        </div>
      </section>

      {/* =====================================================================
          DOWNLOADABLE DEVELOPER BROCHURE & ENQUIRY SECTION
      ===================================================================== */}
      <section className="bg-white py-16 lg:py-20 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <DownloadableResources
            variant="light"
            filterIds={[
              "developer-society-brochure",
              "metrolink-reference-overview",
            ]}
            heading="Developer & Society Reference Materials"
            subheading="Shareable PDF brochures explaining shared participation, funding separation, and the MetroLink ML-01 engineering reference."
          />
        </div>
      </section>

      {/* =====================================================================
          CLOSING SECTION & DEVELOPER ENQUIRY FORM
      ===================================================================== */}
      <section
        id="developer-enquiry"
        className="bg-light-grey py-20 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-[980px] px-5 sm:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-energy-orange font-semibold">
              Start a Development Conversation
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-navy">
              Could Your Development Benefit from a Direct Metro Connection?
            </h2>
            <p className="text-[16px] leading-relaxed text-graphite">
              Prefer a shorter first enquiry? Use our lightweight{" "}
              <Link
                href="/contact?route=project_enquiry"
                className="font-semibold text-navy underline decoration-energy-orange underline-offset-4 hover:text-infra-blue"
              >
                Project Enquiry route
              </Link>
              , or share detailed development context below. Detailed
              property-specific assessments are conducted as a separate stage.
            </p>
          </div>

          <DeveloperMeetingForm
            defaultMetroStation={defaultStationName}
            defaultLocation={defaultLocation}
            heading="Explore a Shared Metro Access Project"
            subheading="Tell us about your development, current stage, potential metro station, and interest in shared infrastructure funding."
            submitLabel="Explore a Shared Metro Access Project"
          />
        </div>
      </section>
    </>
  );
}

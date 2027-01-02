import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Info, MapPin, TrainFront } from "lucide-react";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";
import { getPublishedPrecedents } from "@/lib/public-api/precedents";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { AtlasIssueReportTrigger } from "@/components/engagement/AtlasIssueReportTrigger";
import { StationStudiesGrid } from "@/components/stations/StationStudiesGrid";
import {
  AttributionAndDisclaimerBox,
  ProjectStatusBadge,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";

export const metadata: Metadata = {
  title: "Connectivity Atlas — Metro Access Screening & Station Assessments",
  description:
    "Explore VyomWay's Connectivity Atlas — an opportunity-screening and preliminary assessment tool tracking metro station operational status separately from connectivity assessment progress.",
  keywords: [
    "metro station connectivity",
    "metro connectivity atlas",
    "metro pedestrian access",
    "shared pedestrian infrastructure",
    "urban transit access screening",
  ],
  alternates: { canonical: "/atlas" },
};

const STATION_STATUS_DEFINITIONS = [
  {
    label: "Operational",
    detail: "Station is open and operating passenger metro service per official transit references.",
  },
  {
    label: "Under construction",
    detail: "Civil, station, or trial works are in progress; station is not yet open for passenger service.",
  },
  {
    label: "Planned / approved",
    detail: "Alignment or station is officially planned or sanctioned prior to active construction.",
  },
];

const ASSESSMENT_STATUS_DEFINITIONS = [
  {
    label: "Desktop screening",
    detail: "Initial geospatial, transit-map, and catchment review conducted from public sources.",
  },
  {
    label: "Field observation",
    detail: "On-ground site walkthrough and visual access barrier documentation recorded.",
  },
  {
    label: "Preliminary assessment",
    detail: "Structured gap review, beneficiary cluster identification, and conceptual options drafted.",
  },
  {
    label: "Authority reviewed",
    detail: "Concept has undergone documented technical review with relevant public authorities.",
  },
  {
    label: "Approved / delivered",
    detail: "Formal statutory approvals granted or physical pedestrian connection commissioned.",
  },
];

export default async function AtlasPage() {
  const [atlas, precedentsRes] = await Promise.all([
    getUnifiedPublicAtlasData(),
    getPublishedPrecedents(),
  ]);
  const precedents = precedentsRes.status === "ok" ? precedentsRes.data : [];

  return (
    <>
      {/* Contextual Aerial Architectural Hero */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[460px] sm:min-h-[540px] flex items-end">
          <Image
            src="/images/vw-process-identify.webp"
            alt="Illustrative elevated aerial view of a metro station surrounded by residential towers, commercial buildings, and arterial roads"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051B38]/92 via-[#051B38]/68 to-[#051B38]/28"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/58 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                  Connectivity Atlas &middot; Opportunity Screening &amp; Preliminary Assessment
                </p>
                <h1 className="mt-4 font-heading text-[38px] sm:text-[54px] lg:text-[66px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
                  Mapping Shared Metro Access Opportunities.
                </h1>
                <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.6] text-white/86 max-w-2xl">
                  An interactive opportunity-screening and preliminary
                  assessment tool tracking metro station operational status
                  separately from VyomWay&apos;s connectivity assessment stage.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact?route=project_enquiry"
                  className="inline-flex items-center gap-2 border border-white/45 bg-[#051D3B]/45 px-5 py-3.5 text-[14px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
                >
                  Discuss a Station Area
                </Link>
                <Link
                  href="/participate"
                  className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Report an Access Gap
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <p className="mt-8 pt-4 border-t border-white/18 font-mono text-[11px] text-white/70">
              Preliminary screening tool only. VyomWay&apos;s station screening
              profiles are independent private observations and do not imply
              government authority review, approval, technical feasibility, or
              verified pedestrian connections unless supported by evidence.
            </p>
          </div>
        </div>
      </section>

      {/* Dual Status Classification Framework (Strictly Separate) */}
      <section className="bg-white py-14 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
              Classification Discipline
            </p>
            <h2 className="mt-2 font-heading text-[26px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-navy">
              Station Status and Connectivity Assessment Status Are Tracked Separately.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-graphite">
              An operational metro station does not imply an approved pedestrian
              project. Every Atlas record distinguishes verified transit status
              from VyomWay&apos;s assessment stage and labels evidence clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 border border-border-grey border-t-3 border-t-urban-green bg-light-grey/40 p-6 space-y-4">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-urban-green">
                A. Station Status (Verified Public Transport Status)
              </p>
              <ul className="space-y-3 text-[13.5px]">
                {STATION_STATUS_DEFINITIONS.map((item) => (
                  <li key={item.label} className="space-y-0.5">
                    <strong className="font-mono text-[11.5px] uppercase text-navy">
                      {item.label}
                    </strong>
                    <p className="text-graphite">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 border border-border-grey border-t-3 border-t-energy-orange bg-light-grey/40 p-6 space-y-4">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-energy-orange">
                B. Connectivity Assessment Status (VyomWay Screening Stage)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13.5px]">
                {ASSESSMENT_STATUS_DEFINITIONS.map((item) => (
                  <div key={item.label} className="bg-white border border-border-grey p-3.5 space-y-1">
                    <strong className="font-mono text-[11px] uppercase text-navy block">
                      {item.label}
                    </strong>
                    <p className="text-graphite text-[13px] leading-snug">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Geographic Atlas Map */}
      <section className="bg-light-grey py-12 sm:py-16 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <MetroAtlasMap
            stations={atlas.stations}
            corridors={atlas.corridors}
            opportunities={atlas.opportunities}
          />

          <AtlasIssueReportTrigger />

          <div className="bg-white border border-border-grey p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                Evidence Transparency &amp; Preliminary Scope
              </p>
              <p className="text-[14.5px] leading-relaxed text-graphite">
                {atlas.sourceStatus === "uci_live"
                  ? "Showing published station records alongside VyomWay's preliminary desktop screening profiles. Inclusion in the Atlas identifies an area for further evaluation and never implies government authority approval, technical feasibility, or verified pedestrian links."
                  : "Showing published preliminary station profiles documented by VyomWay for opportunity screening. Every profile explicitly differentiates verified public transport data, desktop observations, field observations, assumptions, and items pending field verification."}
              </p>
            </div>
            <a
              href="#station-studies"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Inspect station profiles ({atlas.showcaseStations.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Station Assessments Grid */}
      <section
        id="station-studies"
        className="bg-white py-16 sm:py-22 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Station Assessments
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                Station-Level Connectivity Screening Profiles.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-graphite max-w-2xl">
                Each profile presents verified transit status, locality,
                coordinates, surrounding development clusters, evidence-labelled
                observations, items pending field verification, and a
                downloadable assessment summary PDF.
              </p>
            </div>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-steel-grey shrink-0">
              {atlas.showcaseStations.length} Published Station Profiles
            </span>
          </div>

          <StationStudiesGrid
            stations={atlas.showcaseStations}
            headingTag="h3"
          />
        </div>
      </section>

      {/* Published Opportunities */}
      <section
        id="opportunities"
        className="bg-light-grey py-16 sm:py-22 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              Project Opportunities
            </p>
            <h2 className="mt-3 font-heading text-[30px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-navy">
              Station Access Gaps Open for Stakeholder Dialogue.
            </h2>
          </div>

          {atlas.opportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {atlas.opportunities.map((opp) => (
                <article
                  key={opp.slug}
                  className="bg-white border border-border-grey p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <StationStatusBadge status={opp.stationStatus} />
                      <ProjectStatusBadge status={opp.projectStatus} />
                    </div>
                    <h3 className="font-heading text-[22px] font-bold text-navy leading-snug">
                      <Link
                        href={`/opportunities/${opp.slug}`}
                        className="hover:text-infra-blue transition-colors"
                      >
                        {opp.title}
                      </Link>
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-graphite">
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          className="h-3.5 w-3.5 text-infra-blue"
                          aria-hidden="true"
                        />
                        {opp.locationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Compass
                          className="h-3.5 w-3.5 text-energy-orange"
                          aria-hidden="true"
                        />
                        {opp.metroStationName}
                      </span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-graphite line-clamp-3">
                      {opp.connectivityProblem}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border-grey flex items-center justify-between gap-3">
                    <span className="font-mono text-[11.5px] text-graphite">
                      Reviewed {opp.lastReviewedAt.slice(0, 10)}
                    </span>
                    <Link
                      href={`/opportunities/${opp.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors"
                    >
                      Inspect Opportunity
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-border-grey p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="font-heading text-[20px] font-bold text-navy">
                  Have a development, society, or corridor near a metro station?
                </p>
                <p className="text-[14.5px] leading-relaxed text-graphite">
                  All tracked station profiles above are currently at desktop
                  screening stage. Dedicated project opportunity briefs are
                  published only after field verification and initial
                  stakeholder scoping.
                </p>
              </div>
              <Link
                href="/contact?route=project_enquiry"
                className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
              >
                Propose a Station Catchment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Documented Third-Party Precedents (When Present) */}
      {precedents.length > 0 && (
        <section
          id="precedents"
          className="bg-white py-16 sm:py-22 scroll-mt-20"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                Market Reference &middot; Third-Party Precedents Only
              </p>
              <h2 className="font-heading text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-navy">
                Documented Urban Connectivity Precedents.
              </h2>
              <p className="flex items-start gap-2 text-[14px] text-graphite">
                <Info
                  className="h-4 w-4 text-infra-blue shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Independent third-party projects documented from public
                  sources for reference context — not VyomWay projects.
                </span>
              </p>
            </div>

            <div className="space-y-6">
              {precedents.map((prec) => (
                <article
                  key={prec.slug}
                  className="bg-light-grey/50 border border-border-grey p-7 space-y-4"
                >
                  <div>
                    <span className="inline-flex items-center border border-border-grey bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                      Third-Party Precedent &middot; {prec.precedentStatus}
                    </span>
                    <h3 className="mt-2 font-heading text-[22px] font-bold text-navy">
                      {prec.projectName}
                    </h3>
                    <p className="text-[14px] text-infra-blue font-medium">
                      {prec.developmentName} &middot; {prec.regionName}
                    </p>
                  </div>
                  <p className="text-[15px] leading-relaxed text-graphite">
                    {prec.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border-grey pt-4 text-[13.5px]">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-graphite/75 block">
                        Implemented / Reported By
                      </span>
                      <strong className="text-navy">
                        {prec.implementedByThirdParty}
                      </strong>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-graphite/75 block">
                        Transit Interface
                      </span>
                      <strong className="text-navy inline-flex items-center gap-1">
                        <TrainFront
                          className="h-3.5 w-3.5 text-infra-blue"
                          aria-hidden="true"
                        />
                        {prec.transportConnection}
                      </strong>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-graphite/75 block">
                        Reported Funding / Structure
                      </span>
                      <strong className="text-navy">
                        {prec.reportedFundingModel}
                      </strong>
                    </div>
                  </div>
                  <AttributionAndDisclaimerBox
                    sources={prec.sourceAttribution}
                    lastReviewedAt={prec.lastReviewedAt}
                    version={prec.version}
                    disclaimer={prec.disclaimer}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

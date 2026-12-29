import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  AlertTriangle,
  Compass,
  MapPin,
  TrainFront,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { getPublishedOpportunityBySlug } from "@/lib/public-api/opportunities";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { ParticipationForm } from "@/components/ParticipationForm";
import { ProjectEngagementSection } from "@/components/engagement/ProjectEngagementSection";
import {
  AttributionAndDisclaimerBox,
  CatalogEmptyState,
  ProjectStatusBadge,
  PublishedMediaGallery,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const res = await getPublishedOpportunityBySlug(slug);
  if (res.status !== "ok") {
    return {
      title: "Connectivity Opportunity",
      robots: { index: false, follow: false },
    };
  }
  const opp = res.data;
  return {
    title: `${opp.title} — ${opp.metroStationName} Connectivity Opportunity`,
    description: `${opp.connectivityProblem.slice(0, 155)} Preliminary concept by VYOMWAY.`,
    alternates: { canonical: `/opportunities/${opp.slug}` },
    openGraph: {
      title: `${opp.title} | VYOMWAY Connectivity Atlas`,
      description: opp.connectivityProblem.slice(0, 200),
    },
  };
}

export default async function OpportunityDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const res = await getPublishedOpportunityBySlug(slug);

  if (res.status === "not_found") {
    notFound();
  }

  if (res.status !== "ok") {
    return (
      <section className="bg-light-grey py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <CatalogEmptyState
            statusKind={
              res.status === "unconfigured" ? "unconfigured" : "unavailable"
            }
            title="Published Opportunity Temporarily Unavailable"
            description="Unable to reach the published connectivity catalog at this moment. Please try again shortly."
          />
        </div>
      </section>
    );
  }

  const opp = res.data;

  return (
    <>
      {/* 1. Opportunity Title, Location, Metro Station & Project Status */}
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-5">
          <Link
            href="/opportunities"
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#79C4EC] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Published Opportunities
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <ProjectStatusBadge status={opp.projectStatus} />
            <StationStatusBadge status={opp.stationStatus} />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/75">
              {opp.regionName}
            </span>
          </div>

          <h1 className="font-heading text-[32px] sm:text-[46px] font-bold leading-[1.09] tracking-[-0.025em] text-white max-w-4xl">
            {opp.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[#A7CBE4]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-energy-orange" aria-hidden="true" />
              {opp.locationLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TrainFront className="h-4 w-4 text-[#79C4EC]" aria-hidden="true" />
              {opp.stationSlug ? (
                <Link
                  href={`/stations/${opp.stationSlug}`}
                  className="underline text-white hover:text-[#79C4EC]"
                >
                  {opp.metroStationName}
                </Link>
              ) : (
                opp.metroStationName
              )}{" "}
              ({opp.metroLine})
            </span>
          </div>

          <div className="pt-2">
            <a
              href="#participate-opportunity"
              className="inline-flex items-center bg-energy-orange px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
            >
              Participate / Share Feedback on This Opportunity
            </a>
          </div>
        </div>
      </section>

      {/* Preliminary Proposal Distinction Banner */}
      <div className="bg-[#FFF8F1] border-b border-energy-orange/35">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-3.5 flex items-start gap-3 text-[13.5px] text-navy">
          <AlertTriangle
            className="h-4 w-4 text-energy-orange shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>
            <strong>Status: {opp.projectStatus}.</strong> This page presents a{" "}
            <strong>VYOMWAY preliminary connectivity proposal</strong> based on
            verified public and site-context information. It is{" "}
            <strong>not</strong> an approved engineering design, statutory
            clearance, or completed construction project.
          </p>
        </div>
      </div>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-12">
          {/* 3, 4, 5: Connectivity Problem, Verified Existing Condition & Surrounding Context */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-border-grey border-t-2 border-t-energy-orange p-6 space-y-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-energy-orange font-semibold">
                01 &middot; The Connectivity Problem
              </p>
              <p className="text-[15px] leading-[1.72] text-graphite">
                {opp.connectivityProblem}
              </p>
            </div>

            <div className="border border-border-grey border-t-2 border-t-infra-blue p-6 space-y-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-infra-blue font-semibold">
                02 &middot; Verified Existing Condition
              </p>
              <p className="text-[15px] leading-[1.72] text-graphite">
                {opp.verifiedExistingCondition}
              </p>
            </div>

            <div className="border border-border-grey border-t-2 border-t-navy p-6 space-y-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy font-semibold">
                03 &middot; Surrounding Development Context
              </p>
              <p className="text-[15px] leading-[1.72] text-graphite">
                {opp.surroundingDevelopmentContext}
              </p>
            </div>
          </div>

          {/* 6, 7, 8: Proposed Preliminary Solution, Route Concept, Map & Supported Approximate Dimensions */}
          <div className="border border-border-grey bg-light-grey/50 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue flex items-center gap-1.5">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Proposed Preliminary Solution (Subject to Technical Assessment)
                </p>
                <h2 className="mt-2 font-heading text-[24px] sm:text-[28px] font-bold text-navy">
                  {opp.proposedPreliminarySolution.solutionType}
                </h2>
              </div>
              {opp.corridorSlug && (
                <Link
                  href={`/corridors/${opp.corridorSlug}`}
                  className="text-[14px] font-semibold text-infra-blue hover:text-navy underline"
                >
                  View Parent Corridor Context
                </Link>
              )}
            </div>

            <p className="text-[16px] leading-[1.75] text-graphite">
              {opp.proposedPreliminarySolution.summary}
            </p>

            {opp.proposedRouteConcept && (
              <div className="bg-white border border-border-grey p-5 space-y-1.5">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue">
                  Preliminary Route / Infrastructure Concept
                </p>
                <p className="text-[15px] leading-[1.7] text-graphite">
                  {opp.proposedRouteConcept}
                </p>
              </div>
            )}

            {/* Approximate Dimensions — ONLY shown when supported in published snapshot */}
            {opp.approximateDimensions && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {opp.approximateDimensions.straightLineMeters != null && (
                  <div className="bg-white border border-border-grey p-4">
                    <div className="font-mono text-[10.5px] uppercase text-graphite">
                      Straight-Line Distance
                    </div>
                    <div className="mt-1 font-mono text-[22px] font-bold text-navy">
                      ~{Math.round(opp.approximateDimensions.straightLineMeters)} m
                    </div>
                  </div>
                )}
                {opp.approximateDimensions.existingWalkingMeters != null && (
                  <div className="bg-white border border-border-grey p-4">
                    <div className="font-mono text-[10.5px] uppercase text-graphite">
                      Current Walking Route
                    </div>
                    <div className="mt-1 font-mono text-[22px] font-bold text-navy">
                      ~{Math.round(opp.approximateDimensions.existingWalkingMeters)} m
                    </div>
                  </div>
                )}
                {opp.approximateDimensions.indicativeSpanMeters != null && (
                  <div className="bg-white border border-border-grey p-4">
                    <div className="font-mono text-[10.5px] uppercase text-graphite">
                      Indicative Preliminary Span
                    </div>
                    <div className="mt-1 font-mono text-[22px] font-bold text-energy-orange">
                      ~{Math.round(opp.approximateDimensions.indicativeSpanMeters)} m
                    </div>
                  </div>
                )}
                <p className="sm:col-span-3 font-mono text-[11.5px] text-graphite">
                  Measurement basis: {opp.approximateDimensions.measurementBasis}
                </p>
              </div>
            )}

            <MetroAtlasMap
              stations={[]}
              corridors={[]}
              opportunities={[opp]}
              initialCenter={opp.location}
              initialZoom={15}
              compact
            />
          </div>

          <PublishedMediaGallery assets={opp.assets} />

          {/* 9 & 10: Beneficiaries & Documented Alternatives */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-border-grey p-6 sm:p-8 space-y-4">
              <h2 className="font-heading text-[20px] font-bold text-navy">
                Who Could Benefit
              </h2>
              <ul className="space-y-2 text-[15px] text-graphite">
                {opp.beneficiaryCategories.map((cat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-infra-blue shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{cat}</span>
                  </li>
                ))}
              </ul>
              {opp.approvedNamedProperties.length > 0 && (
                <div className="pt-4 border-t border-border-grey space-y-1.5">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue">
                    Approved Named Beneficiary Properties
                  </p>
                  <p className="text-[14.5px] text-navy">
                    {opp.approvedNamedProperties.join(", ")}
                  </p>
                  <p className="text-[12.5px] text-graphite">
                    Listing a property indicates spatial proximity and does not
                    imply confirmed participation or financial commitment.
                  </p>
                </div>
              )}
            </div>

            <div className="border border-border-grey p-6 sm:p-8 space-y-4">
              <h2 className="font-heading text-[20px] font-bold text-navy">
                Documented Alternative Solutions
              </h2>
              {opp.documentedAlternatives.length > 0 ? (
                <div className="space-y-4">
                  {opp.documentedAlternatives.map((alt, idx) => (
                    <div
                      key={idx}
                      className="border-t border-border-grey pt-3 first:border-t-0 first:pt-0"
                    >
                      <h3 className="font-heading text-[16px] font-semibold text-navy">
                        {alt.option}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-graphite">
                        {alt.summary}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[14.5px] text-graphite">
                  Alternative infrastructure pathways (at-grade upgrades, FOB,
                  covered walkway, or integrated vertical access) will be
                  benchmarked formally during Stage-1 technical assessment.
                </p>
              )}
            </div>
          </div>

          {/* 11: Preliminary Constraints & Unknowns */}
          <div className="border border-border-grey p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-[20px] font-bold text-navy flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-energy-orange" aria-hidden="true" />
              Preliminary Constraints &amp; What Remains Unknown
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[14.5px] text-graphite">
              {opp.preliminaryConstraintsAndUnknowns.map((item, idx) => (
                <li
                  key={idx}
                  className="bg-light-grey border border-border-grey px-4 py-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 13 & 14: Sources, Attribution & Disclaimer */}
          <AttributionAndDisclaimerBox
            sources={opp.sourceAttribution}
            lastReviewedAt={opp.lastReviewedAt}
            version={opp.version}
            disclaimer={opp.disclaimer}
          />

          {/* 14b. Project Participation & Engagement System */}
          <ProjectEngagementSection
            projectId={opp.slug}
            projectTitle={opp.title}
            stationId={opp.stationSlug ?? opp.slug}
            stationName={opp.metroStationName}
            opportunityId={opp.slug}
            projectStatus={opp.projectStatus}
            participationOpen
            mapCenter={opp.location}
            sourcePage={`/opportunities/${opp.slug}`}
          />

          {/* 15: Embedded Linked Public Participation Form */}
          <div id="participate-opportunity" className="scroll-mt-24 pt-2">
            <ParticipationForm
              opportunitySlug={opp.slug}
              stationSlug={opp.stationSlug ?? ""}
              corridorSlug={opp.corridorSlug ?? ""}
              contextTitle={opp.title}
            />
          </div>
        </div>
      </section>
    </>
  );
}

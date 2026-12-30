import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, Footprints, MapPin } from "lucide-react";
import { getStationCaseStudyBySlug } from "@/lib/public-catalog";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import {
  AttributionAndDisclaimerBox,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";
import { ProjectEngagementSection } from "@/components/engagement/ProjectEngagementSection";
import type { EvidenceClass } from "@/lib/editorial-stations";

function EvidenceTag({ label }: { label: EvidenceClass }) {
  const styles: Record<EvidenceClass, string> = {
    Verified: "bg-[#E6F4EC] text-[#115E38] border-[#B6E2CA]",
    Observed: "bg-[#E8F4FB] text-[#082B55] border-[#B6D9EE]",
    Modelled: "bg-[#EEF2FF] text-[#312E81] border-[#C7D2FE]",
    Assumed: "bg-[#F4F6F8] text-[#454B54] border-[#CBD3DC]",
    Conceptual: "bg-[#FFF3E6] text-[#9A4200] border-[#F7CCA0]",
  };
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${styles[label]}`}
    >
      {label}
    </span>
  );
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const study = await getStationCaseStudyBySlug(slug);
  if (!study) {
    return {
      title: "Metro Station",
      robots: { index: false, follow: false },
    };
  }
  const st = study.station;
  return {
    title: `${st.stationName} — Metro Connectivity Case Study`,
    description: `${st.stationName} (${st.metroLine}) pedestrian connectivity context, verified station status, access observations, and potential improvements in ${st.regionName}.`,
    alternates: { canonical: `/stations/${st.slug}` },
    openGraph: {
      title: `${st.stationName} — VYOMWAY Connectivity Atlas`,
      description: st.surroundingContext,
    },
  };
}

export default async function StationDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const study = await getStationCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const { station: st, editorial, relatedOpportunities, relatedCorridors } =
    study;

  const publicAssessmentStatus =
    editorial?.publicAssessmentStatus ??
    (relatedOpportunities.length > 0
      ? "Opportunity identified"
      : "Under assessment");

  const headerImageSrc =
    editorial?.editorialVisualSrc ?? "/images/redesign/hero-mumbai-metro.webp";
  const headerImageCaption =
    editorial?.editorialVisualCaption ??
    "Illustrative Mumbai Metro neighbourhood context — not a completed VYOMWAY project.";

  return (
    <>
      {/* 1. Large Station / Locality Editorial Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[460px] sm:min-h-[540px] flex items-end">
          <Image
            src={headerImageSrc}
            alt={`${st.stationName} (${st.metroLine}) — ${st.regionName} illustrative urban context`}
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

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 sm:py-18 space-y-6">
            <Link
              href="/atlas#station-studies"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#79C4EC] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Connectivity Atlas &amp; Station Studies
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <StationStatusBadge status={st.operationalStatus} />
              <span className="inline-flex items-center border border-white/30 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                Status: {publicAssessmentStatus}
              </span>
              <span className="inline-flex items-center bg-[#082B55]/75 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/95">
                {editorial?.locality ?? st.regionName}
              </span>
            </div>

            <div className="max-w-4xl">
              <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[72px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                {st.stationName}
              </h1>
              <p className="mt-3 text-[18px] sm:text-[20px] text-[#A7CBE4]">
                {st.metroLine} &middot; {st.transitOperator}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={`/developers?station=${encodeURIComponent(st.slug)}&name=${encodeURIComponent(st.stationName)}`}
                className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Explore a Connectivity Opportunity
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/participate?station=${encodeURIComponent(st.slug)}&title=${encodeURIComponent(st.stationName)}`}
                className="inline-flex items-center gap-2 border border-white/45 bg-white/10 px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
              >
                Report a Connectivity Issue
              </Link>
            </div>

            <p className="pt-3 border-t border-white/15 font-mono text-[11px] text-white/65">
              {headerImageCaption}
            </p>
          </div>
        </div>
      </section>

      {/* Main Urban Planning Case Study Body */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          {/* 3. Short Locality Introduction + 4. Interactive Location Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
                    Locality Introduction
                  </p>
                  <EvidenceTag label="Verified" />
                </div>
                <h2 className="mt-3 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.12] text-navy">
                  Station &amp; Neighbourhood Context
                </h2>
                <p className="mt-4 text-[16.5px] leading-[1.7] text-graphite">
                  {st.surroundingContext}
                </p>
              </div>

              <div className="border-t border-border-grey pt-5 space-y-2.5 text-[14px]">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
                    Coordinates
                  </span>
                  <span className="font-mono text-[12.5px] text-navy">
                    {st.location.lat.toFixed(5)}° N, {st.location.lng.toFixed(5)}° E
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
                    Transit Status
                  </span>
                  <span className="text-right text-navy font-medium">
                    {st.operationalStatus}
                  </span>
                </div>
                <p className="pt-2 text-[13px] leading-relaxed text-graphite/80">
                  {st.statusVerificationNote}
                </p>
              </div>

              {editorial?.arterialContext && editorial.arterialContext.length > 0 && (
                <div className="border-t border-border-grey pt-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-infra-blue">
                      Key Arterial &amp; Precinct Context
                    </span>
                    <EvidenceTag label="Observed" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editorial.arterialContext.map((road) => (
                      <span
                        key={road}
                        className="border border-border-grey bg-light-grey px-3 py-1 text-[13px] text-navy"
                      >
                        {road}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Location Map
                </p>
                <Link
                  href="/atlas"
                  className="text-[13px] font-semibold text-navy hover:text-energy-orange"
                >
                  Open full Mumbai Atlas &rarr;
                </Link>
              </div>
              <MetroAtlasMap
                stations={[st]}
                corridors={relatedCorridors}
                opportunities={relatedOpportunities}
                initialCenter={st.location}
                initialZoom={15}
                compact
              />
            </div>
          </div>

          {/* 5. Existing Pedestrian Access & 6. Identified Connectivity Observations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-border-grey">
            <div className="lg:col-span-5 border border-border-grey bg-light-grey/50 p-7 sm:p-9 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-[24px] font-bold text-navy flex items-center gap-2">
                  <Footprints
                    className="h-5 w-5 text-infra-blue shrink-0"
                    aria-hidden="true"
                  />
                  Existing Pedestrian Access
                </h2>
                <EvidenceTag
                  label={editorial?.existingAccessEvidence ?? "Verified"}
                />
              </div>

              <p className="text-[15.5px] leading-[1.7] text-graphite">
                {st.verifiedAccessInfo}
              </p>

              {st.existingPedestrianConnections.length > 0 ? (
                <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-navy">
                  {st.existingPedestrianConnections.map((conn, idx) => (
                    <li key={idx}>{conn}</li>
                  ))}
                </ul>
              ) : (
                <div className="border-l-2 border-navy bg-white p-4 text-[13.5px] leading-relaxed text-graphite">
                  <strong className="text-navy">
                    Further site assessment required.
                  </strong>{" "}
                  {st.existingConnectionsNote}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-navy">
                  Identified Connectivity Observations
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite/70">
                  Evidence-labelled
                </span>
              </div>

              {editorial?.observations && editorial.observations.length > 0 ? (
                <div className="divide-y divide-border-grey border-y border-border-grey">
                  {editorial.observations.map((obs, idx) => (
                    <div key={idx} className="py-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-[18px] font-bold text-navy">
                          {obs.title}
                        </h3>
                        <EvidenceTag label={obs.evidenceClass} />
                      </div>
                      <p className="text-[15px] leading-[1.65] text-graphite">
                        {obs.detail}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border border-border-grey p-6 text-[15px] text-graphite">
                  Detailed pedestrian observations for this station are being
                  compiled through site walks and community reports. Further
                  site assessment required.
                </div>
              )}
            </div>
          </div>

          {/* 7. Surrounding Published Opportunities & 8. Possible Conceptual Interventions */}
          <div className="space-y-10 pt-12 border-t border-border-grey">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-energy-orange">
                  Illustrative Possibilities &middot; Not Approved Designs
                </p>
                <h2 className="mt-2 font-heading text-[28px] sm:text-[36px] font-bold leading-[1.1] text-navy">
                  Possible Pedestrian Interventions
                </h2>
              </div>
              <EvidenceTag label="Conceptual" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(editorial?.possibleInterventions ?? []).map((item, idx) => (
                <div
                  key={idx}
                  className="border border-border-grey border-t-2 border-t-navy bg-light-grey/40 p-7 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-energy-orange">
                      CONCEPT 0{idx + 1}
                    </span>
                    <EvidenceTag label={item.evidenceClass} />
                  </div>
                  <h3 className="font-heading text-[20px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-graphite">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {relatedOpportunities.length > 0 && (
              <div className="border border-border-grey p-7 space-y-4">
                <h3 className="font-heading text-[20px] font-bold text-navy flex items-center gap-2">
                  <Compass
                    className="h-5 w-5 text-energy-orange"
                    aria-hidden="true"
                  />
                  Published Connectivity Opportunities Linked to {st.stationName}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {relatedOpportunities.map((opp) => (
                    <Link
                      key={opp.slug}
                      href={`/opportunities/${opp.slug}`}
                      className="border border-border-grey p-5 hover:border-navy transition-colors flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-heading text-[17px] font-bold text-navy">
                          {opp.title}
                        </div>
                        <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-infra-blue">
                          {opp.projectStatus}
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-navy shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 8b. What Could a Better Connection Achieve? + Urban Impact Readiness */}
          <div className="space-y-8 pt-12 border-t border-border-grey">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
                  Potential Outcomes &middot; Subject to Site-Specific Assessment
                </p>
                <h2 className="mt-2 font-heading text-[28px] sm:text-[36px] font-bold leading-[1.1] text-navy">
                  What could a better connection achieve?
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-graphite">
                  The items below describe potential benefits of improved
                  pedestrian infrastructure around {st.stationName}. They are
                  not measured results and require station-specific pedestrian
                  and feeder-traffic assessment before any quantitative claims.
                </p>
              </div>
              <EvidenceTag label="Conceptual" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <ul className="lg:col-span-5 divide-y divide-border-grey border-y border-border-grey">
                {(
                  editorial?.potentialConnectionBenefits ?? [
                    "More direct pedestrian access.",
                    "Less dependence on short feeder trips, where applicable.",
                    "Reduced access detours.",
                    "Improved pedestrian safety and circulation.",
                    "Better integration between surrounding developments and Metro.",
                  ]
                ).map((benefit, idx) => (
                  <li key={idx} className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-[11.5px] font-semibold text-energy-orange shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[15.5px] leading-[1.55] text-navy font-medium">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              {editorial?.urbanImpactAssessment && (
                <div className="lg:col-span-7 border border-border-grey bg-light-grey/45 p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-[19px] font-bold text-navy">
                      Feeder-Access &amp; Demand Assessment Record
                    </h3>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] border border-navy/25 bg-white px-2.5 py-0.5 text-navy">
                      Confidence: {editorial.urbanImpactAssessment.confidenceTier}
                    </span>
                  </div>

                  <dl className="divide-y divide-border-grey text-[14px]">
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Existing feeder-vehicle patterns
                      </dt>
                      <dd className="sm:col-span-7 text-navy">
                        {editorial.urbanImpactAssessment.existingFeederVehiclePatterns}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Pedestrian demand
                      </dt>
                      <dd className="sm:col-span-7 text-navy">
                        {editorial.urbanImpactAssessment.pedestrianDemand}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Peak-hour access conditions
                      </dt>
                      <dd className="sm:col-span-7 text-navy">
                        {editorial.urbanImpactAssessment.peakHourAccessConditions}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Estimated short trips shifted
                      </dt>
                      <dd className="sm:col-span-7 text-graphite">
                        {editorial.urbanImpactAssessment
                          .estimatedShortVehicleTripsShifted ??
                          "Not estimated — pending station-specific field survey."}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Observed traffic &amp; pedestrian data
                      </dt>
                      <dd className="sm:col-span-7 text-graphite">
                        {editorial.urbanImpactAssessment.observedTrafficAndPedestrianData}
                      </dd>
                    </div>
                    <div className="pt-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <dt className="sm:col-span-5 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite/75">
                        Assumptions &amp; confidence
                      </dt>
                      <dd className="sm:col-span-7 text-graphite">
                        {editorial.urbanImpactAssessment.assumptionsAndConfidenceLevel}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* 9b. Dedicated Project Participation & Engagement System */}
          <ProjectEngagementSection
            projectId={st.slug}
            projectTitle={st.stationName}
            stationId={st.slug}
            stationName={st.stationName}
            opportunityId={relatedOpportunities[0]?.slug ?? ""}
            projectStatus={publicAssessmentStatus}
            participationOpen
            mapCenter={st.location}
            sourcePage={`/stations/${st.slug}`}
          />

          {/* 10. Developer & Community Participation Dual Action Band */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            <div className="bg-navy text-white p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
                  For Developers &amp; Property Owners
                </p>
                <h2 className="font-heading text-[28px] sm:text-[32px] font-bold leading-[1.12] text-white">
                  Own or developing a property near {st.stationName}?
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-white/82">
                  Explore practical pedestrian connection options, arrange a
                  site walkthrough, or discuss a structured feasibility pathway
                  for your property.
                </p>
              </div>
              <div>
                <Link
                  href={`/developers?station=${encodeURIComponent(st.slug)}&name=${encodeURIComponent(st.stationName)}`}
                  className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                >
                  Discuss Your Development
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-light-grey border border-border-grey p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
                  For Residents &amp; Commuters
                </p>
                <h2 className="font-heading text-[28px] sm:text-[32px] font-bold leading-[1.12] text-navy">
                  Walk to {st.stationName} every day?
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-graphite">
                  Share an on-ground access barrier, difficult crossing, or
                  missing footpath with an optional photograph. All reports are
                  moderated privately.
                </p>
              </div>
              <div>
                <Link
                  href={`/participate?station=${encodeURIComponent(st.slug)}&title=${encodeURIComponent(st.stationName)}`}
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors"
                >
                  Report a Connectivity Issue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* 9. Status, Sources & Evidence Notice */}
          <AttributionAndDisclaimerBox
            sources={st.sourceAttribution}
            lastReviewedAt={st.lastReviewedAt}
            version={st.version}
            disclaimer={st.disclaimer}
          />
        </div>
      </section>
    </>
  );
}

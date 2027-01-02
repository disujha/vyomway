import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ClipboardList,
  Compass,
  Download,
  Footprints,
  MapPin,
} from "lucide-react";
import { getStationCaseStudyBySlug } from "@/lib/public-catalog";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { AttributionAndDisclaimerBox } from "@/components/public/PublicationPrimitives";
import { ProjectEngagementSection } from "@/components/engagement/ProjectEngagementSection";
import {
  normalizeAtlasStationStatus,
  type EvidenceClass,
} from "@/lib/editorial-stations";

function EvidenceTag({ label }: { label: EvidenceClass }) {
  const styles: Record<EvidenceClass, string> = {
    "Verified public transport data":
      "bg-[#E6F4EC] text-[#115E38] border-[#B6E2CA]",
    "Desktop observation": "bg-[#E8F4FB] text-[#082B55] border-[#B6D9EE]",
    "Field observation": "bg-[#EEF2FF] text-[#312E81] border-[#C7D2FE]",
    Assumption: "bg-[#F4F6F8] text-[#454B54] border-[#CBD3DC]",
    "Preliminary concept": "bg-[#FFF3E6] text-[#9A4200] border-[#F7CCA0]",
  };
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${styles[label]}`}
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
    title: `${st.stationName} — Connectivity Assessment Profile`,
    description: `${st.stationName} (${st.metroLine}) preliminary pedestrian connectivity profile, verified station status, surrounding clusters, and items pending field verification.`,
    alternates: { canonical: `/stations/${st.slug}` },
    openGraph: {
      title: `${st.stationName} — VyomWay Connectivity Atlas`,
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

  const stationStatus =
    editorial?.stationStatus ?? normalizeAtlasStationStatus(st.operationalStatus);
  const connectivityAssessmentStatus =
    editorial?.connectivityAssessmentStatus ??
    (relatedOpportunities.length > 0
      ? "Preliminary assessment"
      : "Desktop screening");
  const officialStationName = editorial?.officialStationName ?? st.stationName;

  const headerImageSrc =
    editorial?.editorialVisualSrc ?? "/images/redesign/hero-mumbai-metro.webp";
  const headerImageCaption =
    editorial?.editorialVisualCaption ??
    "Illustrative Mumbai Metro neighbourhood context — not a completed VyomWay project.";

  return (
    <>
      {/* 1. Station Editorial Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[460px] sm:min-h-[540px] flex items-end">
          <Image
            src={headerImageSrc}
            alt={`Illustrative urban corridor context for ${st.stationName} (${st.metroLine})`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051B38]/76"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/96 via-[#051B38]/66 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 sm:py-18 space-y-6">
            <Link
              href="/atlas#station-studies"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#79C4EC] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Connectivity Atlas &amp; Station Assessments
            </Link>

            {/* Explicitly Separated Station Status vs Connectivity Assessment Status */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center border border-[#B6E2CA] bg-[#E6F4EC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#115E38]">
                Station Status: {stationStatus}
              </span>
              <span className="inline-flex items-center border border-[#F7CCA0] bg-[#FFF3E6] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A4200]">
                Connectivity Assessment: {connectivityAssessmentStatus}
              </span>
              <span className="inline-flex items-center bg-[#082B55]/85 border border-white/20 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/95">
                {editorial?.locality ?? st.regionName}
              </span>
            </div>

            <div className="max-w-4xl">
              <h1 className="font-heading text-[38px] sm:text-[54px] lg:text-[68px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                {st.stationName}
              </h1>
              <p className="mt-2.5 text-[17px] sm:text-[19px] text-[#A7CBE4]">
                {st.metroLine} &middot; {st.transitOperator}
              </p>
              <p className="mt-1.5 font-mono text-[11.5px] text-white/75">
                Official station designation: {officialStationName} &middot;
                Last reviewed: {st.lastReviewedAt.slice(0, 10)}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={`/api/stations/${st.slug}/summary`}
                download
                className="inline-flex items-center gap-2 bg-white px-5 py-3.5 text-[14px] font-semibold text-navy hover:bg-[#8CD9BE] hover:text-navy-dark transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Station Assessment Summary (PDF)
              </a>
              <Link
                href={`/contact?route=project_enquiry&station=${encodeURIComponent(st.stationName)}`}
                className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Discuss a Property Near This Station
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/participate?station=${encodeURIComponent(st.slug)}&title=${encodeURIComponent(st.stationName)}`}
                className="inline-flex items-center gap-2 border border-white/45 bg-white/10 px-5 py-3.5 text-[14px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
              >
                Report an Access Barrier
              </Link>
            </div>

            <p className="pt-3 border-t border-white/15 font-mono text-[11px] text-white/65">
              {headerImageCaption}
            </p>
          </div>
        </div>
      </section>

      {/* Main Station Profile Body */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          {/* Station Metadata + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
                    Station Profile &amp; Verified Transit Context
                  </p>
                  <EvidenceTag label="Verified public transport data" />
                </div>
                <h2 className="mt-3 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.12] text-navy">
                  Locality &amp; Station Record
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-graphite">
                  {st.surroundingContext}
                </p>
              </div>

              <dl className="border-t border-border-grey pt-5 space-y-3 text-[13.5px]">
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Official Station Name
                  </dt>
                  <dd className="text-right font-semibold text-navy">
                    {officialStationName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Metro Line &amp; Operator
                  </dt>
                  <dd className="text-right text-navy">
                    {st.metroLine} ({st.transitOperator})
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Station Status
                  </dt>
                  <dd className="text-right font-semibold text-[#115E38]">
                    {stationStatus}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Assessment Status
                  </dt>
                  <dd className="text-right font-semibold text-[#9A4200]">
                    {connectivityAssessmentStatus}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Locality
                  </dt>
                  <dd className="text-right text-navy">
                    {editorial?.locality ?? st.regionName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Coordinates
                  </dt>
                  <dd className="font-mono text-[12px] text-navy">
                    {st.location.lat.toFixed(5)}° N, {st.location.lng.toFixed(5)}° E
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-steel-grey">
                    Last Reviewed
                  </dt>
                  <dd className="font-mono text-[12px] text-navy">
                    {st.lastReviewedAt.slice(0, 10)}
                  </dd>
                </div>
                <p className="pt-2 border-t border-border-grey text-[13px] leading-relaxed text-graphite/85">
                  {st.statusVerificationNote}
                </p>
              </dl>

              {editorial?.arterialContext &&
                editorial.arterialContext.length > 0 && (
                  <div className="border-t border-border-grey pt-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-infra-blue">
                        Arterial Corridor Context
                      </span>
                      <EvidenceTag label="Desktop observation" />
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
                  Open full Connectivity Atlas &rarr;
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

          {/* Relevant Surrounding Development Clusters & Items Pending Field Verification */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12 border-t border-border-grey">
            <div className="border border-border-grey border-t-3 border-t-navy bg-light-grey/45 p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-[22px] font-bold text-navy flex items-center gap-2">
                  <Building2
                    className="h-5 w-5 text-infra-blue shrink-0"
                    aria-hidden="true"
                  />
                  Relevant Surrounding Development Clusters
                </h2>
                <EvidenceTag label="Desktop observation" />
              </div>
              <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-graphite">
                {(
                  editorial?.surroundingDevelopmentClusters ?? [
                    st.surroundingContext,
                  ]
                ).map((cluster, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 bg-navy shrink-0"
                      aria-hidden="true"
                    />
                    <span>{cluster}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border-grey border-t-3 border-t-energy-orange bg-[#FFF8F1]/60 p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-[22px] font-bold text-navy flex items-center gap-2">
                  <ClipboardList
                    className="h-5 w-5 text-energy-orange shrink-0"
                    aria-hidden="true"
                  />
                  Items Pending Field Verification
                </h2>
                <EvidenceTag label="Assumption" />
              </div>
              <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-graphite">
                {(
                  editorial?.itemsPendingFieldVerification ?? [
                    "Exact station exit footprints, footpath continuity, and kerb accessibility",
                    "Peak-hour pedestrian crossing counts and road safety observations",
                    "Right-of-way constraints, utility corridors, and property frontage alignment",
                  ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 bg-energy-orange shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Existing Pedestrian Access & Preliminary Access Observations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-border-grey">
            <div className="lg:col-span-5 border border-border-grey bg-light-grey/50 p-7 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[22px] font-bold text-navy flex items-center gap-2">
                  <Footprints
                    className="h-5 w-5 text-infra-blue shrink-0"
                    aria-hidden="true"
                  />
                  Existing Pedestrian Access
                </h2>
                <EvidenceTag
                  label={
                    editorial?.existingAccessEvidence ??
                    "Verified public transport data"
                  }
                />
              </div>

              <p className="text-[15px] leading-[1.7] text-graphite">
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
                    No unverified links marked as verified:
                  </strong>{" "}
                  {st.existingConnectionsNote}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-navy">
                  Preliminary Access Observations
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel-grey">
                  Evidence-classified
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
                  Detailed pedestrian observations for this station are pending
                  field verification.
                </div>
              )}
            </div>
          </div>

          {/* Potential Connectivity Interventions */}
          <div className="space-y-8 pt-12 border-t border-border-grey">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-energy-orange">
                  Illustrative Possibilities &middot; Not Approved Designs
                </p>
                <h2 className="mt-2 font-heading text-[28px] sm:text-[36px] font-bold leading-[1.1] text-navy">
                  Potential Connectivity Interventions
                </h2>
              </div>
              <EvidenceTag label="Preliminary concept" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(editorial?.possibleInterventions ?? []).map((item, idx) => (
                <div
                  key={idx}
                  className="border border-border-grey border-t-2 border-t-navy bg-light-grey/40 p-7 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-energy-orange">
                      INTERVENTION 0{idx + 1}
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

          {/* Community & Stakeholder Participation Section (Preserved) */}
          <ProjectEngagementSection
            projectId={st.slug}
            projectTitle={st.stationName}
            stationId={st.slug}
            stationName={st.stationName}
            opportunityId={relatedOpportunities[0]?.slug ?? ""}
            projectStatus={connectivityAssessmentStatus}
            participationOpen
            mapCenter={st.location}
            sourcePage={`/stations/${st.slug}`}
          />

          {/* Evidence & Information Sources + Disclaimer */}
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, AlertTriangle } from "lucide-react";
import { getPublishedCorridorBySlug } from "@/lib/public-api/corridors";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import {
  AttributionAndDisclaimerBox,
  CatalogEmptyState,
  PublishedMediaGallery,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const res = await getPublishedCorridorBySlug(slug);
  if (res.status !== "ok") {
    return { title: "Connectivity Corridor", robots: { index: false, follow: false } };
  }
  const c = res.data;
  return {
    title: `${c.title} — ${c.stationName} Corridor`,
    description: c.connectivityProblem.slice(0, 160),
    alternates: { canonical: `/corridors/${c.slug}` },
    openGraph: {
      title: `${c.title} — VYOMWAY`,
      description: c.connectivityProblem.slice(0, 200),
    },
  };
}

export default async function CorridorDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const res = await getPublishedCorridorBySlug(slug);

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
            title="Corridor Profile Temporarily Unavailable"
            description="Unable to load this published corridor right now. Please retry shortly."
          />
        </div>
      </section>
    );
  }

  const c = res.data;

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-5">
          <Link
            href="/atlas"
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#79C4EC] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Metro Atlas
          </Link>

          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <StationStatusBadge status={c.stationStatus} />
                <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/75">
                  {c.regionName}
                </span>
              </div>
              <h1 className="mt-3 font-heading text-[32px] sm:text-[44px] font-bold leading-[1.1] text-white">
                {c.title}
              </h1>
              <p className="mt-2 text-[16.5px] text-[#A7CBE4]">
                Associated Station:{" "}
                <Link
                  href={`/stations/${c.stationSlug}`}
                  className="underline text-white hover:text-[#79C4EC]"
                >
                  {c.stationName}
                </Link>{" "}
                &middot; {c.metroLine}
              </p>
            </div>

            <Link
              href={`/participate?corridor=${encodeURIComponent(c.slug)}&station=${encodeURIComponent(c.stationSlug)}&title=${encodeURIComponent(c.title)}`}
              className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
            >
              Participate on This Corridor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-12">
          {/* Corridor Map & Approved Routes */}
          <div className="space-y-3">
            <h2 className="font-heading text-[22px] font-bold text-navy flex items-center gap-2">
              <Compass className="h-5 w-5 text-infra-blue" aria-hidden="true" />
              Corridor Geography &amp; Approved Route Information
            </h2>
            <MetroAtlasMap
              stations={[]}
              corridors={[c]}
              opportunities={[]}
              initialCenter={c.center}
              initialZoom={14.5}
              compact
            />
            {c.routes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {c.routes.map((r, idx) => (
                  <div
                    key={idx}
                    className="border border-border-grey bg-light-grey/60 p-4 text-[14px]"
                  >
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue">
                      {r.kind.replace(/_/g, " ")} &middot; {r.lengthBasis}
                    </div>
                    <div className="font-heading font-semibold text-navy mt-0.5">
                      {r.label}
                      {r.lengthMeters ? ` (~${Math.round(r.lengthMeters)} m)` : ""}
                    </div>
                    {r.disclaimer && (
                      <p className="text-[12.5px] text-graphite mt-1">
                        {r.disclaimer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-border-grey p-6 sm:p-8 space-y-3">
              <h2 className="font-heading text-[20px] font-bold text-navy">
                Geographic Context
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-graphite">
                {c.geographicContext}
              </p>
            </div>

            <div className="border border-border-grey p-6 sm:p-8 space-y-3">
              <h2 className="font-heading text-[20px] font-bold text-navy">
                Verified Current Access Conditions
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-graphite">
                {c.verifiedCurrentAccessConditions}
              </p>
            </div>
          </div>

          <div className="border border-border-grey border-l-4 border-l-navy bg-light-grey/50 p-6 sm:p-8 space-y-3">
            <h2 className="font-heading text-[20px] font-bold text-navy">
              Connectivity Problem
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-graphite">
              {c.connectivityProblem}
            </p>
            {c.physicalBarriers.length > 0 && (
              <div className="pt-3 flex flex-wrap gap-2">
                {c.physicalBarriers.map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 border border-border-grey bg-white px-3 py-1 text-[13px] text-navy"
                  >
                    <AlertTriangle
                      className="h-3.5 w-3.5 text-energy-orange"
                      aria-hidden="true"
                    />
                    {b.name} ({b.category})
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-border-grey p-6 space-y-3">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                Relevant Transport Connections
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {c.relevantTransportConnections.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border border-border-grey p-6 space-y-3">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                Candidate Beneficiaries
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {c.candidateBeneficiaryCategories.map((cat, i) => (
                  <li key={i}>{cat}</li>
                ))}
              </ul>
              {c.approvedNamedBeneficiaries.length > 0 && (
                <div className="pt-2 border-t border-border-grey">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue">
                    Approved Named Beneficiary Properties
                  </p>
                  <p className="mt-1 text-[14px] text-navy">
                    {c.approvedNamedBeneficiaries.join(", ")}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-border-grey p-6 space-y-3">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                Preliminary Implementation Considerations
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {c.preliminaryImplementationConsiderations.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border border-border-grey p-6 space-y-3">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                Known Limitations &amp; Unknowns
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {c.limitationsAndUnknowns.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <PublishedMediaGallery assets={c.assets} />

          {c.relatedOpportunitySlugs.length > 0 && (
            <div className="border border-border-grey p-6 space-y-3">
              <h2 className="font-heading text-[18px] font-bold text-navy">
                Related Published Opportunities
              </h2>
              <div className="flex flex-wrap gap-3">
                {c.relatedOpportunitySlugs.map((oSlug) => (
                  <Link
                    key={oSlug}
                    href={`/opportunities/${oSlug}`}
                    className="inline-flex items-center gap-1.5 border border-navy px-4 py-2 text-[14px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
                  >
                    {oSlug.replace(/-/g, " ")}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <AttributionAndDisclaimerBox
            sources={c.sourceAttribution}
            lastReviewedAt={c.lastReviewedAt}
            version={c.version}
            disclaimer={c.disclaimer}
          />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { getPublishedOpportunities } from "@/lib/public-api/opportunities";
import {
  CatalogEmptyState,
  ProjectStatusBadge,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";

export const metadata: Metadata = {
  title: "Published Connectivity Opportunities — MMR Metro Access",
  description:
    "Browse verified, published Metro connectivity opportunities across MMR—understanding existing access gaps, preliminary concepts, beneficiaries, and how to participate.",
  alternates: { canonical: "/opportunities" },
};

export default async function OpportunitiesListPage() {
  const res = await getPublishedOpportunities();
  const opportunities = res.status === "ok" ? res.data : [];

  return (
    <>
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
              Published Opportunities &middot; Verified Snapshots Only
            </p>
            <h1 className="mt-3 font-heading text-[34px] sm:text-[46px] font-bold leading-[1.1] text-white">
              Metro Connectivity Opportunities
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-white/85">
              Each opportunity documents a verified pedestrian or transit access
              gap alongside a preliminary infrastructure concept open for
              community, housing society, developer, and authority dialogue.
            </p>
          </div>
          <Link
            href="/atlas"
            className="inline-flex items-center gap-2 border border-white/60 px-5 py-3 text-[14px] font-semibold text-white hover:bg-white hover:text-navy transition-colors shrink-0"
          >
            View on 2D Atlas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-light-grey py-14 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          {res.status !== "ok" ? (
            <CatalogEmptyState
              statusKind={
                res.status === "unconfigured" ? "unconfigured" : "unavailable"
              }
              title="Published Opportunities Feed Pending Connection"
              description="Approved connectivity opportunities are served live from VYOMWAY's published review catalog. No placeholder or unverified opportunities are displayed."
            />
          ) : opportunities.length === 0 ? (
            <CatalogEmptyState
              statusKind="empty"
              title="No Opportunities Published Yet"
              description="VYOMWAY publishes opportunities only after site-context review and editorial approval. Tell us about a Metro access gap near your residence or development."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {opportunities.map((opp) => (
                <article
                  key={opp.slug}
                  className="bg-white border border-border-grey p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <ProjectStatusBadge status={opp.projectStatus} />
                      <StationStatusBadge status={opp.stationStatus} />
                    </div>

                    <h2 className="font-heading text-[22px] font-bold text-navy leading-snug">
                      <Link
                        href={`/opportunities/${opp.slug}`}
                        className="hover:text-infra-blue transition-colors"
                      >
                        {opp.title}
                      </Link>
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-graphite">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-infra-blue" aria-hidden="true" />
                        {opp.locationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Compass className="h-3.5 w-3.5 text-energy-orange" aria-hidden="true" />
                        {opp.metroStationName}
                      </span>
                    </div>

                    <p className="text-[15px] leading-relaxed text-graphite line-clamp-3">
                      {opp.connectivityProblem}
                    </p>

                    <div className="bg-light-grey border border-border-grey px-4 py-3 text-[13.5px]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-infra-blue block">
                        Preliminary Concept
                      </span>
                      <span className="font-semibold text-navy">
                        {opp.proposedPreliminarySolution.solutionType}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border-grey flex items-center justify-between gap-3">
                    <span className="font-mono text-[11.5px] text-graphite">
                      Reviewed {opp.lastReviewedAt.slice(0, 10)}
                    </span>
                    <Link
                      href={`/opportunities/${opp.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy hover:text-infra-blue"
                    >
                      Inspect Opportunity
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

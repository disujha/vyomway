import type { Metadata } from "next";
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
  title: "Mumbai Metro Connectivity Atlas & Station Studies",
  description:
    "Interactive public map of selected Mumbai Metro corridors, focus station studies, verified connections, and published pedestrian connectivity opportunities.",
  alternates: { canonical: "/atlas" },
};

export default async function AtlasPage() {
  const [atlas, precedentsRes] = await Promise.all([
    getUnifiedPublicAtlasData(),
    getPublishedPrecedents(),
  ]);
  const precedents = precedentsRes.status === "ok" ? precedentsRes.data : [];

  return (
    <>
      <section className="bg-navy text-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              Mumbai Metropolitan Region &middot; Public Connectivity Atlas
            </p>
            <h1 className="mt-4 font-heading text-[38px] sm:text-[54px] lg:text-[68px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
              See the city between the stations.
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.6] text-white/82 max-w-2xl">
              Explore selected Mumbai Metro stations, corridor context, verified
              connections, and published connectivity opportunities in one
              place.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/developers"
              className="inline-flex items-center gap-2 border border-white/45 px-5 py-3.5 text-[14px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
            >
              For Developers
            </Link>
            <Link
              href="/participate"
              className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
            >
              Report a Connectivity Issue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-light-grey py-10 sm:py-14 border-b border-border-grey">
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
                Data Transparency
              </p>
              <p className="text-[14.5px] leading-relaxed text-graphite">
                {atlas.sourceStatus === "uci_live"
                  ? "Showing live verified public records published by VYOMWAY alongside founder-approved Mumbai focus stations. Internal scoring and private ownership details are never published."
                  : "Showing founder-approved Mumbai Metro focus stations currently under connectivity assessment. Additional verified opportunities appear automatically as they are cleared for public release."}
              </p>
            </div>
            <a
              href="#station-studies"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Jump to station studies ({atlas.showcaseStations.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Station Connectivity Studies Directly Embedded on /atlas */}
      <section
        id="station-studies"
        className="bg-white py-16 sm:py-22 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                Mumbai Metro Focus Corridors &middot; Station Studies
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                Where Mumbai needs better connections.
              </h2>
              <p className="mt-4 text-[16.5px] sm:text-[17.5px] leading-[1.6] text-graphite max-w-2xl">
                Each station profile summarises verified transit context,
                observed walking conditions, and conceptual improvements while
                clearly flagging what still needs site verification.
              </p>
            </div>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-steel-grey shrink-0">
              {atlas.showcaseStations.length} Published Station Studies
            </span>
          </div>

          <StationStudiesGrid
            stations={atlas.showcaseStations}
            headingTag="h3"
          />
        </div>
      </section>

      {/* Published Opportunities (Rendered automatically when live verified records exist) */}
      {atlas.opportunities.length > 0 && (
        <section
          id="opportunities"
          className="bg-light-grey py-16 sm:py-22 scroll-mt-20 border-b border-border-grey"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                Published Connectivity Opportunities
              </p>
              <h2 className="mt-3 font-heading text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-navy">
                Verified station access gaps open for dialogue.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {atlas.opportunities.map((opp) => (
                <article
                  key={opp.slug}
                  className="bg-white border border-border-grey p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <ProjectStatusBadge status={opp.projectStatus} />
                      <StationStatusBadge status={opp.stationStatus} />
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
          </div>
        </section>
      )}

      {/* Documented Third-Party Precedents (Rendered automatically when verified records exist) */}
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
                Documented urban connectivity precedents.
              </h2>
              <p className="flex items-start gap-2 text-[14px] text-graphite">
                <Info className="h-4 w-4 text-infra-blue shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Independent third-party projects documented from public
                  sources for reference context — not VYOMWAY projects.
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
                        <TrainFront className="h-3.5 w-3.5 text-infra-blue" aria-hidden="true" />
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

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { AtlasIssueReportTrigger } from "@/components/engagement/AtlasIssueReportTrigger";

export const metadata: Metadata = {
  title: "Mumbai Metro Connectivity Atlas",
  description:
    "Interactive public map of selected Mumbai Metro corridors, focus stations, existing connections, and published pedestrian connectivity opportunities.",
  alternates: { canonical: "/atlas" },
};

export default async function AtlasPage() {
  const atlas = await getUnifiedPublicAtlasData();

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
              connections, and published connectivity opportunities.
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

      <section className="bg-light-grey py-10 sm:py-14">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <MetroAtlasMap
            stations={atlas.stations}
            corridors={atlas.corridors}
            opportunities={atlas.opportunities}
          />

          <AtlasIssueReportTrigger />

          <div className="bg-white border border-border-grey p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                Data Transparency
              </p>
              <p className="text-[14.5px] leading-relaxed text-graphite">
                {atlas.sourceStatus === "uci_live"
                  ? "Showing live verified public records published by VYOMWAY alongside founder-approved Mumbai focus stations. Internal scoring and private ownership details are never published."
                  : "Showing founder-approved Mumbai Metro focus stations currently under connectivity assessment. Additional verified opportunities appear automatically as they are cleared for public release."}
              </p>
            </div>
            <Link
              href="/stations"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Browse station studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

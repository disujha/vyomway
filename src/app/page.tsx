import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialHero } from "@/components/home/EditorialHero";
import {
  FinalClosingSection,
  FundingAndSustainabilitySection,
  GovernanceRoleBoundariesSection,
  HowVyomWayWorksSection,
  MetroLinkReferenceSection,
  SharedInfrastructureSection,
  StakeholderGainsSection,
  UrbanAccessGapSection,
} from "@/components/home/AudienceSections";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";

export default async function HomePage() {
  const atlasData = await getUnifiedPublicAtlasData();
  const featuredStations = atlasData.showcaseStations.slice(0, 3);

  return (
    <>
      {/* SECTION 1 — HERO */}
      <EditorialHero />

      {/* SECTION 2 — THE URBAN ACCESS GAP */}
      <UrbanAccessGapSection />

      {/* SECTION 3 — THE SHARED INFRASTRUCTURE MODEL */}
      <SharedInfrastructureSection />

      {/* SECTION 4 — WHAT EACH STAKEHOLDER GAINS */}
      <StakeholderGainsSection />

      {/* SECTION 5 — HOW VYOMWAY WORKS */}
      <HowVyomWayWorksSection />

      {/* SECTION 6 — FUNDING AND SUSTAINABILITY */}
      <FundingAndSustainabilitySection />

      {/* SECTION 7 — CONNECTIVITY ATLAS */}
      <section className="bg-light-grey py-20 lg:py-26 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Section 07 &middot; Connectivity Atlas
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  Screening Metro-Area Access Gaps Across the Network.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-graphite">
                  The Metro Connectivity Atlas is VyomWay&apos;s
                  opportunity-screening and preliminary assessment tool—tracking
                  verified station status separately from VyomWay&apos;s
                  connectivity assessment stage.
                </p>
              </div>

              <div className="bg-white border border-border-grey p-5 space-y-3 text-[13.5px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy font-semibold">
                  Two Distinct Status Classifications
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="border-l-2 border-l-urban-green pl-3">
                    <span className="font-semibold text-navy block">
                      Station Status
                    </span>
                    <span className="text-graphite">
                      Operational, Under construction, or Planned / approved.
                    </span>
                  </div>
                  <div className="border-l-2 border-l-energy-orange pl-3">
                    <span className="font-semibold text-navy block">
                      Assessment Status
                    </span>
                    <span className="text-graphite">
                      Desktop screening, Field observation, Preliminary
                      assessment, Authority reviewed, or Approved / delivered.
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/atlas"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors"
                >
                  Explore Metro Connectivity Opportunities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="font-mono text-[11px] leading-relaxed text-steel-grey">
                  Opportunity-screening and preliminary assessment tool only.
                  Preliminary entries do not imply technical feasibility or
                  government authority approval.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <MetroAtlasMap
                stations={atlasData.stations}
                corridors={atlasData.corridors}
                opportunities={atlasData.opportunities}
                compact
              />
            </div>
          </div>

          {/* Selected Station Profiles Preview */}
          <div className="pt-8 border-t border-border-grey space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-infra-blue font-semibold">
                  Selected Station Profiles
                </p>
                <h3 className="mt-1 font-heading text-[24px] font-bold text-navy">
                  Sample station catchments currently tracked in the Atlas.
                </h3>
              </div>
              <Link
                href="/atlas#station-studies"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-energy-orange transition-colors"
              >
                View all {atlasData.showcaseStations.length} station profiles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredStations.map((st) => (
                <article
                  key={st.slug}
                  className="bg-white border border-border-grey p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center border border-[#B6E2CA] bg-[#E6F4EC] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#115E38]">
                        Station: {st.stationStatus}
                      </span>
                      <span className="inline-flex items-center border border-[#F7CCA0] bg-[#FFF3E6] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#9A4200]">
                        Stage: {st.connectivityAssessmentStatus}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-infra-blue">
                        {st.locality}
                      </p>
                      <h4 className="mt-1 font-heading text-[21px] font-bold text-navy leading-snug">
                        {st.stationName}
                      </h4>
                      <p className="text-[13px] text-steel-grey mt-0.5">
                        {st.metroLine}
                      </p>
                    </div>

                    <p className="text-[14px] leading-[1.6] text-graphite">
                      {st.observation}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border-grey flex items-center justify-between gap-3">
                    <span className="font-mono text-[10.5px] text-steel-grey">
                      Reviewed {st.lastReviewedAt}
                    </span>
                    <Link
                      href={`/stations/${st.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy hover:text-energy-orange transition-colors"
                    >
                      Inspect profile
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — METROLINK ENGINEERING REFERENCE */}
      <MetroLinkReferenceSection />

      {/* SECTION 9 — GOVERNANCE AND ROLE BOUNDARIES */}
      <GovernanceRoleBoundariesSection />

      {/* SECTION 10 — FINAL CALL TO ACTION */}
      <FinalClosingSection />
    </>
  );
}

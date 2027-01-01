import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialHero } from "@/components/home/EditorialHero";
import {
  CommercialAndOperationsSection,
  ConnectivityProblemSection,
  FinalClosingSection,
  SharedInfrastructureSection,
  SolutionsEditorialSection,
  VyomwayProcessSection,
  WhoWeWorkWithSection,
} from "@/components/home/AudienceSections";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";

const ATLAS_CAPABILITIES = [
  "Identify pedestrian accessibility gaps.",
  "Explore surrounding developments.",
  "Evaluate potential shared connectivity opportunities.",
];

export default async function HomePage() {
  const atlasData = await getUnifiedPublicAtlasData();

  return (
    <>
      {/* SECTION 1 — HERO */}
      <EditorialHero />

      {/* SECTION 2 — THE MISSING LINK IN URBAN MOBILITY */}
      <ConnectivityProblemSection />

      {/* SECTION 3 — BETTER METRO ACCESS. BUILT TOGETHER. */}
      <SharedInfrastructureSection />

      {/* SECTION 4 — FROM CONNECTIVITY OPPORTUNITY TO MANAGED INFRASTRUCTURE */}
      <VyomwayProcessSection />

      {/* SECTION 5 — DIFFERENT PLACES. DIFFERENT CONNECTIONS. (+ COMPACT ENGINEERING SPOTLIGHT) */}
      <SolutionsEditorialSection />

      {/* SECTION 6 — COMMERCIAL OPPORTUNITIES AND LONG-TERM OPERATIONS */}
      <CommercialAndOperationsSection />

      {/* SECTION 7 — WHO WE WORK WITH */}
      <WhoWeWorkWithSection />

      {/* SECTION 8 — CONNECTIVITY ATLAS (COMPACT SPLIT PREVIEW) */}
      <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Connectivity Atlas
                </p>
                <h2 className="mt-3 font-heading text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                  Identifying Shared Access Opportunities Across the Network.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-graphite">
                  VYOMWAY proactively maps metro corridors and surrounding urban
                  catchments to uncover practical pedestrian connectivity
                  opportunities before enquiries arise.
                </p>
              </div>

              <ol className="space-y-3 border-y border-border-grey py-5">
                {ATLAS_CAPABILITIES.map((cap, idx) => (
                  <li
                    key={cap}
                    className="flex items-baseline gap-3.5 text-[15.5px] font-medium text-navy"
                  >
                    <span className="font-mono text-[11.5px] font-bold text-energy-orange shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ol>

              <div className="space-y-3">
                <Link
                  href="/atlas"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue transition-colors"
                >
                  Explore the Connectivity Atlas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="font-mono text-[11px] leading-relaxed text-steel-grey">
                  Atlas entries identify candidate opportunities for study and
                  do not imply technical feasibility, commercial viability, or
                  statutory approval.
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
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <FinalClosingSection />
    </>
  );
}

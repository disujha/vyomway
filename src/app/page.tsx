import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialHero } from "@/components/home/EditorialHero";
import { HorizontalMetroShowcase } from "@/components/home/HorizontalMetroShowcase";
import { MetroLinkShowcase } from "@/components/home/MetroLinkShowcase";
import {
  AuthoritiesEditorialSection,
  DevelopersEditorialSection,
  EngineeringDifferenceSection,
  FinalClosingSection,
  FourCapabilitiesSection,
  HomepageParticipationSection,
  HumanStorySection,
  ResidentsEditorialSection,
  SolutionsEditorialSection,
  UrbanImpactSection,
} from "@/components/home/AudienceSections";
import { MetroAtlasMap } from "@/components/atlas/MetroAtlasMap";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";

async function getLiveHomepageEngagementTotals() {
  const db = getFirebaseAdminDb();
  if (!db) return null;
  try {
    const snap = await db
      .collection("publicEngagementSummaries")
      .limit(50)
      .get();
    if (snap.empty) return null;
    let totalSupport = 0;
    let totalApprovedSuggestions = 0;
    let activeProjects = 0;
    for (const doc of snap.docs) {
      const d = doc.data() as Record<string, unknown>;
      const s = Math.max(0, Number(d.supportCount ?? 0) || 0);
      const a = Math.max(0, Number(d.approvedPublicCommentCount ?? 0) || 0);
      if (s > 0 || a > 0) activeProjects += 1;
      totalSupport += s;
      totalApprovedSuggestions += a;
    }
    return { totalSupport, totalApprovedSuggestions, activeProjects };
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [atlasData, liveEngagement] = await Promise.all([
    getUnifiedPublicAtlasData(),
    getLiveHomepageEngagementTotals(),
  ]);

  return (
    <>
      {/* SECTION 01 — EDITORIAL HERO & COMPLETE PROPOSITION */}
      <EditorialHero />

      {/* SECTION 02 — THE HUMAN STORY */}
      <HumanStorySection />

      {/* SECTION 03 — BROADER URBAN IMPACT (FEEDER-VEHICLE MECHANISM) */}
      <UrbanImpactSection />

      {/* SECTION 04 — THE SIGNATURE HORIZONTAL METRO SHOWCASE */}
      <HorizontalMetroShowcase stations={atlasData.showcaseStations} />

      {/* SECTION 05 — THE METRO CONNECTIVITY ATLAS */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[780px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                04 &middot; Metro Connectivity Atlas
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[64px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                See the city between the stations.
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.6] text-graphite max-w-[620px]">
                Inspect tracked Mumbai Metro corridors, focus stations, verified
                connections, and published connectivity opportunities across the
                city.
              </p>
            </div>
            <Link
              href="/atlas"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Open full Connectivity Atlas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <MetroAtlasMap
            stations={atlasData.stations}
            corridors={atlasData.corridors}
            opportunities={atlasData.opportunities}
          />
        </div>
      </section>

      {/* SECTION 06 — FOUR CAPABILITIES (CONSULT · DESIGN · DELIVER · ENABLE) */}
      <FourCapabilitiesSection />

      {/* SECTION 07 — SOLUTIONS TYPOLOGY GALLERY */}
      <SolutionsEditorialSection />

      {/* SECTION 07b — FLAGSHIP PRODUCT: VYOMWAY METROLINK */}
      <MetroLinkShowcase />

      {/* SECTION 08 — THE ENGINEERING DIFFERENCE */}
      <EngineeringDifferenceSection />

      {/* SECTION 09 — FOR DEVELOPERS (PRIMARY COMMERCIAL PROPOSITION) */}
      <DevelopersEditorialSection />

      {/* SECTION 09b — HOMEPAGE PARTICIPATION STRIP */}
      <HomepageParticipationSection liveEngagement={liveEngagement} />

      {/* SECTION 10 — FOR RESIDENTS AND COMMUTERS */}
      <ResidentsEditorialSection />

      {/* SECTION 11 — FOR PUBLIC AUTHORITIES */}
      <AuthoritiesEditorialSection />

      {/* SECTION 12 — FINAL CLOSING */}
      <FinalClosingSection />
    </>
  );
}

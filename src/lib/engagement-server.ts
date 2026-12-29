import { getPublishedOpportunityBySlug } from "@/lib/public-api/opportunities";
import { getPublishedStationBySlug } from "@/lib/public-api/stations";
import {
  isKnownEditorialProjectId,
  projectSlugSchema,
} from "@/lib/engagement-schema";

/**
 * Verifies that a public `projectId` belongs to either:
 * 1. A founder-approved editorial Mumbai Metro station (`published === true`), OR
 * 2. A live published station or opportunity returned by VYOMWAY UCI Public API.
 *
 * Prevents arbitrary fake/unpublished project IDs from polluting engagement collections.
 */
export async function resolveEligiblePublicProject(projectId: string): Promise<{
  eligible: boolean;
  kind?: "station" | "opportunity";
  stationId?: string;
  opportunityId?: string;
}> {
  const parsed = projectSlugSchema.safeParse(projectId);
  if (!parsed.success) return { eligible: false };

  const slug = parsed.data;
  if (isKnownEditorialProjectId(slug)) {
    return { eligible: true, kind: "station", stationId: slug };
  }

  const [stRes, oppRes] = await Promise.all([
    getPublishedStationBySlug(slug),
    getPublishedOpportunityBySlug(slug),
  ]);

  if (oppRes.status === "ok") {
    return {
      eligible: true,
      kind: "opportunity",
      opportunityId: oppRes.data.slug,
      stationId: oppRes.data.stationSlug ?? slug,
    };
  }

  if (stRes.status === "ok") {
    return {
      eligible: true,
      kind: "station",
      stationId: stRes.data.slug,
    };
  }

  return { eligible: false };
}

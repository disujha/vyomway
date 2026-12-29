import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import {
  publicOpportunitiesEnvelopeSchema,
  publicOpportunityDetailEnvelopeSchema,
  type PublicOpportunity,
} from "./schemas";

export async function getPublishedOpportunities(filters?: {
  regionId?: string;
  featured?: boolean;
}): Promise<PublicApiResult<PublicOpportunity[]>> {
  const params = new URLSearchParams();
  if (filters?.regionId) params.set("regionId", filters.regionId);
  if (filters?.featured) params.set("featured", "true");
  const qs = params.toString();

  const res = await fetchFromUciPublicApi(
    `/api/public/v1/opportunities${qs ? `?${qs}` : ""}`,
    publicOpportunitiesEnvelopeSchema,
    { tags: [PUBLIC_CACHE_TAGS.opportunities], revalidateSeconds: 300 }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.opportunities };
}

export async function getPublishedOpportunityBySlug(
  slug: string
): Promise<PublicApiResult<PublicOpportunity>> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { status: "not_found" };
  }
  const res = await fetchFromUciPublicApi(
    `/api/public/v1/opportunities/${encodeURIComponent(slug)}`,
    publicOpportunityDetailEnvelopeSchema,
    {
      tags: [
        PUBLIC_CACHE_TAGS.opportunities,
        PUBLIC_CACHE_TAGS.opportunity(slug),
      ],
      revalidateSeconds: 300,
    }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.opportunity };
}

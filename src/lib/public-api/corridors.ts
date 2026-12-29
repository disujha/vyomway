import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import {
  publicCorridorDetailEnvelopeSchema,
  publicCorridorsEnvelopeSchema,
  type PublicCorridor,
} from "./schemas";

export async function getPublishedCorridors(filters?: {
  regionId?: string;
  stationSlug?: string;
}): Promise<PublicApiResult<PublicCorridor[]>> {
  const params = new URLSearchParams();
  if (filters?.regionId) params.set("regionId", filters.regionId);
  if (filters?.stationSlug) params.set("stationSlug", filters.stationSlug);
  const qs = params.toString();

  const res = await fetchFromUciPublicApi(
    `/api/public/v1/corridors${qs ? `?${qs}` : ""}`,
    publicCorridorsEnvelopeSchema,
    { tags: [PUBLIC_CACHE_TAGS.corridors], revalidateSeconds: 300 }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.corridors };
}

export async function getPublishedCorridorBySlug(
  slug: string
): Promise<PublicApiResult<PublicCorridor>> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { status: "not_found" };
  }
  const res = await fetchFromUciPublicApi(
    `/api/public/v1/corridors/${encodeURIComponent(slug)}`,
    publicCorridorDetailEnvelopeSchema,
    {
      tags: [PUBLIC_CACHE_TAGS.corridors, PUBLIC_CACHE_TAGS.corridor(slug)],
      revalidateSeconds: 300,
    }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.corridor };
}

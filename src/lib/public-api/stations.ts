import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import {
  publicStationDetailEnvelopeSchema,
  publicStationsEnvelopeSchema,
  type PublicStation,
} from "./schemas";

export async function getPublishedStations(filters?: {
  regionId?: string;
  status?: string;
}): Promise<PublicApiResult<PublicStation[]>> {
  const params = new URLSearchParams();
  if (filters?.regionId) params.set("regionId", filters.regionId);
  if (filters?.status) params.set("status", filters.status);
  const qs = params.toString();

  const res = await fetchFromUciPublicApi(
    `/api/public/v1/stations${qs ? `?${qs}` : ""}`,
    publicStationsEnvelopeSchema,
    { tags: [PUBLIC_CACHE_TAGS.stations], revalidateSeconds: 300 }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.stations };
}

export async function getPublishedStationBySlug(
  slug: string
): Promise<PublicApiResult<PublicStation>> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { status: "not_found" };
  }
  const res = await fetchFromUciPublicApi(
    `/api/public/v1/stations/${encodeURIComponent(slug)}`,
    publicStationDetailEnvelopeSchema,
    {
      tags: [PUBLIC_CACHE_TAGS.stations, PUBLIC_CACHE_TAGS.station(slug)],
      revalidateSeconds: 300,
    }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.station };
}

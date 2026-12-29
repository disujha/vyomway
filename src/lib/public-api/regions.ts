import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import { publicRegionsEnvelopeSchema, type PublicRegion } from "./schemas";

export async function getPublishedRegions(): Promise<
  PublicApiResult<PublicRegion[]>
> {
  const res = await fetchFromUciPublicApi(
    "/api/public/v1/regions",
    publicRegionsEnvelopeSchema,
    { tags: [PUBLIC_CACHE_TAGS.regions], revalidateSeconds: 600 }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.regions };
}

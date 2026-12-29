import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import { publicAtlasEnvelopeSchema, type PublicAtlasBundle } from "./schemas";

export async function getPublishedAtlasData(): Promise<
  PublicApiResult<PublicAtlasBundle>
> {
  return fetchFromUciPublicApi(
    "/api/public/v1/atlas",
    publicAtlasEnvelopeSchema,
    {
      tags: [
        PUBLIC_CACHE_TAGS.atlas,
        PUBLIC_CACHE_TAGS.regions,
        PUBLIC_CACHE_TAGS.stations,
        PUBLIC_CACHE_TAGS.corridors,
        PUBLIC_CACHE_TAGS.opportunities,
        PUBLIC_CACHE_TAGS.precedents,
      ],
      revalidateSeconds: 300,
    }
  );
}

import {
  fetchFromUciPublicApi,
  PUBLIC_CACHE_TAGS,
  type PublicApiResult,
} from "./client";
import {
  publicPrecedentsEnvelopeSchema,
  type PublicPrecedent,
} from "./schemas";

export async function getPublishedPrecedents(): Promise<
  PublicApiResult<PublicPrecedent[]>
> {
  const res = await fetchFromUciPublicApi(
    "/api/public/v1/precedents",
    publicPrecedentsEnvelopeSchema,
    { tags: [PUBLIC_CACHE_TAGS.precedents], revalidateSeconds: 600 }
  );
  if (res.status !== "ok") return res;
  return { status: "ok", data: res.data.precedents };
}

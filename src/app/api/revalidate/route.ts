import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PUBLIC_CACHE_TAGS } from "@/lib/public-api/client";
import {
  revalidationEventSchema,
  type RevalidationEvent,
} from "@/lib/public-api/schemas";

const MAX_REPLAY_SKEW_SECONDS = 300; // 5 minutes
const MAX_BODY_BYTES = 16_384;

export function verifyRevalidationSignature(
  rawBody: string,
  timestampHeader: string | null,
  signatureHeader: string | null,
  secret: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000)
): { valid: boolean; error?: string } {
  if (!timestampHeader || !signatureHeader) {
    return { valid: false, error: "Missing webhook authentication headers." };
  }

  const ts = Number(timestampHeader);
  if (!Number.isFinite(ts) || Math.abs(nowEpochSeconds - ts) > MAX_REPLAY_SKEW_SECONDS) {
    return { valid: false, error: "Webhook timestamp outside valid replay window." };
  }

  const providedHex = signatureHeader.startsWith("sha256=")
    ? signatureHeader.slice(7).trim()
    : "";
  if (!/^[a-f0-9]{64}$/i.test(providedHex)) {
    return { valid: false, error: "Malformed webhook signature." };
  }

  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(`${timestampHeader}.${rawBody}`)
    .digest("hex");

  const a = Buffer.from(providedHex, "hex");
  const b = Buffer.from(expectedHex, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, error: "Invalid webhook signature." };
  }

  return { valid: true };
}

/**
 * Computes exact allow-listed cache tags and paths to revalidate for an entity event.
 * Never accepts arbitrary caller-supplied paths.
 */
export function resolveRevalidationTargets(event: RevalidationEvent): {
  tags: string[];
  paths: string[];
} {
  const tags: string[] = [PUBLIC_CACHE_TAGS.atlas];
  const paths: string[] = ["/", "/atlas", "/sitemap.xml"];

  switch (event.entityType) {
    case "region":
      tags.push(PUBLIC_CACHE_TAGS.regions);
      paths.push("/stations", "/opportunities");
      break;
    case "station":
      tags.push(
        PUBLIC_CACHE_TAGS.stations,
        PUBLIC_CACHE_TAGS.station(event.slug)
      );
      paths.push("/stations", `/stations/${event.slug}`);
      break;
    case "corridor":
      tags.push(
        PUBLIC_CACHE_TAGS.corridors,
        PUBLIC_CACHE_TAGS.corridor(event.slug)
      );
      paths.push(`/corridors/${event.slug}`);
      break;
    case "opportunity":
      tags.push(
        PUBLIC_CACHE_TAGS.opportunities,
        PUBLIC_CACHE_TAGS.opportunity(event.slug)
      );
      paths.push("/opportunities", `/opportunities/${event.slug}`);
      break;
    case "precedent":
      tags.push(
        PUBLIC_CACHE_TAGS.precedents,
        PUBLIC_CACHE_TAGS.precedent(event.slug)
      );
      paths.push("/precedents");
      break;
  }

  return { tags, paths };
}

export async function POST(request: Request) {
  const secret = process.env.UCI_REVALIDATE_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "Revalidation endpoint is not configured." },
      { status: 503 }
    );
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload too large." },
      { status: 413 }
    );
  }

  const verification = verifyRevalidationSignature(
    rawBody,
    request.headers.get("x-vyomway-timestamp"),
    request.headers.get("x-vyomway-signature"),
    secret
  );

  if (!verification.valid) {
    return NextResponse.json(
      { ok: false, error: verification.error },
      { status: 401 }
    );
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON body." },
      { status: 400 }
    );
  }

  const parsed = revalidationEventSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid revalidation event payload.",
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const event = parsed.data;
  const targets = resolveRevalidationTargets(event);

  const isRemoval = event.eventType === "withdraw" || event.eventType === "archive";
  for (const tag of targets.tags) {
    revalidateTag(tag, isRemoval ? { expire: 0 } : "max");
  }
  for (const path of targets.paths) {
    revalidatePath(path);
  }

  // Log only non-sensitive publication event identifiers
  console.info(
    `[VYOMWAY Revalidate] eventId=${event.eventId} eventType=${event.eventType} entityType=${event.entityType} slug=${event.slug} version=${event.version}`
  );

  return NextResponse.json(
    {
      ok: true,
      eventId: event.eventId,
      eventType: event.eventType,
      entityType: event.entityType,
      slug: event.slug,
      version: event.version,
      revalidatedTags: targets.tags,
      revalidatedPaths: targets.paths,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

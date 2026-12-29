import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  getSuggestionCategoryLabel,
  suggestionSubmissionSchema,
} from "@/lib/engagement-schema";
import { resolveEligiblePublicProject } from "@/lib/engagement-server";
import {
  checkDistributedRateLimit,
  checkDuplicateSubmission,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

const MAX_BODY_BYTES = 32_768;

function makeSuggestionId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `SUG-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/**
 * POST /api/engagement/[projectId]/suggestions
 * Submits a community improvement suggestion into private UCI moderation.
 * NEVER auto-publishes; stores contact details strictly privately.
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const eligibility = await resolveEligiblePublicProject(projectId);
  if (!eligibility.eligible) {
    return NextResponse.json(
      { ok: false, code: "PROJECT_NOT_FOUND", error: "Project not found." },
      { status: 404 }
    );
  }

  const rawText = await request.text();
  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, code: "PAYLOAD_TOO_LARGE", error: "Payload exceeds size limit." },
      { status: 413 }
    );
  }

  let rawBody: Record<string, unknown>;
  try {
    rawBody = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, commentId: makeSuggestionId() },
      { status: 200 }
    );
  }

  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_suggestions",
    clientIp,
    10,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many suggestions submitted recently. Please try again shortly.",
      },
      { status: 429 }
    );
  }

  const parsed = suggestionSubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const turnstile = await verifyTurnstileToken(data.turnstileToken, clientIp);
  if (!turnstile.ok) {
    return NextResponse.json(
      { ok: false, code: "BOT_CHECK_FAILED", error: turnstile.error },
      { status: 400 }
    );
  }

  const isDup = await checkDuplicateSubmission(
    "engagement_suggestions",
    `${clientIp}|${projectId}|${data.category}|${data.message.slice(0, 120).toLowerCase()}`
  );
  if (isDup) {
    return NextResponse.json(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        error: "A matching suggestion was already received recently.",
      },
      { status: 409 }
    );
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_READY",
        error:
          "Suggestion storage is temporarily unavailable. Please try again shortly or email enquiry@vyomway.com.",
      },
      { status: 503 }
    );
  }

  const commentId = makeSuggestionId();
  const nowIso = new Date().toISOString();
  const displayName =
    data.publicDisplayConsent && data.contactName
      ? data.contactName.trim().split(/\s+/)[0]
      : null;

  await db
    .collection("publicProjectComments")
    .doc(commentId)
    .set({
      commentId,
      projectId,
      opportunityId: data.opportunityId || eligibility.opportunityId || null,
      stationId: data.stationId || eligibility.stationId || projectId,
      category: data.category,
      categoryLabel: getSuggestionCategoryLabel(data.category),
      message: data.message,
      alternativeRoute: data.alternativeRoute || "",
      suggestedLocation: data.suggestedLocation || "",
      locationCoordinates: data.locationCoordinates ?? null,
      photoId: data.photoId || null,
      photoApprovedForPublic: false,
      displayName,
      stakeholderCategory:
        data.publicDisplayConsent && data.stakeholderCategory
          ? data.stakeholderCategory
          : null,
      publicDisplayConsent: Boolean(data.publicDisplayConsent),
      contactConsent: Boolean(data.contactConsent),
      // Strictly private — NEVER returned in public GET endpoints
      privateContact: {
        name: data.contactName || "",
        email: data.contactEmail || "",
        phone: data.contactPhone || "",
      },
      moderationStatus: "pending",
      moderationReason: "",
      officialUpdate: null,
      abuseReportCount: 0,
      source: "vyomway.com",
      createdAt: nowIso,
      reviewedAt: null,
      reviewerId: null,
    });

  return NextResponse.json(
    {
      ok: true,
      commentId,
      moderationStatus: "pending",
      message: "Thank you. Your suggestion has been submitted for review by VYOMWAY.",
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}

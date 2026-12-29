import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  PARTICIPANT_COOKIE_NAME,
  buildParticipantSetCookieHeader,
  extractCookieValue,
  hashParticipantToken,
  mintSignedParticipantToken,
  supportActionSchema,
  verifySignedParticipantToken,
} from "@/lib/engagement-schema";
import { resolveEligiblePublicProject } from "@/lib/engagement-server";
import {
  checkDistributedRateLimit,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

const MAX_BODY_BYTES = 8_192;

/**
 * POST /api/engagement/[projectId]/support
 * Atomically registers visitor support with signed anonymous cookie identity,
 * server-side timestamps, rate limiting, and duplicate-inflation protection.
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
      { ok: false, code: "PAYLOAD_TOO_LARGE", error: "Request exceeds size limit." },
      { status: 413 }
    );
  }

  let rawBody: Record<string, unknown> = {};
  if (rawText.trim().length > 0) {
    try {
      rawBody = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { ok: false, code: "INVALID_JSON", error: "Invalid request format." },
        { status: 400 }
      );
    }
  }

  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, supported: true, alreadySupported: false, supportCount: 0 },
      { status: 200 }
    );
  }

  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_support",
    clientIp,
    25,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many support requests from this connection. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  const parsed = supportActionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", error: "Invalid support request." },
      { status: 400 }
    );
  }

  const turnstile = await verifyTurnstileToken(
    parsed.data.turnstileToken,
    clientIp
  );
  if (!turnstile.ok) {
    return NextResponse.json(
      { ok: false, code: "BOT_CHECK_FAILED", error: turnstile.error },
      { status: 400 }
    );
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_READY",
        error:
          "Support recording is not connected in this environment yet. Please configure Firebase Admin credentials.",
      },
      { status: 503 }
    );
  }

  const existingCookie = extractCookieValue(request, PARTICIPANT_COOKIE_NAME);
  let verifiedTokenId = verifySignedParticipantToken(existingCookie);
  let newlyMintedCookie: string | null = null;

  if (!verifiedTokenId) {
    newlyMintedCookie = mintSignedParticipantToken();
    verifiedTokenId = verifySignedParticipantToken(newlyMintedCookie)!;
  }

  const participantHash = hashParticipantToken(verifiedTokenId);
  const reactionDocId = `${projectId}__${participantHash}`;
  const reactionRef = db.collection("publicProjectReactions").doc(reactionDocId);
  const summaryRef = db.collection("publicEngagementSummaries").doc(projectId);
  const nowIso = new Date().toISOString();

  try {
    const outcome = await db.runTransaction(async (tx) => {
      const [reactionSnap, summarySnap] = await Promise.all([
        tx.get(reactionRef),
        tx.get(summaryRef),
      ]);

      const currentSummary = summarySnap.exists
        ? (summarySnap.data() as Record<string, unknown>)
        : {};
      const currentCount = Math.max(
        0,
        Number(currentSummary.supportCount ?? 0) || 0
      );

      const prevReaction = reactionSnap.exists
        ? (reactionSnap.data() as { status?: string; createdAt?: string })
        : null;

      if (prevReaction?.status === "active") {
        return { alreadySupported: true, supportCount: currentCount };
      }

      const nextCount = currentCount + 1;
      tx.set(reactionRef, {
        reactionId: reactionDocId,
        projectId,
        opportunityId:
          parsed.data.opportunityId || eligibility.opportunityId || null,
        stationId: parsed.data.stationId || eligibility.stationId || projectId,
        reactionType: "support",
        participantHash,
        verificationLevel: parsed.data.optionalEmail
          ? "email_provided"
          : "anonymous_cookie",
        status: "active",
        moderationFlag: "clean",
        createdAt: prevReaction?.createdAt ?? nowIso,
        updatedAt: nowIso,
        withdrawnAt: null,
      });

      tx.set(
        summaryRef,
        {
          projectId,
          stationId: parsed.data.stationId || eligibility.stationId || projectId,
          opportunityId:
            parsed.data.opportunityId || eligibility.opportunityId || null,
          supportCount: nextCount,
          approvedSuggestionCount: Math.max(
            0,
            Number(currentSummary.approvedSuggestionCount ?? 0) || 0
          ),
          issueReportCount: Math.max(
            0,
            Number(currentSummary.issueReportCount ?? 0) || 0
          ),
          approvedPublicCommentCount: Math.max(
            0,
            Number(currentSummary.approvedPublicCommentCount ?? 0) || 0
          ),
          lastActivityAt: nowIso,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      return { alreadySupported: false, supportCount: nextCount };
    });

    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (newlyMintedCookie) {
      headers["Set-Cookie"] = buildParticipantSetCookieHeader(newlyMintedCookie);
    }

    return NextResponse.json(
      {
        ok: true,
        projectId,
        supported: true,
        alreadySupported: outcome.alreadySupported,
        supportCount: outcome.supportCount,
        message:
          "Thank you for supporting better connectivity. Your response helps us understand local interest in this improvement.",
      },
      { status: outcome.alreadySupported ? 200 : 201, headers }
    );
  } catch {
    console.error(`[VYOMWAY Support] Transaction failed for ${projectId}`);
    return NextResponse.json(
      { ok: false, code: "STORAGE_FAILED", error: "Could not record support right now." },
      { status: 503 }
    );
  }
}

/**
 * DELETE /api/engagement/[projectId]/support
 * Allows the same anonymous participant cookie to withdraw their support atomically.
 */
export async function DELETE(
  request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const eligibility = await resolveEligiblePublicProject(projectId);
  if (!eligibility.eligible) {
    return NextResponse.json(
      { ok: false, error: "Project not found." },
      { status: 404 }
    );
  }

  const existingCookie = extractCookieValue(request, PARTICIPANT_COOKIE_NAME);
  const verifiedTokenId = verifySignedParticipantToken(existingCookie);
  if (!verifiedTokenId) {
    return NextResponse.json(
      { ok: false, error: "No active support record found for this browser." },
      { status: 404 }
    );
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return NextResponse.json(
      { ok: false, error: "Support store is unavailable." },
      { status: 503 }
    );
  }

  const participantHash = hashParticipantToken(verifiedTokenId);
  const reactionDocId = `${projectId}__${participantHash}`;
  const reactionRef = db.collection("publicProjectReactions").doc(reactionDocId);
  const summaryRef = db.collection("publicEngagementSummaries").doc(projectId);
  const nowIso = new Date().toISOString();

  try {
    const outcome = await db.runTransaction(async (tx) => {
      const [reactionSnap, summarySnap] = await Promise.all([
        tx.get(reactionRef),
        tx.get(summaryRef),
      ]);

      const currentSummary = summarySnap.exists
        ? (summarySnap.data() as Record<string, unknown>)
        : {};
      const currentCount = Math.max(
        0,
        Number(currentSummary.supportCount ?? 0) || 0
      );

      if (
        !reactionSnap.exists ||
        (reactionSnap.data() as { status?: string })?.status !== "active"
      ) {
        return { withdrawn: false, supportCount: currentCount };
      }

      const nextCount = Math.max(0, currentCount - 1);
      tx.set(
        reactionRef,
        {
          status: "withdrawn",
          withdrawnAt: nowIso,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      tx.set(
        summaryRef,
        {
          projectId,
          supportCount: nextCount,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      return { withdrawn: true, supportCount: nextCount };
    });

    return NextResponse.json(
      {
        ok: true,
        projectId,
        supported: false,
        withdrawn: outcome.withdrawn,
        supportCount: outcome.supportCount,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not withdraw support right now." },
      { status: 503 }
    );
  }
}

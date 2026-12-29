import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  PARTICIPANT_COOKIE_NAME,
  abuseReportSchema,
  extractCookieValue,
  hashParticipantToken,
  verifySignedParticipantToken,
} from "@/lib/engagement-schema";
import {
  checkDistributedRateLimit,
  extractClientIp,
  hashIdentifier,
} from "@/lib/rate-limit";

function makeAbuseId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `ABUSE-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/**
 * POST /api/engagement/comments/[commentId]/report-abuse
 * Allows public visitors to flag an approved contribution for moderator re-review.
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ commentId: string }> }
) {
  const { commentId } = await context.params;
  if (!/^SUG-[A-Z0-9-]+$/.test(commentId)) {
    return NextResponse.json({ ok: false, error: "Invalid comment reference." }, { status: 400 });
  }

  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_abuse_report",
    clientIp,
    10,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many reports from this connection." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  if (
    body &&
    typeof (body as Record<string, unknown>).website === "string" &&
    String((body as Record<string, unknown>).website).trim().length > 0
  ) {
    return NextResponse.json({ ok: true, abuseReportId: makeAbuseId() });
  }

  const parsed = abuseReportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please select a reason for reporting this contribution." },
      { status: 400 }
    );
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return NextResponse.json(
      { ok: false, error: "Moderation service is temporarily unavailable." },
      { status: 503 }
    );
  }

  const commentRef = db.collection("publicProjectComments").doc(commentId);
  const abuseReportId = makeAbuseId();
  const nowIso = new Date().toISOString();
  const cookieVal = extractCookieValue(request, PARTICIPANT_COOKIE_NAME);
  const verifiedToken = verifySignedParticipantToken(cookieVal);
  const reporterHash = verifiedToken
    ? hashParticipantToken(verifiedToken)
    : hashIdentifier(clientIp);

  try {
    const result = await db.runTransaction(async (tx) => {
      const snap = await tx.get(commentRef);
      if (!snap.exists) return { found: false };
      const data = snap.data() as Record<string, unknown>;
      if (data.moderationStatus !== "approved") return { found: false };

      const nextCount = Math.max(0, Number(data.abuseReportCount ?? 0) || 0) + 1;
      tx.set(
        commentRef,
        {
          abuseReportCount: nextCount,
          lastAbuseReportedAt: nowIso,
        },
        { merge: true }
      );
      tx.set(db.collection("publicEngagementAbuseReports").doc(abuseReportId), {
        abuseReportId,
        commentId,
        projectId: String(data.projectId ?? ""),
        reason: parsed.data.reason,
        details: parsed.data.details || "",
        reporterHash,
        status: "open",
        createdAt: nowIso,
      });
      return { found: true };
    });

    if (!result.found) {
      return NextResponse.json(
        { ok: false, error: "Published contribution not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        abuseReportId,
        message: "Thank you. This contribution has been flagged for moderator review.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not record abuse report right now." },
      { status: 503 }
    );
  }
}

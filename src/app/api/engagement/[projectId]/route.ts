import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  PARTICIPANT_COOKIE_NAME,
  extractCookieValue,
  hashParticipantToken,
  sanitizePublicContribution,
  sanitizePublicSummary,
  verifySignedParticipantToken,
  type PublicApprovedContribution,
} from "@/lib/engagement-schema";
import { resolveEligiblePublicProject } from "@/lib/engagement-server";

/**
 * GET /api/engagement/[projectId]
 * Returns strictly sanitized public engagement summary, whether the current
 * anonymous participant has active support, and ONLY moderation-approved public
 * contributions (with zero PII or internal notes).
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const eligibility = await resolveEligiblePublicProject(projectId);
  if (!eligibility.eligible) {
    return NextResponse.json(
      { ok: false, error: "Project not found." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return NextResponse.json(
      {
        ok: true,
        projectId,
        storageAvailable: false,
        viewerSupported: false,
        summary: sanitizePublicSummary(projectId, null),
        approvedContributions: [] as PublicApprovedContribution[],
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const cookieVal = extractCookieValue(request, PARTICIPANT_COOKIE_NAME);
  const verifiedToken = verifySignedParticipantToken(cookieVal);
  const participantHash = verifiedToken
    ? hashParticipantToken(verifiedToken)
    : null;

  try {
    const [summarySnap, reactionSnap, commentsSnap] = await Promise.all([
      db.collection("publicEngagementSummaries").doc(projectId).get(),
      participantHash
        ? db
            .collection("publicProjectReactions")
            .doc(`${projectId}__${participantHash}`)
            .get()
        : Promise.resolve(null),
      db
        .collection("publicProjectComments")
        .where("projectId", "==", projectId)
        .where("moderationStatus", "==", "approved")
        .limit(50)
        .get()
        .catch(() => null),
    ]);

    const summary = sanitizePublicSummary(
      projectId,
      summarySnap.exists
        ? (summarySnap.data() as Record<string, unknown>)
        : null
    );

    const viewerSupported = Boolean(
      reactionSnap?.exists &&
        (reactionSnap.data() as { status?: string } | undefined)?.status ===
          "active"
    );

    const approvedContributions: PublicApprovedContribution[] = (
      commentsSnap?.docs ?? []
    )
      .map((doc) =>
        sanitizePublicContribution({
          commentId: doc.id,
          ...(doc.data() as Record<string, unknown>),
        })
      )
      .filter((item): item is PublicApprovedContribution => item !== null)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    return NextResponse.json(
      {
        ok: true,
        projectId,
        storageAvailable: true,
        viewerSupported,
        summary,
        approvedContributions,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    console.error(`[VYOMWAY Engagement] Failed reading summary for ${projectId}`);
    return NextResponse.json(
      { ok: false, error: "Engagement data is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

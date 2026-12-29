import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  connectivityReportSchema,
  getIssueCategoryLabel,
} from "@/lib/engagement-schema";
import { resolveEligiblePublicProject } from "@/lib/engagement-server";
import {
  checkDistributedRateLimit,
  checkDuplicateSubmission,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

const MAX_BODY_BYTES = 32_768;

function makeReportId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `RPT-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/**
 * POST /api/engagement/reports
 * Records a connectivity issue report from either a specific project/station page
 * or the general Mumbai Metro Connectivity Atlas into private UCI moderation.
 */
export async function POST(request: Request) {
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
    return NextResponse.json({ ok: true, reportId: makeReportId() }, { status: 200 });
  }

  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_reports",
    clientIp,
    10,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many reports submitted recently. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  const parsed = connectivityReportSchema.safeParse(rawBody);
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

  let validatedProjectId: string | null = null;
  if (data.projectId) {
    const elig = await resolveEligiblePublicProject(data.projectId);
    if (!elig.eligible) {
      return NextResponse.json(
        { ok: false, code: "PROJECT_NOT_FOUND", error: "Invalid project reference." },
        { status: 404 }
      );
    }
    validatedProjectId = data.projectId;
  }

  const isDup = await checkDuplicateSubmission(
    "engagement_reports",
    `${clientIp}|${data.stationId}|${data.category}|${data.description.slice(0, 120).toLowerCase()}`
  );
  if (isDup) {
    return NextResponse.json(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        error: "A matching connectivity report was already received recently.",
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
          "Issue report storage is temporarily unavailable. Please try again shortly or email enquiry@vyomway.com.",
      },
      { status: 503 }
    );
  }

  const reportId = makeReportId();
  const nowIso = new Date().toISOString();
  const reportRef = db.collection("publicConnectivityReports").doc(reportId);

  const reportDoc = {
    reportId,
    projectId: validatedProjectId,
    stationId: data.stationId,
    category: data.category,
    categoryLabel: getIssueCategoryLabel(data.category),
    description: data.description,
    locationLabel: data.locationLabel || "",
    locationCoordinates: data.locationCoordinates ?? null,
    locationSource: data.locationSource,
    photoId: data.photoId || null,
    photoApprovedForPublic: false,
    // Strictly private contact details — never returned publicly
    reporterContact: {
      name: data.reporterName || "",
      email: data.reporterEmail || "",
      phone: data.reporterPhone || "",
    },
    contactConsent: Boolean(data.contactConsent),
    moderationStatus: "pending",
    verificationStatus: "received",
    moderationReason: "",
    linkedOpportunityId: null,
    source: "vyomway.com",
    createdAt: nowIso,
    reviewedAt: null,
    reviewerId: null,
  };

  if (validatedProjectId) {
    const summaryRef = db
      .collection("publicEngagementSummaries")
      .doc(validatedProjectId);
    await db.runTransaction(async (tx) => {
      const summarySnap = await tx.get(summaryRef);
      const curr = summarySnap.exists
        ? (summarySnap.data() as Record<string, unknown>)
        : {};
      tx.set(reportRef, reportDoc);
      tx.set(
        summaryRef,
        {
          projectId: validatedProjectId,
          stationId: data.stationId,
          issueReportCount:
            Math.max(0, Number(curr.issueReportCount ?? 0) || 0) + 1,
          lastActivityAt: nowIso,
          updatedAt: nowIso,
        },
        { merge: true }
      );
    });
  } else {
    await reportRef.set(reportDoc);
  }

  return NextResponse.json(
    {
      ok: true,
      reportId,
      verificationStatus: "received",
      message:
        "Thank you. Your connectivity issue report has been received for moderation and site verification review.",
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}

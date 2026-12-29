import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  getInterestCategoryLabel,
  getStakeholderCategoryLabel,
  participationLeadSchema,
} from "@/lib/engagement-schema";
import { resolveEligiblePublicProject } from "@/lib/engagement-server";
import {
  checkDistributedRateLimit,
  checkDuplicateSubmission,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";

const MAX_BODY_BYTES = 32_768;

function makeLeadId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `LEAD-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/**
 * POST /api/engagement/[projectId]/leads
 * Captures commercially prioritized developer, builder, housing society,
 * and technical partner participation leads for UCI CRM triage.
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
    return NextResponse.json({ ok: true, leadId: makeLeadId() }, { status: 200 });
  }

  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_leads",
    clientIp,
    8,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many enquiries submitted recently. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  const parsed = participationLeadSchema.safeParse(rawBody);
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

  // Prevent duplicate developer enquiries by organisation + email + project fingerprint
  const dupFingerprint = `${projectId}|${data.organisation.toLowerCase()}|${data.email.toLowerCase()}`;
  const isDup = await checkDuplicateSubmission("engagement_leads", dupFingerprint);
  if (isDup) {
    return NextResponse.json(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        error:
          "An active participation enquiry from this organisation and email was already recorded recently for this station.",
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
          "Enquiry storage is temporarily unavailable. Please email enquiry@vyomway.com directly.",
      },
      { status: 503 }
    );
  }

  const isTechnicalPartner =
    data.stakeholderCategory === "infrastructure_partner" ||
    data.stakeholderCategory === "technical_consultant" ||
    data.interestCategory === "technical_or_implementation_partnership";

  const leadId = makeLeadId();
  const nowIso = new Date().toISOString();

  await db
    .collection("publicParticipationLeads")
    .doc(leadId)
    .set({
      leadId,
      projectId,
      opportunityId: data.opportunityId || eligibility.opportunityId || null,
      stationId: data.stationId || eligibility.stationId || projectId,
      engagementType: isTechnicalPartner
        ? "technical_partnership_enquiry"
        : "developer_society_participation_lead",
      name: data.name,
      organisation: data.organisation,
      organisationNormalized: data.organisation.toLowerCase().replace(/\s+/g, " ").trim(),
      designation: data.designation,
      stakeholderCategory: data.stakeholderCategory,
      stakeholderCategoryLabel: getStakeholderCategoryLabel(
        data.stakeholderCategory
      ),
      associatedDevelopment: data.associatedDevelopment,
      interestCategory: data.interestCategory,
      interestCategoryLabel: getInterestCategoryLabel(data.interestCategory),
      message: data.message,
      // Strictly private — never exposed to public APIs
      contactDetails: {
        email: data.email,
        phone: data.phone,
      },
      consentToContact: true,
      sourcePage: data.sourcePage || `/stations/${projectId}`,
      linkedCrmRecordId: null,
      leadStatus: "new",
      moderationReason: "",
      source: "vyomway.com",
      createdAt: nowIso,
      reviewedAt: null,
      reviewerId: null,
    });

  return NextResponse.json(
    {
      ok: true,
      leadId,
      message:
        "Thank you. Your participation enquiry has been routed to VYOMWAY's project-development team.",
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}

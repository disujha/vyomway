import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  getParticipationIntentLabel,
  getVisitorCategoryLabel,
  participationSubmissionSchema,
  type ParticipationSubmissionInput,
} from "@/lib/participation-schema";
import {
  checkDistributedRateLimit,
  checkDuplicateSubmission,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { SITE_CONFIG } from "@/lib/site-config";

const MAX_BODY_BYTES = 32_768;

function generateSubmissionRef(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `VW-PART-${stamp}-${suffix}`;
}

async function sendResendEmails(params: {
  referenceId: string;
  data: ParticipationSubmissionInput;
}): Promise<{ internal: "sent" | "skipped" | "failed"; submitter: "sent" | "skipped" | "failed" }> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const internalRecipient =
    process.env.ENQUIRY_EMAIL_TO?.trim() || SITE_CONFIG.contactEmail;

  if (!resendKey || !fromEmail) {
    return { internal: "skipped", submitter: "skipped" };
  }

  const categoryLabel = getVisitorCategoryLabel(params.data.visitorCategory);
  const intentLabel = getParticipationIntentLabel(params.data.intentType);
  const linkedTarget =
    params.data.opportunitySlug ||
    params.data.corridorSlug ||
    params.data.stationSlug ||
    params.data.locationReference ||
    "General MMR";

  let internal: "sent" | "skipped" | "failed" = "skipped";
  let submitter: "sent" | "skipped" | "failed" = "skipped";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `VYOMWAY Participation <${fromEmail}>`,
        to: [internalRecipient],
        ...(params.data.contactEmail ? { reply_to: params.data.contactEmail } : {}),
        subject: `[${params.referenceId}] ${categoryLabel} — ${intentLabel} (${linkedTarget})`,
        text: [
          `Reference ID: ${params.referenceId}`,
          `Visitor Category: ${categoryLabel}`,
          `Submission Intent: ${intentLabel}`,
          `Linked Station: ${params.data.stationSlug || "None"}`,
          `Linked Corridor: ${params.data.corridorSlug || "None"}`,
          `Linked Opportunity: ${params.data.opportunitySlug || "None"}`,
          `Location Reference: ${params.data.locationReference || "Not specified"}`,
          `Organisation / Society: ${params.data.organisationOrSocietyName || "Not provided"}`,
          `Development / Property: ${params.data.propertyOrDevelopmentName || "Not provided"}`,
          `Support Preliminary Investigation: ${params.data.supportPreliminaryInvestigation ? "Yes" : "No"}`,
          "",
          "Note: Full contact details are stored securely in Firestore `publicSubmissions` for authorised UCI triage.",
        ].join("\n"),
      }),
    });
    internal = res.ok ? "sent" : "failed";
  } catch {
    internal = "failed";
  }

  if (params.data.contactEmail) {
    try {
      const ackRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `VYOMWAY <${fromEmail}>`,
          to: [params.data.contactEmail],
          reply_to: internalRecipient,
          subject: `Acknowledgement [${params.referenceId}] — VYOMWAY Urban Connectivity`,
          text: [
            `Thank you for participating with VYOMWAY (${SITE_CONFIG.parentAttribution}).`,
            "",
            `Reference ID: ${params.referenceId}`,
            `Category: ${categoryLabel}`,
            `Submission Type: ${intentLabel}`,
            `Reference Location / Opportunity: ${linkedTarget}`,
            "",
            "Your submission has been recorded for review by the VYOMWAY project-development team.",
            "Please note that this submission is non-binding and does not constitute a formal society resolution, landowner permission, engineering approval, or statutory consent.",
            "",
            `If you need to update or withdraw this submission, write to ${SITE_CONFIG.contactEmail} quoting ${params.referenceId}.`,
          ].join("\n"),
        }),
      });
      submitter = ackRes.ok ? "sent" : "failed";
    } catch {
      submitter = "failed";
    }
  }

  return { internal, submitter };
}

export async function POST(request: Request) {
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, code: "PAYLOAD_TOO_LARGE", error: "Submission payload exceeds size limit." },
        { status: 413 }
      );
    }

    let rawBody: Record<string, unknown>;
    try {
      rawBody = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { ok: false, code: "INVALID_JSON", error: "Invalid request format." },
        { status: 400 }
      );
    }

    // Honeypot check BEFORE schema validation so automated bots receive silent discard without persisting
    if (
      typeof rawBody?.website === "string" &&
      rawBody.website.trim().length > 0
    ) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateSubmissionRef(),
        },
        { status: 200 }
      );
    }

    const clientIp = extractClientIp(request);

    // Distributed rate limit: 10 submissions per IP per 15 minutes
    const rateCheck = await checkDistributedRateLimit(
      "participate",
      clientIp,
      10,
      900
    );
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error: "Too many submissions from this connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const parsed = participationSubmissionSchema.safeParse(rawBody);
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
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Optional Turnstile verification when configured
    const turnstile = await verifyTurnstileToken(data.turnstileToken, clientIp);
    if (!turnstile.ok) {
      return NextResponse.json(
        { ok: false, code: "BOT_CHECK_FAILED", error: turnstile.error },
        { status: 400 }
      );
    }

    // Duplicate spam suppression
    const dupFingerprint = `${clientIp}|${data.visitorCategory}|${data.opportunitySlug}|${data.stationSlug}|${data.message.slice(0, 120).toLowerCase()}`;
    const isDuplicate = await checkDuplicateSubmission(
      "participate",
      dupFingerprint
    );
    if (isDuplicate) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_SUBMISSION",
          error:
            "A matching submission was already received recently. Please wait before submitting again.",
        },
        { status: 409 }
      );
    }

    // Server-side Firebase Admin SDK persistence ONLY (NEVER client-side Firestore write, NEVER email-only persistence)
    const adminDb = getFirebaseAdminDb();
    if (!adminDb) {
      return NextResponse.json(
        {
          ok: false,
          code: "BACKEND_NOT_READY",
          error:
            "Our submission register is temporarily unavailable. Your submission was not recorded — please write directly to enquiry@vyomway.com.",
        },
        { status: 503 }
      );
    }

    const referenceId = generateSubmissionRef();
    const record = {
      referenceId,
      visitorCategory: data.visitorCategory,
      intentType: data.intentType,
      stationSlug: data.stationSlug || null,
      corridorSlug: data.corridorSlug || null,
      opportunitySlug: data.opportunitySlug || null,
      locationReference: data.locationReference || "",
      contactName: data.contactName || "",
      organisationOrSocietyName: data.organisationOrSocietyName || "",
      roleOrDesignation: data.roleOrDesignation || "",
      propertyOrDevelopmentName: data.propertyOrDevelopmentName || "",
      contactEmail: data.contactEmail || "",
      contactPhone: data.contactPhone || "",
      preferredContactChannel: data.preferredContactChannel,
      accessibilityConcern: data.accessibilityConcern || "",
      message: data.message,
      photoAttachment: data.photoAttachment ?? null,
      supportPreliminaryInvestigation: Boolean(
        data.supportPreliminaryInvestigation
      ),
      acknowledgesNonBinding: true,
      moderationStatus: "pending_review" as const,
      triageStatus: "new" as const,
      source: "vyomway.com" as const,
      createdAt: FieldValue.serverTimestamp(),
    };

    try {
      await adminDb.collection("publicSubmissions").doc(referenceId).set(record);
    } catch {
      console.error(
        `[VYOMWAY Participate] Firestore write failed ref=${referenceId}`
      );
      return NextResponse.json(
        {
          ok: false,
          code: "STORAGE_FAILED",
          error:
            "We could not securely save your submission right now. Please try again or email enquiry@vyomway.com.",
        },
        { status: 503 }
      );
    }

    // PII-free operational log
    console.info(
      `[VYOMWAY Participate] Stored ref=${referenceId} category=${data.visitorCategory} intent=${data.intentType} opp=${data.opportunitySlug || "none"} station=${data.stationSlug || "none"}`
    );

    const emailStatus = await sendResendEmails({ referenceId, data });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        visitorCategoryLabel: getVisitorCategoryLabel(data.visitorCategory),
        intentLabel: getParticipationIntentLabel(data.intentType),
        acknowledgementEmailStatus: emailStatus.submitter,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    console.error("[VYOMWAY Participate] Unexpected error processing submission.");
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        error:
          "An unexpected error prevented submitting your participation form. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

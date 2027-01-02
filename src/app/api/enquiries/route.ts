import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import {
  enquirySchema,
  getEnquiryRouteLabel,
  getOrganisationTypeLabel,
  getProjectStageLabel,
  getRequirementNatureLabel,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  checkDistributedRateLimit,
  checkDuplicateSubmission,
  extractClientIp,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { SITE_CONFIG } from "@/lib/site-config";

const MAX_BODY_BYTES = 32_768;

function generateReferenceId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `VW-${stamp}-${suffix}`;
}

function getConfiguredNotificationRecipient(): string {
  return (
    process.env.ENQUIRY_EMAIL_TO ||
    process.env.ENQUIRY_EMAIL_INFO ||
    SITE_CONFIG.contactEmail
  );
}

async function dispatchConfiguredNotifications(payload: {
  referenceId: string;
  data: EnquiryInput;
}): Promise<{ internal: "sent" | "skipped" | "failed"; submitter: "sent" | "skipped" | "failed" }> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const recipient = getConfiguredNotificationRecipient();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();

  let internal: "sent" | "skipped" | "failed" = "skipped";
  let submitter: "sent" | "skipped" | "failed" = "skipped";

  if (resendKey && recipient && fromEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `VyomWay Enquiries <${fromEmail}>`,
          to: [recipient],
          reply_to: payload.data.workEmail,
          subject: `[${payload.referenceId}] ${getEnquiryRouteLabel(
            payload.data.enquiryRoute
          )} — ${payload.data.organisation}`,
          text: [
            `Reference ID: ${payload.referenceId}`,
            `Enquiry Route: ${getEnquiryRouteLabel(payload.data.enquiryRoute)}`,
            `Organisation: ${payload.data.organisation}`,
            `Organisation Type: ${getOrganisationTypeLabel(payload.data.organisationType)}`,
            `Location / Coverage: ${payload.data.projectLocation}`,
            `Nearest Metro Station: ${payload.data.metroStation || "Not specified"}`,
            `Development / Project Name: ${payload.data.projectName || "Not specified"}`,
            `Authority Engagement Topic: ${payload.data.authorityEngagementType || "N/A"}`,
            `Technical Capability: ${payload.data.partnerCapability || "N/A"}`,
            `Nature of Requirement: ${getRequirementNatureLabel(payload.data.requirementNature)}`,
            `Project Stage: ${getProjectStageLabel(payload.data.projectStage)}`,
            "",
            "Note: Full contact details are stored in access-controlled Cloud Firestore `enquiries` for authorised triage.",
          ].join("\n"),
        }),
      });
      internal = res.ok ? "sent" : "failed";
    } catch {
      internal = "failed";
    }

    // Automated submitter acknowledgement email
    try {
      const ackRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `VYOMWAY <${fromEmail}>`,
          to: [payload.data.workEmail],
          reply_to: recipient,
          subject: `Project Enquiry Received [${payload.referenceId}] — VYOMWAY`,
          text: [
            `Thank you for contacting VYOMWAY (${SITE_CONFIG.parentAttribution}).`,
            "",
            `Reference Number: ${payload.referenceId}`,
            `Project / Location: ${payload.data.projectName} (${payload.data.projectLocation})`,
            `Requirement: ${getRequirementNatureLabel(payload.data.requirementNature)}`,
            "",
            "Your enquiry has been recorded in our project register for initial review.",
            `To update or withdraw your enquiry, write to ${SITE_CONFIG.contactEmail} quoting ${payload.referenceId}.`,
          ].join("\n"),
        }),
      });
      submitter = ackRes.ok ? "sent" : "failed";
    } catch {
      submitter = "failed";
    }
  } else if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.ENQUIRY_WEBHOOK_SECRET) {
        headers["X-Vyomway-Secret"] = process.env.ENQUIRY_WEBHOOK_SECRET;
      }
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          referenceId: payload.referenceId,
          organisation: payload.data.organisation,
          organisationType: payload.data.organisationType,
          projectLocation: payload.data.projectLocation,
          requirementNature: payload.data.requirementNature,
        }),
      });
      internal = res.ok ? "sent" : "failed";
    } catch {
      internal = "failed";
    }
  }

  return { internal, submitter };
}

export async function POST(request: Request) {
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Enquiry payload exceeds maximum allowed size.",
        },
        { status: 413 }
      );
    }

    let rawBody: Record<string, unknown>;
    try {
      rawBody = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { ok: false, code: "INVALID_JSON", error: "Invalid request body." },
        { status: 400 }
      );
    }

    // Silent honeypot discard BEFORE Zod schema validation (fixes unreachable dead code)
    if (
      typeof rawBody?.website === "string" &&
      rawBody.website.trim().length > 0
    ) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId(),
        },
        { status: 200 }
      );
    }

    const clientIp = extractClientIp(request);

    // Distributed rate limiting: 8 enquiries per IP per 15 minutes
    const rateCheck = await checkDistributedRateLimit(
      "enquiries",
      clientIp,
      8,
      900
    );
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error:
            "Too many enquiries received from this connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const parsed = enquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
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
    const turnstileToken =
      typeof rawBody.turnstileToken === "string"
        ? rawBody.turnstileToken
        : undefined;
    const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstile.ok) {
      return NextResponse.json(
        { ok: false, code: "BOT_CHECK_FAILED", error: turnstile.error },
        { status: 400 }
      );
    }

    // Duplicate suppression
    const dupFingerprint = `${clientIp}|${data.organisation.toLowerCase()}|${data.projectName.toLowerCase()}|${data.description.slice(0, 100).toLowerCase()}`;
    const isDuplicate = await checkDuplicateSubmission(
      "enquiries",
      dupFingerprint
    );
    if (isDuplicate) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_SUBMISSION",
          error:
            "This enquiry appears to have already been submitted recently. Please wait before resending.",
        },
        { status: 409 }
      );
    }

    // Server-side Firebase Admin SDK persistence ONLY (no unauthenticated client-SDK fallback; email alone is NOT sufficient persistence)
    const adminDb = getFirebaseAdminDb();
    if (!adminDb) {
      return NextResponse.json(
        {
          ok: false,
          code: "BACKEND_NOT_READY",
          error:
            "Project enquiry persistence is temporarily unavailable. Your submission was not recorded — please write directly to enquiry@vyomway.com.",
        },
        { status: 503 }
      );
    }

    const referenceId = generateReferenceId();
    const record = {
      referenceId,
      enquiryRoute: data.enquiryRoute,
      fullName: data.fullName,
      organisation: data.organisation,
      designation: data.designation,
      workEmail: data.workEmail,
      contactNumber: data.contactNumber,
      organisationType: data.organisationType,
      projectLocation: data.projectLocation,
      projectName: data.projectName || data.organisation,
      metroStation: data.metroStation || "",
      authorityEngagementType: data.authorityEngagementType || "",
      partnerCapability: data.partnerCapability || "",
      geographicalCoverage: data.geographicalCoverage || "",
      attachmentMetadata: data.attachmentMetadata ?? null,
      requirementNature: data.requirementNature,
      requestIntent: data.requestIntent || "initial_discussion",
      preferredContactMethod: data.preferredContactMethod || "email",
      proposalReferenceId: data.proposalReferenceId || "",
      developmentType: data.developmentType || "mixed_use",
      neighbouringPropertiesBenefit:
        data.neighbouringPropertiesBenefit || "possibly",
      sharedFundingInterest: data.sharedFundingInterest || "exploring_models",
      approxDistance: data.approxDistance || "",
      projectStage: data.projectStage,
      description: data.description,
      status: "new" as const,
      source: "vyomway.com" as const,
      createdAt: FieldValue.serverTimestamp(),
    };

    try {
      await adminDb.collection("enquiries").doc(referenceId).set(record);
    } catch {
      console.error(`[VYOMWAY Enquiries] Firestore write failed ref=${referenceId}`);
      return NextResponse.json(
        {
          ok: false,
          code: "STORAGE_FAILED",
          error:
            "We could not securely save your project enquiry right now. Please try again or email enquiry@vyomway.com.",
        },
        { status: 503 }
      );
    }

    // PII-free operational log
    console.info(
      `[VYOMWAY Enquiries] Stored ref=${referenceId} orgType=${data.organisationType} req=${data.requirementNature}`
    );

    const emailStatus = await dispatchConfiguredNotifications({
      referenceId,
      data,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        organisationTypeLabel: getOrganisationTypeLabel(data.organisationType),
        requirementNatureLabel: getRequirementNatureLabel(data.requirementNature),
        storageMode: "firestore-admin",
        emailStatus: emailStatus.internal,
        acknowledgementEmailStatus: emailStatus.submitter,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    console.error("[VYOMWAY Enquiries] Unexpected server error.");
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        error:
          "An unexpected error prevented submitting your enquiry. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

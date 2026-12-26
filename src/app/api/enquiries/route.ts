import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  enquirySchema,
  getOrganisationTypeLabel,
  getProjectStageLabel,
  getRequirementNatureLabel,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import { getFirebaseClientDb } from "@/lib/firebase";

function generateReferenceId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `VW-${stamp}-${suffix}`;
}

function getConfiguredNotificationRecipient(
  orgType: EnquiryInput["organisationType"],
  requirementNature: EnquiryInput["requirementNature"]
): string | null {
  if (
    orgType === "government_public_authority" ||
    orgType === "metro_transport_organisation"
  ) {
    return (
      process.env.ENQUIRY_EMAIL_GOVERNMENT ||
      process.env.ENQUIRY_EMAIL_INFO ||
      null
    );
  }
  if (
    orgType === "engineering_consultant" ||
    orgType === "epc_contractor" ||
    orgType === "technology_provider" ||
    requirementNature === "engineering_epc_partnership"
  ) {
    return (
      process.env.ENQUIRY_EMAIL_PARTNERS ||
      process.env.ENQUIRY_EMAIL_INFO ||
      null
    );
  }
  if (
    orgType === "real_estate_developer" ||
    orgType === "township_commercial"
  ) {
    return (
      process.env.ENQUIRY_EMAIL_PROJECTS ||
      process.env.ENQUIRY_EMAIL_INFO ||
      null
    );
  }
  return process.env.ENQUIRY_EMAIL_INFO || null;
}

async function dispatchConfiguredEmail(payload: {
  referenceId: string;
  data: EnquiryInput;
}): Promise<"sent" | "skipped" | "failed"> {
  const resendKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const recipient = getConfiguredNotificationRecipient(
    payload.data.organisationType,
    payload.data.requirementNature
  );
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

  if (resendKey && recipient && fromEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `VYOMWAY Enquiries <${fromEmail}>`,
          to: [recipient],
          reply_to: payload.data.workEmail,
          subject: `[${payload.referenceId}] ${getRequirementNatureLabel(
            payload.data.requirementNature
          )} — ${payload.data.organisation}`,
          text: [
            `Reference ID: ${payload.referenceId}`,
            `Full Name: ${payload.data.fullName}`,
            `Organisation: ${payload.data.organisation}`,
            `Designation: ${payload.data.designation}`,
            `Work Email: ${payload.data.workEmail}`,
            `Contact Number: ${payload.data.contactNumber}`,
            `Organisation Type: ${getOrganisationTypeLabel(payload.data.organisationType)}`,
            `Project Location: ${payload.data.projectLocation}`,
            `Development / Project Name: ${payload.data.projectName}`,
            `Nature of Requirement: ${getRequirementNatureLabel(payload.data.requirementNature)}`,
            `Approx. Distance to Metro / Hub: ${payload.data.approxDistance || "Not specified"}`,
            `Project Stage: ${getProjectStageLabel(payload.data.projectStage)}`,
            "",
            "Description of the Requirement:",
            payload.data.description,
          ].join("\n"),
        }),
      });
      return res.ok ? "sent" : "failed";
    } catch (err) {
      console.error("[VYOMWAY] Email dispatch via Resend failed:", err);
      return "failed";
    }
  }

  if (webhookUrl) {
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
        body: JSON.stringify(payload),
      });
      return res.ok ? "sent" : "failed";
    } catch (err) {
      console.error("[VYOMWAY] Webhook dispatch failed:", err);
      return "failed";
    }
  }

  return "skipped";
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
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

    // Silent honeypot discard for automated spam bots
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId(),
        },
        { status: 200 }
      );
    }

    const referenceId = generateReferenceId();

    const baseRecord = {
      referenceId,
      fullName: data.fullName,
      organisation: data.organisation,
      designation: data.designation,
      workEmail: data.workEmail,
      contactNumber: data.contactNumber,
      organisationType: data.organisationType,
      projectLocation: data.projectLocation,
      projectName: data.projectName,
      requirementNature: data.requirementNature,
      approxDistance: data.approxDistance || "",
      projectStage: data.projectStage,
      description: data.description,
      status: "new" as const,
      source: "vyomway.com" as const,
    };

    let firestoreSaved = false;
    let storageMode: "firestore-admin" | "firestore-client" | "none" = "none";
    let firestoreFailureReason: string | null = null;

    const adminDb = getFirebaseAdminDb();
    if (adminDb) {
      try {
        await adminDb.collection("enquiries").doc(referenceId).set({
          ...baseRecord,
          createdAt: FieldValue.serverTimestamp(),
        });
        firestoreSaved = true;
        storageMode = "firestore-admin";
      } catch (err) {
        firestoreFailureReason =
          err instanceof Error ? err.message : "Firestore Admin write failed";
        console.error("[VYOMWAY] Firestore Admin write failed:", err);
      }
    } else {
      const clientDb = getFirebaseClientDb();
      if (clientDb) {
        try {
          await addDoc(collection(clientDb, "enquiries"), {
            ...baseRecord,
            createdAt: serverTimestamp(),
          });
          firestoreSaved = true;
          storageMode = "firestore-client";
        } catch (err) {
          firestoreFailureReason =
            err instanceof Error ? err.message : "Firestore client write failed";
          console.error("[VYOMWAY] Firestore client write failed:", err);
        }
      }
    }

    const emailStatus = await dispatchConfiguredEmail({
      referenceId,
      data,
    });

    // Never fake a successful submission when neither Firestore nor an email backend actually accepted the enquiry.
    if (!firestoreSaved && emailStatus !== "sent") {
      return NextResponse.json(
        {
          ok: false,
          code: "BACKEND_NOT_READY",
          error:
            "Project enquiry submission is currently awaiting Cloud Firestore database activation or email dispatch configuration on the server. Your submission was not recorded.",
          diagnostics:
            process.env.NODE_ENV !== "production"
              ? firestoreFailureReason || "No active Firestore database or email provider configured."
              : undefined,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        organisationTypeLabel: getOrganisationTypeLabel(data.organisationType),
        requirementNatureLabel: getRequirementNatureLabel(data.requirementNature),
        storageMode,
        emailStatus,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[VYOMWAY] Error processing enquiry submission:", error);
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

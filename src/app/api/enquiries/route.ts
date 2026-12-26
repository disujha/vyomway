import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { appendFile } from "node:fs/promises";
import path from "node:path";
import { FieldValue } from "firebase-admin/firestore";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  enquirySchema,
  getCategoryLabel,
  getRoutedEmailForCategory,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import { getFirebaseClientDb } from "@/lib/firebase";

function generateReferenceId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `VW-${stamp}-${suffix}`;
}

async function dispatchConfiguredEmail(payload: {
  referenceId: string;
  routedTo: string;
  categoryLabel: string;
  data: EnquiryInput;
}): Promise<"sent" | "skipped" | "failed"> {
  const resendKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || "no-reply@vyomway.com";

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `VYOMWAY Enquiries <${fromEmail}>`,
          to: [payload.routedTo],
          reply_to: payload.data.businessEmail,
          subject: `[${payload.referenceId}] ${payload.categoryLabel} — ${payload.data.organisation}`,
          text: [
            `Reference ID: ${payload.referenceId}`,
            `Category: ${payload.categoryLabel}`,
            `Routed Desk: ${payload.routedTo}`,
            `Name: ${payload.data.name}`,
            `Organisation: ${payload.data.organisation}`,
            `Designation: ${payload.data.designation}`,
            `Business Email: ${payload.data.businessEmail}`,
            `Phone: ${payload.data.phone || "Not provided"}`,
            `Project Location: ${payload.data.projectLocation}`,
            "",
            "Project Description:",
            payload.data.projectDescription,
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
      console.error("[VYOMWAY] Email webhook dispatch failed:", err);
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
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot rejection for automated spam bots
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId(),
          routedTo: getRoutedEmailForCategory(data.category),
        },
        { status: 200 }
      );
    }

    const referenceId = generateReferenceId();
    const routedTo = getRoutedEmailForCategory(data.category);
    const categoryLabel = getCategoryLabel(data.category);

    const baseRecord = {
      referenceId,
      name: data.name,
      organisation: data.organisation,
      designation: data.designation,
      businessEmail: data.businessEmail,
      phone: data.phone || "",
      category: data.category,
      routedTo,
      projectLocation: data.projectLocation,
      projectDescription: data.projectDescription,
      status: "new" as const,
      source: "vyomway.com" as const,
    };

    let storageMode: "firestore-admin" | "firestore-client" | "local-dev" = "local-dev";

    const adminDb = getFirebaseAdminDb();
    if (adminDb) {
      await adminDb.collection("enquiries").doc(referenceId).set({
        ...baseRecord,
        createdAt: FieldValue.serverTimestamp(),
      });
      storageMode = "firestore-admin";
    } else {
      const clientDb = getFirebaseClientDb();
      if (clientDb) {
        await addDoc(collection(clientDb, "enquiries"), {
          ...baseRecord,
          createdAt: serverTimestamp(),
        });
        storageMode = "firestore-client";
      } else if (process.env.NODE_ENV !== "production") {
        // Local development persistence when Firebase credentials are not yet configured
        const logPath = path.join(process.cwd(), ".vyomway-dev-enquiries.json");
        await appendFile(
          logPath,
          `${JSON.stringify({ ...baseRecord, createdAt: new Date().toISOString() })}\n`,
          "utf8"
        );
        storageMode = "local-dev";
      } else {
        console.warn(
          "[VYOMWAY] Firebase Firestore environment variables are not configured; enquiry received without cloud persistence."
        );
      }
    }

    const emailStatus = await dispatchConfiguredEmail({
      referenceId,
      routedTo,
      categoryLabel,
      data,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        routedTo,
        categoryLabel,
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
        error:
          "We could not record your enquiry at this moment. Please retry shortly or write directly to info@vyomway.com.",
      },
      { status: 500 }
    );
  }
}

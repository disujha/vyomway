import { NextRequest, NextResponse } from "next/server";
import {
  getFirebaseAdminDb,
  getFirebaseAdminStorage,
} from "@/lib/firebase-admin";
import { verifyVyomwayPhotoGrant } from "@/app/api/proposals/[token]/route";

const COLLECTION = "workbenchDeveloperProposals";

/**
 * Secure Token-Gated Proposal Photograph Streamer on VyomWay.
 * Verifies active proposal token (non-revoked, non-expired), short-lived HMAC
 * grant signature (issued only after passcode unlock), and strict photoId allow-list
 * membership before streaming bytes from Firebase Storage via Admin SDK.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  if (!token || !/^[a-f0-9]{32,128}$/i.test(token)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const photoId = request.nextUrl.searchParams.get("photoId")?.trim() || "";
  const exp = Number(request.nextUrl.searchParams.get("exp") ?? "");
  const sig = request.nextUrl.searchParams.get("sig")?.trim() || "";

  if (!photoId || !sig || !Number.isFinite(exp)) {
    return NextResponse.json(
      { error: "Photo access authorisation required." },
      { status: 401 }
    );
  }

  const db = getFirebaseAdminDb();
  const storage = getFirebaseAdminStorage();
  if (!db || !storage) {
    return NextResponse.json(
      { error: "Proposal photo storage is not configured." },
      { status: 503 }
    );
  }

  const snap = await db
    .collection(COLLECTION)
    .where("accessToken", "==", token)
    .limit(1)
    .get();

  if (snap.empty) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const docSnap = snap.docs[0];
  const record = docSnap.data() as Record<string, unknown>;

  if (record.revoked === true) {
    return NextResponse.json({ error: "Proposal revoked." }, { status: 403 });
  }
  if (
    typeof record.expiresAt === "string" &&
    new Date(record.expiresAt).getTime() < Date.now()
  ) {
    return NextResponse.json({ error: "Proposal expired." }, { status: 410 });
  }

  const valid = verifyVyomwayPhotoGrant({
    proposalId: docSnap.id,
    accessToken: token,
    photoId,
    expiresEpochSec: exp,
    signature: sig,
  });
  if (!valid) {
    return NextResponse.json(
      { error: "Invalid or expired photo grant." },
      { status: 401 }
    );
  }

  const snapshot = (record.sanitizedSnapshot ?? {}) as {
    verifiedSitePhotographs?: Array<{ photoId?: string; storagePath?: string }>;
    preliminaryVisualisation?: {
      visualRefs?: Array<{ photoId?: string; storagePath?: string }>;
    };
  };

  const matched =
    snapshot.verifiedSitePhotographs?.find((p) => p.photoId === photoId) ||
    snapshot.preliminaryVisualisation?.visualRefs?.find(
      (v) => v.photoId === photoId
    );
  const storagePath = matched?.storagePath || "";

  if (
    !storagePath ||
    !/^site-assessments\/[a-zA-Z0-9_-]{2,120}\/[a-zA-Z0-9_-]{3,80}\.(jpg|png|webp)$/.test(
      storagePath
    )
  ) {
    return NextResponse.json(
      { error: "Photograph not authorised for this proposal." },
      { status: 404 }
    );
  }

  try {
    const file = storage.bucket().file(storagePath);
    const [exists] = await file.exists();
    if (!exists) {
      return NextResponse.json({ error: "Photograph not found." }, { status: 404 });
    }
    const [meta] = await file.getMetadata();
    const [bytes] = await file.download();
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": String(meta.contentType || "image/jpeg"),
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to stream photograph." },
      { status: 500 }
    );
  }
}

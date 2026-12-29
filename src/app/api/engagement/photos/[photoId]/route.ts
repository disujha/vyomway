import { NextResponse } from "next/server";
import {
  getFirebaseAdminDb,
  getFirebaseAdminStorage,
} from "@/lib/firebase-admin";

/**
 * GET /api/engagement/photos/[photoId]
 * Serves a sanitized, EXIF-stripped photograph publicly ONLY when linked to a
 * moderated record explicitly marked `moderationStatus === "approved"` AND
 * `photoApprovedForPublic === true`. Private / pending / rejected images return 403/404.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ photoId: string }> }
) {
  const { photoId } = await context.params;
  if (!/^ENG-PH-[A-Z0-9-]+$/.test(photoId)) {
    return NextResponse.json({ error: "Invalid photo reference." }, { status: 400 });
  }

  const db = getFirebaseAdminDb();
  const storage = getFirebaseAdminStorage();
  if (!db || !storage) {
    return NextResponse.json({ error: "Media service unavailable." }, { status: 503 });
  }

  const [commentMatch, reportMatch] = await Promise.all([
    db
      .collection("publicProjectComments")
      .where("photoId", "==", photoId)
      .where("moderationStatus", "==", "approved")
      .where("photoApprovedForPublic", "==", true)
      .limit(1)
      .get()
      .catch(() => null),
    db
      .collection("publicConnectivityReports")
      .where("photoId", "==", photoId)
      .where("moderationStatus", "==", "approved")
      .where("photoApprovedForPublic", "==", true)
      .limit(1)
      .get()
      .catch(() => null),
  ]);

  const isApprovedPublic =
    Boolean(commentMatch && !commentMatch.empty) ||
    Boolean(reportMatch && !reportMatch.empty);

  if (!isApprovedPublic) {
    return NextResponse.json(
      { error: "Photograph is not approved for public display." },
      { status: 403 }
    );
  }

  try {
    const file = storage
      .bucket()
      .file(`engagement-uploads/private/${photoId}.webp`);
    const [exists] = await file.exists();
    if (!exists) {
      return NextResponse.json({ error: "Photograph not found." }, { status: 404 });
    }
    const [bytes] = await file.download();
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to stream approved photograph." },
      { status: 500 }
    );
  }
}

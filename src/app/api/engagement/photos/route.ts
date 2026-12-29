import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { getFirebaseAdminStorage } from "@/lib/firebase-admin";
import {
  checkDistributedRateLimit,
  extractClientIp,
} from "@/lib/rate-limit";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

function makePhotoId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `ENG-PH-${stamp}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

/**
 * Verifies raw file magic bytes so spoofed Content-Type headers cannot bypass validation.
 */
export function hasValidImageMagicBytes(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return true;
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return true;
  }
  return false;
}

/**
 * Strips all EXIF / GPS / camera metadata and normalizes orientation to a clean WebP image.
 */
export async function stripExifAndNormalizeImage(input: Buffer): Promise<Buffer> {
  return sharp(input)
    .rotate() // Apply EXIF orientation before stripping metadata
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
}

/**
 * POST /api/engagement/photos
 * Secure server-side photo upload for community suggestions and issue reports.
 * Validates MIME + magic bytes + <= 5 MB size, strips EXIF/GPS metadata, and
 * writes to private Firebase Storage (`engagement-uploads/private/{photoId}.webp`).
 */
export async function POST(request: Request) {
  const clientIp = extractClientIp(request);
  const rate = await checkDistributedRateLimit(
    "engagement_photo_upload",
    clientIp,
    12,
    900
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many uploads from this connection. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_MULTIPART", error: "Expected multipart/form-data upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { ok: false, code: "MISSING_FILE", error: "No image file provided." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME.has(file.type)) {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_FILE_TYPE",
        error: "Only JPEG, PNG, and WebP images are supported.",
      },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        code: "FILE_TOO_LARGE",
        error: "Image must be smaller than 5 MB.",
      },
      { status: 413 }
    );
  }

  const rawBuffer = Buffer.from(await file.arrayBuffer());
  if (!hasValidImageMagicBytes(rawBuffer)) {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_IMAGE_SIGNATURE",
        error: "Uploaded file is not a valid JPEG, PNG, or WebP image.",
      },
      { status: 400 }
    );
  }

  let sanitizedBuffer: Buffer;
  try {
    sanitizedBuffer = await stripExifAndNormalizeImage(rawBuffer);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "IMAGE_PROCESSING_FAILED",
        error: "Unable to process uploaded image. Please try another photograph.",
      },
      { status: 400 }
    );
  }

  const storage = getFirebaseAdminStorage();
  if (!storage) {
    return NextResponse.json(
      {
        ok: false,
        code: "STORAGE_UNCONFIGURED",
        error:
          "Private photo storage is not connected in this environment yet. You may still submit your report without a photograph.",
      },
      { status: 503 }
    );
  }

  const photoId = makePhotoId();
  const storagePath = `engagement-uploads/private/${photoId}.webp`;

  try {
    const bucket = storage.bucket();
    await bucket.file(storagePath).save(sanitizedBuffer, {
      contentType: "image/webp",
      resumable: false,
      metadata: {
        cacheControl: "private, no-store",
        metadata: {
          photoId,
          exifStripped: "true",
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  } catch {
    console.error(`[VYOMWAY Engagement Photo] Storage write failed for ${photoId}`);
    return NextResponse.json(
      {
        ok: false,
        code: "STORAGE_WRITE_FAILED",
        error: "Could not store photograph right now. Please retry or submit without a photo.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      photoId,
      exifStripped: true,
      sizeBytes: sanitizedBuffer.length,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}

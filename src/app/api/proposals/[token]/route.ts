import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";
import {
  resolvedProposalEnvelopeSchema,
  type ResolvedProposalEnvelope,
} from "@/lib/proposal-schema";
import {
  checkDistributedRateLimit,
  extractClientIp,
} from "@/lib/rate-limit";

const COLLECTION = "workbenchDeveloperProposals";
const SCRYPT_KEYLEN = 32;
const PHOTO_GRANT_TTL_SECONDS = 3600;

export function verifyProposalPasscode(
  passcode: string,
  storedHash: string
): boolean {
  const clean = passcode.trim();
  if (!clean || !storedHash) return false;

  if (storedHash.startsWith("scrypt$")) {
    const parts = storedHash.split("$");
    if (parts.length !== 3) return false;
    const [, salt, expectedHex] = parts;
    const derived = crypto.scryptSync(clean, salt, SCRYPT_KEYLEN);
    const expected = Buffer.from(expectedHex, "hex");
    return (
      derived.length === expected.length &&
      crypto.timingSafeEqual(derived, expected)
    );
  }

  // Legacy SHA-256 fallback
  const expectedLegacy = crypto
    .createHash("sha256")
    .update(`vyomway-dev-proposal:${clean}`)
    .digest("hex");
  const a = Buffer.from(storedHash, "utf8");
  const b = Buffer.from(expectedLegacy, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function getPhotoSigningSecret(accessToken: string): string {
  const serverSecret =
    process.env.UCI_REVALIDATE_SECRET?.trim() ||
    process.env.UCI_PUBLIC_API_KEY?.trim() ||
    process.env.FIREBASE_CLIENT_EMAIL?.trim() ||
    "vyomway-proposal-photo-fallback";
  return `${serverSecret}:${accessToken}`;
}

export function signVyomwayPhotoGrant(params: {
  proposalId: string;
  accessToken: string;
  photoId: string;
  expiresEpochSec: number;
}): string {
  return crypto
    .createHmac("sha256", getPhotoSigningSecret(params.accessToken))
    .update(`${params.proposalId}|${params.photoId}|${params.expiresEpochSec}`)
    .digest("hex");
}

export function verifyVyomwayPhotoGrant(params: {
  proposalId: string;
  accessToken: string;
  photoId: string;
  expiresEpochSec: number;
  signature: string;
  nowEpochSec?: number;
}): boolean {
  const now = params.nowEpochSec ?? Math.floor(Date.now() / 1000);
  if (!Number.isFinite(params.expiresEpochSec) || params.expiresEpochSec < now) {
    return false;
  }
  if (!/^[a-f0-9]{64}$/i.test(params.signature)) return false;
  const expected = signVyomwayPhotoGrant({
    proposalId: params.proposalId,
    accessToken: params.accessToken,
    photoId: params.photoId,
    expiresEpochSec: params.expiresEpochSec,
  });
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(params.signature, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function hydrateSignedPhotoUrls(
  proposal: ResolvedProposalEnvelope,
  accessToken: string
): ResolvedProposalEnvelope {
  const exp = Math.floor(Date.now() / 1000) + PHOTO_GRANT_TTL_SECONDS;
  const s = proposal.sanitizedSnapshot;

  const verifiedSitePhotographs = (s.verifiedSitePhotographs ?? []).map((ph) => {
    if (ph.photoId && ph.storagePath) {
      const sig = signVyomwayPhotoGrant({
        proposalId: proposal.id,
        accessToken,
        photoId: ph.photoId,
        expiresEpochSec: exp,
      });
      return {
        ...ph,
        // Never leak raw storagePath to browser once converted to signed proxy URL
        storagePath: undefined,
        url: `/api/proposals/${encodeURIComponent(accessToken)}/photo?photoId=${encodeURIComponent(ph.photoId)}&exp=${exp}&sig=${sig}`,
      };
    }
    return { ...ph, storagePath: undefined };
  });

  const visualRefs = (s.preliminaryVisualisation?.visualRefs ?? []).map((v) => {
    if (v.photoId && v.storagePath) {
      const sig = signVyomwayPhotoGrant({
        proposalId: proposal.id,
        accessToken,
        photoId: v.photoId,
        expiresEpochSec: exp,
      });
      return {
        ...v,
        storagePath: undefined,
        url: `/api/proposals/${encodeURIComponent(accessToken)}/photo?photoId=${encodeURIComponent(v.photoId)}&exp=${exp}&sig=${sig}`,
      };
    }
    return { ...v, storagePath: undefined };
  });

  return {
    ...proposal,
    sanitizedSnapshot: {
      ...s,
      verifiedSitePhotographs,
      preliminaryVisualisation: s.preliminaryVisualisation
        ? { ...s.preliminaryVisualisation, visualRefs }
        : undefined,
    },
  };
}

/**
 * Server-side controlled resolver for private developer proposals.
 * - Enforces distributed passcode rate limiting (5 attempts / IP+token / 15 min -> 429).
 * - Supports salted scrypt & legacy SHA-256 constant-time passcode verification.
 * - Hydrates Firebase Storage site photographs into short-lived HMAC-signed proxy URLs.
 */
async function resolveProposal(
  request: NextRequest,
  token: string,
  passcode?: string
) {
  if (!token || !/^[a-f0-9]{32,128}$/i.test(token)) {
    return { status: 404, body: { error: "Private proposal link not found." } };
  }

  // Rate limit passcode attempts BEFORE hitting upstream or DB
  if (passcode !== undefined) {
    const clientIp = extractClientIp(request);
    const rate = await checkDistributedRateLimit(
      `proposal_passcode_${token.slice(0, 12)}`,
      clientIp,
      5,
      900
    );
    if (!rate.allowed) {
      return {
        status: 429,
        body: {
          passcodeRequired: true,
          error:
            "Too many passcode attempts from this connection. Please wait 15 minutes or contact enquiry@vyomway.com.",
        },
      };
    }
  }

  const uciBase = process.env.UCI_PUBLIC_API_BASE_URL?.trim().replace(/\/$/, "");
  if (uciBase) {
    try {
      const res = await fetch(
        `${uciBase}/api/workbench/proposals/${encodeURIComponent(token)}`,
        {
          method: passcode ? "POST" : "GET",
          headers: passcode ? { "Content-Type": "application/json" } : undefined,
          body: passcode ? JSON.stringify({ passcode }) : undefined,
          cache: "no-store",
        }
      );
      const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok) {
        return { status: res.status, body: json };
      }
      const validated = resolvedProposalEnvelopeSchema.safeParse(json.proposal);
      if (!validated.success) {
        return {
          status: 502,
          body: { error: "Proposal payload failed strict allow-list validation." },
        };
      }
      return {
        status: 200,
        body: { proposal: hydrateSignedPhotoUrls(validated.data, token) },
      };
    } catch {
      return {
        status: 503,
        body: { error: "Proposal service is temporarily unreachable." },
      };
    }
  }

  const db = getFirebaseAdminDb();
  if (!db) {
    return {
      status: 503,
      body: { error: "Private proposal service is not configured." },
    };
  }

  const snap = await db
    .collection(COLLECTION)
    .where("accessToken", "==", token)
    .limit(1)
    .get();

  if (snap.empty) {
    return { status: 404, body: { error: "Private proposal link not found." } };
  }

  const docSnap = snap.docs[0];
  const record = docSnap.data() as Record<string, unknown>;

  if (record.revoked === true) {
    return {
      status: 403,
      body: {
        error:
          "This private VYOMWAY developer proposal link has been revoked by the issuer.",
      },
    };
  }

  if (
    typeof record.expiresAt === "string" &&
    new Date(record.expiresAt).getTime() < Date.now()
  ) {
    return {
      status: 410,
      body: {
        error:
          "This private VYOMWAY developer proposal link has expired. Please contact enquiry@vyomway.com for a refreshed link.",
      },
    };
  }

  if (typeof record.passcodeHash === "string" && record.passcodeHash.length > 0) {
    if (!passcode || !passcode.trim()) {
      return {
        status: 401,
        body: {
          passcodeRequired: true,
          proposalTitle: record.proposalTitle,
          recipientOrganisation: record.recipientOrganisation,
        },
      };
    }
    if (!verifyProposalPasscode(passcode, record.passcodeHash)) {
      return {
        status: 401,
        body: {
          passcodeRequired: true,
          error: "Incorrect passcode.",
        },
      };
    }
  }

  const validated = resolvedProposalEnvelopeSchema.safeParse({
    id: docSnap.id,
    proposalTitle: record.proposalTitle,
    recipientOrganisation: record.recipientOrganisation,
    createdAt: record.createdAt,
    expiresAt: record.expiresAt,
    sanitizedSnapshot: record.sanitizedSnapshot,
  });

  if (!validated.success) {
    return {
      status: 500,
      body: { error: "Stored proposal record failed allow-list verification." },
    };
  }

  await db
    .collection(COLLECTION)
    .doc(docSnap.id)
    .set(
      {
        viewCount: Number(record.viewCount ?? 0) + 1,
        lastViewedAt: new Date().toISOString(),
      },
      { merge: true }
    )
    .catch(() => undefined);

  return {
    status: 200,
    body: { proposal: hydrateSignedPhotoUrls(validated.data, token) },
  };
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const result = await resolveProposal(request, token);
  return NextResponse.json(result.body, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const body = (await request.json().catch(() => ({}))) as { passcode?: string };
  const result = await resolveProposal(request, token, body.passcode ?? "");
  return NextResponse.json(result.body, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}

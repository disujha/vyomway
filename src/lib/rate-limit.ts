import crypto from "node:crypto";
import { getFirebaseAdminDb } from "@/lib/firebase-admin";

export interface RateLimitCheckResult {
  allowed: boolean;
  remaining: number;
  resetAtMs: number;
  backend: "upstash" | "firestore" | "memory";
}

const memoryFallback = new Map<string, { count: number; resetAtMs: number }>();

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function hashIdentifier(raw: string): string {
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 24);
}

async function checkUpstashRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowSeconds: number
): Promise<RateLimitCheckResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", bucketKey],
        ["EXPIRE", bucketKey, windowSeconds, "NX"],
      ]),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const resetAtMs = Date.now() + windowSeconds * 1000;
    return {
      allowed: count <= maxRequests,
      remaining: Math.max(0, maxRequests - count),
      resetAtMs,
      backend: "upstash",
    };
  } catch {
    return null;
  }
}

async function checkFirestoreRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowSeconds: number
): Promise<RateLimitCheckResult | null> {
  const db = getFirebaseAdminDb();
  if (!db) return null;

  const docId = bucketKey.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 120);
  const ref = db.collection("rateLimitBuckets").doc(docId);
  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  try {
    const result = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const data = snap.data() as
        | { count?: number; resetAtMs?: number }
        | undefined;

      if (!snap.exists || !data?.resetAtMs || data.resetAtMs <= now) {
        const resetAtMs = now + windowMs;
        tx.set(ref, {
          count: 1,
          resetAtMs,
          updatedAt: new Date(now).toISOString(),
        });
        return { count: 1, resetAtMs };
      }

      const nextCount = (data.count ?? 0) + 1;
      tx.set(
        ref,
        {
          count: nextCount,
          resetAtMs: data.resetAtMs,
          updatedAt: new Date(now).toISOString(),
        },
        { merge: true }
      );
      return { count: nextCount, resetAtMs: data.resetAtMs };
    });

    return {
      allowed: result.count <= maxRequests,
      remaining: Math.max(0, maxRequests - result.count),
      resetAtMs: result.resetAtMs,
      backend: "firestore",
    };
  } catch {
    return null;
  }
}

/**
 * Distributed sliding/fixed-window rate limiter.
 * Priority: Upstash Redis REST -> Firestore Admin SDK atomic transaction -> in-memory fallback (dev/test).
 */
export async function checkDistributedRateLimit(
  namespace: string,
  identifier: string,
  maxRequests: number,
  windowSeconds: number
): Promise<RateLimitCheckResult> {
  const bucketKey = `rl:${namespace}:${hashIdentifier(identifier)}`;

  const upstash = await checkUpstashRateLimit(
    bucketKey,
    maxRequests,
    windowSeconds
  );
  if (upstash) return upstash;

  const firestore = await checkFirestoreRateLimit(
    bucketKey,
    maxRequests,
    windowSeconds
  );
  if (firestore) return firestore;

  // Fallback for unit tests / local environments without external stores
  const now = Date.now();
  const existing = memoryFallback.get(bucketKey);
  if (!existing || existing.resetAtMs <= now) {
    const resetAtMs = now + windowSeconds * 1000;
    memoryFallback.set(bucketKey, { count: 1, resetAtMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      resetAtMs,
      backend: "memory",
    };
  }
  existing.count += 1;
  memoryFallback.set(bucketKey, existing);
  return {
    allowed: existing.count <= maxRequests,
    remaining: Math.max(0, maxRequests - existing.count),
    resetAtMs: existing.resetAtMs,
    backend: "memory",
  };
}

/**
 * Duplicate-submission suppression (1 request per identical content fingerprint per 10 minutes).
 */
export async function checkDuplicateSubmission(
  namespace: string,
  fingerprintSource: string
): Promise<boolean> {
  const result = await checkDistributedRateLimit(
    `dup:${namespace}`,
    fingerprintSource,
    1,
    600
  );
  return !result.allowed;
}

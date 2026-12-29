import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import crypto from "node:crypto";

const revalidateTagMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock("next/cache", () => ({
  revalidateTag: (...args: unknown[]) => revalidateTagMock(...args),
  revalidatePath: (...args: unknown[]) => revalidatePathMock(...args),
}));

const storedDocs = new Map<string, Record<string, unknown>>();
let simulateDbUnavailable = false;

vi.mock("@/lib/firebase-admin", () => ({
  getFirebaseAdminDb: () => {
    if (simulateDbUnavailable) return null;
    return {
      collection: (col: string) => ({
        doc: (id: string) => ({
          set: async (data: Record<string, unknown>) => {
            storedDocs.set(`${col}/${id}`, data);
          },
        }),
      }),
    };
  },
}));

vi.mock("@/lib/rate-limit", () => ({
  checkDistributedRateLimit: async () => ({ allowed: true, remaining: 10, resetAt: Date.now() + 60_000 }),
  checkDuplicateSubmission: async () => false,
  extractClientIp: () => "198.51.100.42",
}));

vi.mock("@/lib/turnstile", () => ({
  verifyTurnstileToken: async () => ({ ok: true }),
}));

import { POST as revalidatePost } from "@/app/api/revalidate/route";
import { POST as participatePost } from "@/app/api/participate/route";
import sitemap from "@/app/sitemap";

const TEST_SLUG = "test-kashigaon-metro-e2e";

function makeSignedRequest(body: Record<string, unknown>, secret: string, overrideSig?: string) {
  const rawBody = JSON.stringify(body);
  const ts = String(Math.floor(Date.now() / 1000));
  const sig =
    overrideSig ??
    `sha256=${crypto
      .createHmac("sha256", secret)
      .update(`${ts}.${rawBody}`)
      .digest("hex")}`;

  return new Request("https://vyomway.com/api/revalidate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Vyomway-Timestamp": ts,
      "X-Vyomway-Signature": sig,
    },
    body: rawBody,
  });
}

describe("Phase 2 — VyomWay Public Consumer, Revalidation, Participation & Sitemap E2E", () => {
  const envBackup = { ...process.env };

  beforeEach(() => {
    revalidateTagMock.mockClear();
    revalidatePathMock.mockClear();
    storedDocs.clear();
    simulateDbUnavailable = false;
  });

  afterEach(() => {
    process.env = { ...envBackup };
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("POST /api/revalidate fails closed (503) without secret, rejects bad HMAC (401), and expires caches immediately on withdraw", async () => {
    delete process.env.UCI_REVALIDATE_SECRET;
    const unconfRes = await revalidatePost(
      makeSignedRequest(
        {
          eventId: "pub-e2e-1",
          eventType: "publish",
          entityType: "opportunity",
          slug: TEST_SLUG,
          version: 1,
          timestamp: "2026-12-28T12:00:00.000Z",
        },
        "any-secret"
      )
    );
    expect(unconfRes.status).toBe(503);

    process.env.UCI_REVALIDATE_SECRET = "shared-phase2-hmac-secret";

    // Invalid signature -> 401
    const badSigRes = await revalidatePost(
      makeSignedRequest(
        {
          eventId: "pub-e2e-2",
          eventType: "withdraw",
          entityType: "opportunity",
          slug: TEST_SLUG,
          version: 3,
          timestamp: "2026-12-28T12:00:00.000Z",
        },
        "shared-phase2-hmac-secret",
        `sha256=${"f".repeat(64)}`
      )
    );
    expect(badSigRes.status).toBe(401);
    expect(revalidateTagMock).not.toHaveBeenCalled();

    // Valid withdrawal webhook -> 200 with immediate { expire: 0 } invalidation + sitemap/atlas/opportunity paths
    const withdrawRes = await revalidatePost(
      makeSignedRequest(
        {
          eventId: "pub-e2e-3",
          eventType: "withdraw",
          entityType: "opportunity",
          slug: TEST_SLUG,
          version: 3,
          timestamp: "2026-12-28T12:00:00.000Z",
        },
        "shared-phase2-hmac-secret"
      )
    );
    expect(withdrawRes.status).toBe(200);
    const json = await withdrawRes.json();
    expect(json.ok).toBe(true);
    expect(json.revalidatedPaths).toContain(`/opportunities/${TEST_SLUG}`);
    expect(json.revalidatedPaths).toContain("/atlas");
    expect(json.revalidatedPaths).toContain("/sitemap.xml");
    expect(revalidateTagMock).toHaveBeenCalledWith(
      `uci-public-opportunity-${TEST_SLUG}`,
      { expire: 0 }
    );
    expect(revalidateTagMock).toHaveBeenCalledWith("uci-public-atlas", {
      expire: 0,
    });
    expect(revalidatePathMock).toHaveBeenCalledWith(`/opportunities/${TEST_SLUG}`);
    expect(revalidatePathMock).toHaveBeenCalledWith("/sitemap.xml");
  });

  it("POST /api/participate persists private submissions to Firestore Admin SDK and fails honestly (503) when DB is unavailable", async () => {
    const validReq = new Request("https://vyomway.com/api/participate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.42",
      },
      body: JSON.stringify({
        visitorCategory: "housing_society",
        intentType: "permission_for_preliminary_assessment",
        opportunitySlug: TEST_SLUG,
        organisationOrSocietyName: "Test Green Valley CHS",
        contactName: "Anita Kulkarni",
        contactEmail: "anita@testchs.example",
        message: "Our managing committee requests preliminary access study.",
        acknowledgesNonBinding: true,
      }),
    });

    const okRes = await participatePost(validReq);
    expect(okRes.status).toBe(201);
    const okJson = await okRes.json();
    expect(okJson.ok).toBe(true);
    expect(okJson.referenceId).toMatch(/^VW-PART-/);
    expect(storedDocs.size).toBe(1);
    const saved = Array.from(storedDocs.values())[0];
    expect(saved.opportunitySlug).toBe(TEST_SLUG);
    expect(saved.triageStatus).toBe("new");

    // Honest failure when Admin SDK unavailable — never fake success
    simulateDbUnavailable = true;
    const failReq = new Request("https://vyomway.com/api/participate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.43",
      },
      body: JSON.stringify({
        visitorCategory: "resident",
        intentType: "feedback",
        message: "Station footpath is interrupted near west exit.",
        acknowledgesNonBinding: true,
      }),
    });
    const failRes = await participatePost(failReq);
    expect(failRes.status).toBe(503);
    const failJson = await failRes.json();
    expect(failJson.ok).toBe(false);
  });

  it("sitemap() includes published test opportunity and immediately removes it after withdrawal", async () => {
    process.env.UCI_PUBLIC_API_BASE_URL = "https://uci.test";
    process.env.UCI_PUBLIC_API_KEY = "test-key";

    let isPublished = true;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        const opp = {
          entityType: "opportunity",
          slug: TEST_SLUG,
          version: 1,
          publicationStatus: "published",
          publishedAt: "2026-12-28T10:00:00.000Z",
          lastReviewedAt: "2026-12-28T10:00:00.000Z",
          sourceAttribution: [{ title: "Test", publisher: "Test" }],
          disclaimer: "Preliminary proposal for testing only.",
          regionId: "mmr-mira-bhayandar",
          regionName: "Mira Road – Bhayandar",
          title: "Test Opp",
          locationLabel: "Kashigaon",
          location: { lat: 19.27, lng: 72.87 },
          metroStationName: "Kashigaon Metro",
          metroLine: "Line 9",
          stationStatus: "Under construction",
          connectivityProblem: "Highway crossing barrier for pedestrians.",
          verifiedExistingCondition: "Verified at-grade crossing condition.",
          surroundingDevelopmentContext: "Residential societies surrounding station.",
          proposedPreliminarySolution: {
            solutionType: "Skywalk",
            summary: "Elevated pedestrian walkway preliminary concept.",
            isPreliminaryProposal: true,
          },
          beneficiaryCategories: ["Commuters"],
          approvedNamedProperties: [],
          documentedAlternatives: [],
          preliminaryConstraintsAndUnknowns: [],
          projectStatus: "Preliminary proposal",
          featured: true,
          assets: [],
        };

        return new Response(
          JSON.stringify({
            apiVersion: "v1",
            generatedAt: "2026-12-28T10:00:00.000Z",
            regions: [],
            stations: [],
            corridors: [],
            opportunities: isPublished ? [opp] : [],
            precedents: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      })
    );

    const publishedEntries = await sitemap();
    expect(
      publishedEntries.some((e) => e.url.endsWith(`/opportunities/${TEST_SLUG}`))
    ).toBe(true);

    // After withdrawal, upstream API no longer returns the opportunity
    isPublished = false;
    const withdrawnEntries = await sitemap();
    expect(
      withdrawnEntries.some((e) => e.url.endsWith(`/opportunities/${TEST_SLUG}`))
    ).toBe(false);
  });
});

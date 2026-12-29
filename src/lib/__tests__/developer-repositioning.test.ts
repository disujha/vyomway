import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import crypto from "node:crypto";
import { NextRequest } from "next/server";

const proposalDocs = new Map<string, Record<string, unknown>>();
const rateCounts = new Map<string, number>();
const VALID_PNG = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);

vi.mock("@/lib/firebase-admin", () => ({
  getFirebaseAdminDb: () => ({
    collection: () => ({
      where: (field: string, _op: string, val: unknown) => ({
        limit: () => ({
          get: async () => {
            const matched = Array.from(proposalDocs.entries()).filter(
              ([, data]) => data[field] === val
            );
            return {
              empty: matched.length === 0,
              docs: matched.map(([id, data]) => ({
                id,
                data: () => structuredClone(data),
              })),
            };
          },
        }),
      }),
      doc: (id: string) => ({
        set: async (data: Record<string, unknown>, opts?: { merge?: boolean }) => {
          if (opts?.merge && proposalDocs.has(id)) {
            proposalDocs.set(id, { ...proposalDocs.get(id)!, ...data });
          } else {
            proposalDocs.set(id, data);
          }
        },
      }),
    }),
  }),
  getFirebaseAdminStorage: () => ({
    bucket: () => ({
      file: (p: string) => ({
        exists: async () => [p === "site-assessments/opp-1/ph-123456.png"],
        getMetadata: async () => [{ contentType: "image/png" }],
        download: async () => [VALID_PNG],
      }),
    }),
  }),
}));

vi.mock("@/lib/rate-limit", () => ({
  extractClientIp: (req: Request) =>
    req.headers.get("x-forwarded-for") || "127.0.0.1",
  checkDistributedRateLimit: async (
    bucket: string,
    ip: string,
    maxRequests: number
  ) => {
    const key = `${bucket}:${ip}`;
    const next = (rateCounts.get(key) ?? 0) + 1;
    rateCounts.set(key, next);
    return {
      allowed: next <= maxRequests,
      remaining: Math.max(0, maxRequests - next),
      resetAt: Date.now() + 900_000,
    };
  },
}));

import { enquirySchema } from "@/lib/enquiry-schema";
import {
  GET as proposalGet,
  POST as proposalPost,
} from "@/app/api/proposals/[token]/route";
import { GET as proposalPhotoGet } from "@/app/api/proposals/[token]/photo/route";
import robots from "@/app/robots";

function makeScryptHash(passcode: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(passcode, salt, 32).toString("hex");
  return `scrypt$${salt}$${key}`;
}

describe("Developer Website Repositioning — Proposals, Passcode Rate Limits, Photos & SEO", () => {
  const envBackup = { ...process.env };

  beforeEach(() => {
    proposalDocs.clear();
    rateCounts.clear();
    delete process.env.UCI_PUBLIC_API_BASE_URL;
  });

  afterEach(() => {
    process.env = { ...envBackup };
  });

  it("validates the new developer meeting enquiry fields while preserving backward compatibility", () => {
    const devRequest = enquirySchema.safeParse({
      fullName: "Vikram Kulkarni",
      organisation: "Western Commercial Realty",
      designation: "Project Director",
      workEmail: "vikram@westernrealty.example",
      contactNumber: "+91 98200 11223",
      organisationType: "real_estate_developer",
      projectLocation: "Andheri East, Mumbai",
      projectName: "Western Business Park",
      metroStation: "SEEPZ Metro",
      requirementNature: "elevated_walkway_skywalk",
      requestIntent: "paid_feasibility_proposal",
      preferredContactMethod: "video_meeting",
      proposalReferenceId: "prop-123456",
      projectStage: "development_planning",
      description:
        "Evaluating covered walkway vs FOB connectivity between our commercial park and SEEPZ Metro.",
    });
    expect(devRequest.success).toBe(true);

    const legacy = enquirySchema.safeParse({
      fullName: "Neha Desai",
      organisation: "Legacy Dev Ltd",
      designation: "VP Planning",
      workEmail: "neha@legacydev.example",
      contactNumber: "+91 98200 44556",
      organisationType: "township_commercial",
      projectLocation: "Thane",
      projectName: "East Township",
      requirementNature: "metro_connectivity",
      projectStage: "existing_development",
      description: "Exploring preliminary Metro connectivity feasibility.",
    });
    expect(legacy.success).toBe(true);
  });

  it("enforces salted scrypt passcode, 429 rate limiting, signed photo streaming, stripping, revocation & expiry", async () => {
    const token = "b".repeat(48);
    const passcodeHash = makeScryptHash("SEEPZ2026");

    proposalDocs.set("prop-test-1", {
      id: "prop-test-1",
      accessToken: token,
      proposalTitle: "Western Business Park — SEEPZ Metro Connectivity Proposal",
      recipientOrganisation: "Western Commercial Realty",
      createdAt: "2026-12-28T10:00:00.000Z",
      expiresAt: "2027-01-28T10:00:00.000Z",
      revoked: false,
      passcodeHash,
      viewCount: 0,
      sanitizedSnapshot: {
        proposalTitle: "Western Business Park — SEEPZ Metro Connectivity Proposal",
        recipientOrganisation: "Western Commercial Realty",
        developmentName: "Western Business Park",
        metroStationName: "SEEPZ Metro",
        developmentOverview: "Grade-A commercial park along JVLR.",
        existingAccessProblems: ["Unsheltered arterial road crossing"],
        verifiedSitePhotographs: [
          {
            photoId: "ph-123456",
            storagePath: "site-assessments/opp-1/ph-123456.png",
            caption: "Observed JVLR crossing",
            attribution: "VYOMWAY Site Walk",
            capturedDate: "2026-12-28",
            verifiedOnSite: true,
          },
        ],
        alternativeConnectivityConcepts: [
          {
            title: "Option 1 — Covered At-Grade Link",
            summary: "Shaded footpath upgrade.",
          },
        ],
        internalAnalystNotes: "PRIVATE_INTERNAL_NOTE_LEAK",
        confidentialMarginBreakdown: "CONFIDENTIAL_FEE_LEAK",
        privateDeveloperPhone: "+91-9999999999",
      },
    });

    // Invalid token format -> 404
    expect(
      (
        await proposalGet(new NextRequest("https://vyomway.com/api/proposals/short"), {
          params: Promise.resolve({ token: "short" }),
        })
      ).status
    ).toBe(404);

    // Brute-force IP hits 429 after 5 attempts
    for (let i = 0; i < 5; i++) {
      const bad = await proposalPost(
        new NextRequest(`https://vyomway.com/api/proposals/${token}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": "203.0.113.99",
          },
          body: JSON.stringify({ passcode: "WRONG000" }),
        }),
        { params: Promise.resolve({ token }) }
      );
      expect(bad.status).toBe(401);
    }
    const throttled = await proposalPost(
      new NextRequest(`https://vyomway.com/api/proposals/${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.99",
        },
        body: JSON.stringify({ passcode: "SEEPZ2026" }),
      }),
      { params: Promise.resolve({ token }) }
    );
    expect(throttled.status).toBe(429);

    // Legitimate IP unlocks with salted scrypt passcode -> 200 + signed photo URL + zero leaked notes/storagePath
    const okRes = await proposalPost(
      new NextRequest(`https://vyomway.com/api/proposals/${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "198.51.100.88",
        },
        body: JSON.stringify({ passcode: "SEEPZ2026" }),
      }),
      { params: Promise.resolve({ token }) }
    );
    expect(okRes.status).toBe(200);
    const json = await okRes.json();
    const text = JSON.stringify(json);
    expect(text).not.toContain("PRIVATE_INTERNAL_NOTE_LEAK");
    expect(text).not.toContain("CONFIDENTIAL_FEE_LEAK");
    expect(text).not.toContain("+91-9999999999");
    expect(text).not.toContain("site-assessments/");
    const signedUrl: string =
      json.proposal.sanitizedSnapshot.verifiedSitePhotographs[0].url;
    expect(signedUrl).toContain(`/api/proposals/${token}/photo?`);

    // Secure photo proxy: missing sig -> 401; valid sig -> 200 PNG
    expect(
      (
        await proposalPhotoGet(
          new NextRequest(
            `https://vyomway.com/api/proposals/${token}/photo?photoId=ph-123456`
          ),
          { params: Promise.resolve({ token }) }
        )
      ).status
    ).toBe(401);

    const imgRes = await proposalPhotoGet(
      new NextRequest(`https://vyomway.com${signedUrl}`),
      { params: Promise.resolve({ token }) }
    );
    expect(imgRes.status).toBe(200);
    expect(imgRes.headers.get("Content-Type")).toBe("image/png");

    // Revoked -> 403 on both proposal & photo
    proposalDocs.get("prop-test-1")!.revoked = true;
    expect(
      (
        await proposalPhotoGet(new NextRequest(`https://vyomway.com${signedUrl}`), {
          params: Promise.resolve({ token }),
        })
      ).status
    ).toBe(403);

    // Expired -> 410
    proposalDocs.get("prop-test-1")!.revoked = false;
    proposalDocs.get("prop-test-1")!.expiresAt = "2020-01-01T00:00:00.000Z";
    expect(
      (
        await proposalGet(
          new NextRequest(`https://vyomway.com/api/proposals/${token}`),
          { params: Promise.resolve({ token }) }
        )
      ).status
    ).toBe(410);
  });

  it("blocks search crawlers from /proposal/ and /api/ via robots.ts", () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rules.disallow).toContain("/proposal/");
    expect(rules.disallow).toContain("/api/");
  });
});

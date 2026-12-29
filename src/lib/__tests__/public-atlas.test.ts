import { describe, it, expect, beforeEach, afterEach } from "vitest";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fetchFromUciPublicApi } from "@/lib/public-api/client";
import {
  publicOpportunityDetailEnvelopeSchema,
  publicStationDetailEnvelopeSchema,
} from "@/lib/public-api/schemas";
import {
  resolveRevalidationTargets,
  verifyRevalidationSignature,
} from "@/app/api/revalidate/route";
import { participationSubmissionSchema } from "@/lib/participation-schema";
import { POST as participatePost } from "@/app/api/participate/route";
import { POST as enquiriesPost } from "@/app/api/enquiries/route";

const SAMPLE_PUBLISHED_OPP = {
  entityType: "opportunity",
  slug: "kashigaon-metro-west-link",
  version: 1,
  publicationStatus: "published",
  publishedAt: "2026-12-28T10:00:00.000Z",
  lastReviewedAt: "2026-12-28T10:00:00.000Z",
  sourceAttribution: [
    {
      title: "OpenStreetMap",
      publisher: "OSM Contributors",
      licence: "ODbL 1.0",
    },
  ],
  disclaimer:
    "Preliminary connectivity proposal subject to site survey, engineering design, and statutory approvals.",
  regionId: "mmr-mira-bhayandar",
  regionName: "Mira Road – Bhayandar",
  title: "Kashigaon Metro West Pedestrian Link",
  locationLabel: "Kashigaon, Mira-Bhayandar",
  location: { lat: 19.275, lng: 72.878 },
  stationSlug: "kashigaon-metro",
  metroStationName: "Kashigaon Metro",
  metroLine: "Mumbai Metro Line 9",
  stationStatus: "Operational",
  connectivityProblem:
    "Residents face an unsafe arterial highway crossing to reach the station.",
  verifiedExistingCondition:
    "Intermittent footpaths and a high-speed arterial road without an existing covered span.",
  surroundingDevelopmentContext:
    "High-density residential housing societies within 800m of the station.",
  proposedPreliminarySolution: {
    solutionType: "Covered Elevated Walkway",
    summary:
      "Preliminary grade-separated covered pedestrian walkway with accessible vertical cores.",
    isPreliminaryProposal: true,
  },
  beneficiaryCategories: ["Housing societies", "Daily Metro commuters"],
  approvedNamedProperties: [],
  documentedAlternatives: [
    {
      option: "At-grade signalised crossing",
      summary: "Lower initial cost, subject to arterial traffic safety review.",
    },
  ],
  preliminaryConstraintsAndUnknowns: [
    "Topographic and utility clearance survey required",
  ],
  projectStatus: "Preliminary proposal",
  featured: true,
  assets: [],
};

describe("1. Public API Integration & Sanitization", () => {
  const originalBase = process.env.UCI_PUBLIC_API_BASE_URL;

  beforeEach(() => {
    process.env.UCI_PUBLIC_API_BASE_URL = "https://uci.internal.test";
  });

  afterEach(() => {
    if (originalBase === undefined) {
      delete process.env.UCI_PUBLIC_API_BASE_URL;
    } else {
      process.env.UCI_PUBLIC_API_BASE_URL = originalBase;
    }
  });

  it("validates published opportunity responses and strips any internal UCI fields", async () => {
    const mockFetch = async () =>
      new Response(
        JSON.stringify({
          apiVersion: "v1",
          opportunity: {
            ...SAMPLE_PUBLISHED_OPP,
            leadScores: { combinedBdPriority: 92 },
            outreachStage: "First outreach",
            consortiumFundingStrategy: "Secret",
            privateContactDetails: "9999999999",
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );

    const res = await fetchFromUciPublicApi(
      "/api/public/v1/opportunities/kashigaon-metro-west-link",
      publicOpportunityDetailEnvelopeSchema,
      { tags: ["test"], fetchImpl: mockFetch as typeof fetch }
    );

    expect(res.status).toBe("ok");
    if (res.status === "ok") {
      expect(res.data.opportunity.slug).toBe("kashigaon-metro-west-link");
      expect("leadScores" in res.data.opportunity).toBe(false);
      expect("outreachStage" in res.data.opportunity).toBe(false);
      expect("consortiumFundingStrategy" in res.data.opportunity).toBe(false);
      expect("privateContactDetails" in res.data.opportunity).toBe(false);
    }
  });

  it("rejects draft or withdrawn records returned by upstream API", async () => {
    const mockDraftFetch = async () =>
      new Response(
        JSON.stringify({
          apiVersion: "v1",
          opportunity: { ...SAMPLE_PUBLISHED_OPP, publicationStatus: "draft" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );

    const res = await fetchFromUciPublicApi(
      "/api/public/v1/opportunities/draft-record",
      publicOpportunityDetailEnvelopeSchema,
      { tags: ["test"], fetchImpl: mockDraftFetch as typeof fetch }
    );
    expect(res.status).toBe("unavailable");
  });

  it("returns not_found cleanly on 404 for unknown or withdrawn slugs", async () => {
    const mock404 = async () =>
      new Response(JSON.stringify({ error: "Not found" }), { status: 404 });

    const res = await fetchFromUciPublicApi(
      "/api/public/v1/stations/does-not-exist",
      publicStationDetailEnvelopeSchema,
      { tags: ["test"], fetchImpl: mock404 as typeof fetch }
    );
    expect(res.status).toBe("not_found");
  });

  it("returns unconfigured honestly without fabricating data when UCI_PUBLIC_API_BASE_URL is unset", async () => {
    delete process.env.UCI_PUBLIC_API_BASE_URL;
    const res = await fetchFromUciPublicApi(
      "/api/public/v1/opportunities/any",
      publicOpportunityDetailEnvelopeSchema,
      { tags: ["test"] }
    );
    expect(res.status).toBe("unconfigured");
  });
});

describe("2. Signed Revalidation Webhook Security & Withdrawal Targets", () => {
  const secret = "super-test-revalidate-secret-2026";

  it("accepts a valid HMAC-SHA256 signature and rejects tampered or stale signatures", () => {
    const rawBody = JSON.stringify({
      eventId: "pub-abc12345",
      eventType: "withdraw",
      entityType: "opportunity",
      slug: "kashigaon-metro-west-link",
      version: 2,
      timestamp: "2026-12-28T12:00:00.000Z",
    });
    const now = 1_798_400_000;
    const ts = String(now);
    const validSig = `sha256=${crypto
      .createHmac("sha256", secret)
      .update(`${ts}.${rawBody}`)
      .digest("hex")}`;

    expect(
      verifyRevalidationSignature(rawBody, ts, validSig, secret, now).valid
    ).toBe(true);

    // Tampered signature rejected
    expect(
      verifyRevalidationSignature(
        rawBody,
        ts,
        "sha256=" + "0".repeat(64),
        secret,
        now
      ).valid
    ).toBe(false);

    // Expired timestamp (>5 min) rejected
    expect(
      verifyRevalidationSignature(rawBody, String(now - 600), validSig, secret, now)
        .valid
    ).toBe(false);
  });

  it("resolves exact allowlisted paths and tags on withdrawal without arbitrary paths", () => {
    const targets = resolveRevalidationTargets({
      eventId: "pub-withdraw-1",
      eventType: "withdraw",
      entityType: "opportunity",
      slug: "kashigaon-metro-west-link",
      version: 3,
      timestamp: "2026-12-28T12:00:00.000Z",
    });

    expect(targets.paths).toContain("/opportunities/kashigaon-metro-west-link");
    expect(targets.paths).toContain("/opportunities");
    expect(targets.paths).toContain("/atlas");
    expect(targets.paths).toContain("/sitemap.xml");
    expect(targets.tags).toContain("uci-public-opportunity-kashigaon-metro-west-link");
  });
});

describe("3. Public Participation Validation & Spam Controls", () => {
  it("allows residents to submit general feedback without organisation or personal contact details", () => {
    const res = participationSubmissionSchema.safeParse({
      visitorCategory: "resident",
      intentType: "feedback",
      stationSlug: "kashigaon-metro",
      message: "Crossing the highway from the west side during monsoon is unsafe.",
      acknowledgesNonBinding: true,
    });
    expect(res.success).toBe(true);
  });

  it("requires society name, representative name, and official contact for housing societies", () => {
    const bad = participationSubmissionSchema.safeParse({
      visitorCategory: "housing_society",
      intentType: "permission_for_preliminary_assessment",
      message: "Our society committee would like an introductory briefing.",
      acknowledgesNonBinding: true,
    });
    expect(bad.success).toBe(false);

    const good = participationSubmissionSchema.safeParse({
      visitorCategory: "housing_society",
      intentType: "permission_for_preliminary_assessment",
      organisationOrSocietyName: "Sunrise Heights CHS Ltd.",
      contactName: "Meera Deshmukh",
      contactEmail: "committee@sunrisechs.example",
      message: "Our society committee would like an introductory briefing.",
      acknowledgesNonBinding: true,
    });
    expect(good.success).toBe(true);
  });

  it("silently discards honeypot spam submissions without hitting Firestore on /api/participate and /api/enquiries", async () => {
    const spamPartReq = new Request("https://vyomway.com/api/participate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.10" },
      body: JSON.stringify({
        visitorCategory: "resident",
        intentType: "feedback",
        message: "Buy cheap links now",
        acknowledgesNonBinding: true,
        website: "https://spam-bot.invalid",
      }),
    });
    const partRes = await participatePost(spamPartReq);
    expect(partRes.status).toBe(200);
    const partJson = await partRes.json();
    expect(partJson.ok).toBe(true);
    expect(partJson.referenceId).toMatch(/^VW-PART-/);

    const spamEnqReq = new Request("https://vyomway.com/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.11" },
      body: JSON.stringify({
        fullName: "Bot",
        website: "https://spam-bot.invalid",
      }),
    });
    const enqRes = await enquiriesPost(spamEnqReq);
    expect(enqRes.status).toBe(200);
  });

  it("rejects oversized payloads with HTTP 413", async () => {
    const hugeReq = new Request("https://vyomway.com/api/participate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "a".repeat(40_000) }),
    });
    const res = await participatePost(hugeReq);
    expect(res.status).toBe(413);
  });
});

describe("4. Browser Bundle Secret Isolation", () => {
  it("never references server-only secret environment variables in client components", () => {
    const secretNames = [
      "FIREBASE_PRIVATE_KEY",
      "FIREBASE_CLIENT_EMAIL",
      "UCI_PUBLIC_API_KEY",
      "UCI_REVALIDATE_SECRET",
      "RESEND_API_KEY",
      "TURNSTILE_SECRET_KEY",
      "UPSTASH_REDIS_REST_TOKEN",
    ];

    function walk(dir: string): string[] {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...walk(full));
        else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
          out.push(full);
        }
      }
      return out;
    }

    const srcRoot = path.resolve(process.cwd(), "src");
    const files = walk(srcRoot);

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const isClientFile = content.trimStart().startsWith('"use client"');
      if (!isClientFile) continue;
      for (const secret of secretNames) {
        expect(content).not.toContain(secret);
      }
    }
  });
});

import { describe, it, expect, beforeEach, vi } from "vitest";
import sharp from "sharp";

// In-memory transactional Firestore & Storage harness for full public engagement E2E tests
const store = new Map<string, Record<string, unknown>>();
const bucketFiles = new Map<string, Buffer>();
const rateCounters = new Map<string, number>();

function makeDocRef(collection: string, id: string) {
  const key = `${collection}/${id}`;
  return {
    id,
    key,
    get: async () => ({
      exists: store.has(key),
      id,
      data: () => (store.has(key) ? structuredClone(store.get(key)!) : undefined),
    }),
    set: async (data: Record<string, unknown>, opts?: { merge?: boolean }) => {
      if (opts?.merge && store.has(key)) {
        store.set(key, { ...store.get(key)!, ...structuredClone(data) });
      } else {
        store.set(key, structuredClone(data));
      }
    },
  };
}

let txLock = Promise.resolve();

vi.mock("@/lib/firebase-admin", () => ({
  getFirebaseAdminDb: () => ({
    collection: (col: string) => ({
      doc: (id: string) => makeDocRef(col, id),
      where: (field: string, _op: string, value: unknown) => {
        const filters: Array<[string, unknown]> = [[field, value]];
        const chain = {
          where: (f2: string, _op2: string, v2: unknown) => {
            filters.push([f2, v2]);
            return chain;
          },
          limit: () => ({
            get: async () => {
              const matched = Array.from(store.entries())
                .filter(([k, d]) => {
                  if (!k.startsWith(`${col}/`)) return false;
                  return filters.every(([f, v]) => d[f] === v);
                })
                .map(([k, d]) => ({
                  id: k.split("/")[1],
                  data: () => structuredClone(d),
                }));
              return { empty: matched.length === 0, docs: matched };
            },
          }),
        };
        return chain;
      },
    }),
    runTransaction: async <T>(
      fn: (tx: {
        get: (ref: ReturnType<typeof makeDocRef>) => Promise<unknown>;
        set: (
          ref: ReturnType<typeof makeDocRef>,
          data: Record<string, unknown>,
          opts?: { merge?: boolean }
        ) => void;
      }) => Promise<T>
    ): Promise<T> => {
      // Serialize concurrent transactions atomically like Firestore optimistic concurrency
      let release!: () => void;
      const prev = txLock;
      txLock = new Promise<void>((r) => {
        release = r;
      });
      await prev;
      try {
        const pending: Array<() => Promise<void>> = [];
        const tx = {
          get: (ref: ReturnType<typeof makeDocRef>) => ref.get(),
          set: (
            ref: ReturnType<typeof makeDocRef>,
            data: Record<string, unknown>,
            opts?: { merge?: boolean }
          ) => {
            pending.push(() => ref.set(data, opts));
          },
        };
        const out = await fn(tx);
        for (const op of pending) await op();
        return out;
      } finally {
        release();
      }
    },
  }),
  getFirebaseAdminStorage: () => ({
    bucket: () => ({
      file: (p: string) => ({
        save: async (buf: Buffer) => {
          bucketFiles.set(p, Buffer.from(buf));
        },
        exists: async () => [bucketFiles.has(p)],
        download: async () => [bucketFiles.get(p)!],
      }),
    }),
  }),
}));

vi.mock("@/lib/rate-limit", () => ({
  extractClientIp: (req: Request) =>
    req.headers.get("x-forwarded-for") || "198.51.100.10",
  hashIdentifier: (raw: string) => raw.slice(0, 16),
  checkDistributedRateLimit: async (
    ns: string,
    id: string,
    max: number
  ) => {
    const key = `${ns}:${id}`;
    const next = (rateCounters.get(key) ?? 0) + 1;
    rateCounters.set(key, next);
    return {
      allowed: next <= max,
      remaining: Math.max(0, max - next),
      resetAtMs: Date.now() + 900_000,
      backend: "memory" as const,
    };
  },
  checkDuplicateSubmission: async (ns: string, fp: string) => {
    const key = `dup:${ns}:${fp}`;
    const next = (rateCounters.get(key) ?? 0) + 1;
    rateCounters.set(key, next);
    return next > 1;
  },
}));

vi.mock("@/lib/turnstile", () => ({
  verifyTurnstileToken: async () => ({ ok: true }),
}));

import { GET as engagementGet } from "@/app/api/engagement/[projectId]/route";
import {
  POST as supportPost,
  DELETE as supportDelete,
} from "@/app/api/engagement/[projectId]/support/route";
import { POST as suggestionPost } from "@/app/api/engagement/[projectId]/suggestions/route";
import { POST as reportPost } from "@/app/api/engagement/reports/route";
import { POST as leadPost } from "@/app/api/engagement/[projectId]/leads/route";
import { POST as photoPost } from "@/app/api/engagement/photos/route";
import { GET as photoGet } from "@/app/api/engagement/photos/[photoId]/route";
import { POST as abusePost } from "@/app/api/engagement/comments/[commentId]/report-abuse/route";

function extractSetCookiePair(res: Response): string {
  const sc = res.headers.get("set-cookie") || "";
  return sc.split(";")[0] || "";
}

describe("VYOMWAY Community Participation & Project Engagement System", () => {
  beforeEach(() => {
    store.clear();
    bucketFiles.clear();
    rateCounters.clear();
  });

  it("registers support atomically, prevents duplicate inflation, allows withdrawal, and handles concurrent supporters safely", async () => {
    // 1. Visitor A supports Kashigaon Metro
    const first = await supportPost(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/support", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "198.51.100.1" },
        body: JSON.stringify({ stationId: "kashigaon-metro" }),
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(first.status).toBe(201);
    const firstJson = await first.json();
    expect(firstJson.supportCount).toBe(1);
    const cookieA = extractSetCookiePair(first);
    expect(cookieA).toContain("vyomway_pid=");

    // 2. Same visitor cannot repeatedly inflate support count
    const repeat = await supportPost(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          cookie: cookieA,
          "x-forwarded-for": "198.51.100.1",
        },
        body: JSON.stringify({ stationId: "kashigaon-metro" }),
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(repeat.status).toBe(200);
    const repeatJson = await repeat.json();
    expect(repeatJson.alreadySupported).toBe(true);
    expect(repeatJson.supportCount).toBe(1);

    // 3. Five concurrent distinct visitors support simultaneously -> atomic total = 6
    const concurrent = await Promise.all(
      [2, 3, 4, 5, 6].map((n) =>
        supportPost(
          new Request("https://vyomway.com/api/engagement/kashigaon-metro/support", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-forwarded-for": `198.51.100.${n}`,
            },
            body: JSON.stringify({ stationId: "kashigaon-metro" }),
          }),
          { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
        )
      )
    );
    for (const r of concurrent) expect(r.status).toBe(201);

    const summaryBeforeWithdraw = await (
      await engagementGet(
        new Request("https://vyomway.com/api/engagement/kashigaon-metro", {
          headers: { cookie: cookieA },
        }),
        { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
      )
    ).json();
    expect(summaryBeforeWithdraw.summary.supportCount).toBe(6);
    expect(summaryBeforeWithdraw.viewerSupported).toBe(true);

    // 4. Visitor A withdraws support -> atomic total decrements to 5
    const del = await supportDelete(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/support", {
        method: "DELETE",
        headers: { cookie: cookieA },
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(del.status).toBe(200);
    const delJson = await del.json();
    expect(delJson.supported).toBe(false);
    expect(delJson.supportCount).toBe(5);

    // 5. Invalid/unpublished project ID rejected with 404
    const badProj = await supportPost(
      new Request("https://vyomway.com/api/engagement/non-existent-station/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      }),
      { params: Promise.resolve({ projectId: "non-existent-station" }) }
    );
    expect(badProj.status).toBe(404);
  });

  it("keeps suggestions private until moderated, strips ALL private PII when approved, and supports abuse flagging", async () => {
    const sugRes = await suggestionPost(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "198.51.100.20" },
        body: JSON.stringify({
          stationId: "kashigaon-metro",
          category: "covered_walkway",
          message: "A shaded walkway along the west exit would protect commuters during monsoon.",
          alternativeRoute: "Align along the north service lane",
          contactName: "Rohan Deshmukh",
          stakeholderCategory: "commuter",
          contactEmail: "rohan.private@example.com",
          contactPhone: "+91 98200 12345",
          publicDisplayConsent: true,
          contactConsent: true,
          acknowledgesPrivacy: true,
        }),
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(sugRes.status).toBe(201);
    const sugJson = await sugRes.json();
    expect(sugJson.moderationStatus).toBe("pending");

    // Pending suggestion MUST NOT appear in public GET
    const beforeApproval = await (
      await engagementGet(
        new Request("https://vyomway.com/api/engagement/kashigaon-metro"),
        { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
      )
    ).json();
    expect(beforeApproval.approvedContributions).toHaveLength(0);

    // Simulate UCI moderator approval
    const storedKey = `publicProjectComments/${sugJson.commentId}`;
    store.set(storedKey, {
      ...store.get(storedKey)!,
      moderationStatus: "approved",
      officialUpdate: "Noted for upcoming Kashigaon site walkthrough.",
    });

    // Public GET now includes sanitized contribution with ZERO PII leaked
    const afterApproval = await (
      await engagementGet(
        new Request("https://vyomway.com/api/engagement/kashigaon-metro"),
        { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
      )
    ).json();
    expect(afterApproval.approvedContributions).toHaveLength(1);
    const pubText = JSON.stringify(afterApproval);
    expect(pubText).toContain("Rohan");
    expect(pubText).not.toContain("Deshmukh");
    expect(pubText).not.toContain("rohan.private@example.com");
    expect(pubText).not.toContain("98200 12345");
    expect(pubText).not.toContain("privateContact");

    // Abuse report endpoint flags approved contribution cleanly
    const abuseRes = await abusePost(
      new Request(
        `https://vyomway.com/api/engagement/comments/${sugJson.commentId}/report-abuse`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: "misleading_or_off_topic" }),
        }
      ),
      { params: Promise.resolve({ commentId: sugJson.commentId }) }
    );
    expect(abuseRes.status).toBe(201);
    expect(store.get(storedKey)!.abuseReportCount).toBe(1);
  });

  it("validates image magic bytes, strips EXIF, restricts unapproved photos (403), and records issue reports & deduplicated developer leads", async () => {
    // 1. Reject spoofed non-image upload
    const badForm = new FormData();
    badForm.append(
      "file",
      new File([Buffer.from("not-an-image-script")], "fake.jpg", {
        type: "image/jpeg",
      })
    );
    const badPhotoRes = await photoPost(
      new Request("https://vyomway.com/api/engagement/photos", {
        method: "POST",
        body: badForm,
      })
    );
    expect(badPhotoRes.status).toBe(400);

    // 2. Upload real JPEG -> converted to EXIF-stripped WebP in private storage
    const realJpeg = await sharp({
      create: { width: 40, height: 30, channels: 3, background: { r: 8, g: 43, b: 85 } },
    })
      .jpeg()
      .toBuffer();

    const goodForm = new FormData();
    goodForm.append("file", new File([new Uint8Array(realJpeg)], "crossing.jpg", { type: "image/jpeg" }));
    const goodPhotoRes = await photoPost(
      new Request("https://vyomway.com/api/engagement/photos", {
        method: "POST",
        body: goodForm,
      })
    );
    expect(goodPhotoRes.status).toBe(201);
    const photoJson = await goodPhotoRes.json();
    expect(photoJson.exifStripped).toBe(true);
    expect(photoJson.photoId).toMatch(/^ENG-PH-/);

    // Unapproved photo MUST return 403 publicly
    const blockedImg = await photoGet(
      new Request(`https://vyomway.com/api/engagement/photos/${photoJson.photoId}`),
      { params: Promise.resolve({ photoId: photoJson.photoId }) }
    );
    expect(blockedImg.status).toBe(403);

    // 3. Submit connectivity issue report referencing uploaded photo
    const rptRes = await reportPost(
      new Request("https://vyomway.com/api/engagement/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: "kashigaon-metro",
          stationId: "kashigaon-metro",
          category: "unsafe_pedestrian_crossing",
          description: "No marked zebra crossing or refuge island on Mira-Bhayandar Road.",
          locationCoordinates: { lat: 19.2777, lng: 72.8802 },
          locationSource: "map_pin",
          photoId: photoJson.photoId,
          acknowledgesPrivacy: true,
        }),
      })
    );
    expect(rptRes.status).toBe(201);
    const rptJson = await rptRes.json();
    expect(rptJson.verificationStatus).toBe("received");

    // 4. Developer lead submission + duplicate lead suppression (409)
    const leadPayload = {
      stationId: "kashigaon-metro",
      name: "Anjali Shah",
      organisation: "Northern Realty Developments",
      designation: "Director - Projects",
      stakeholderCategory: "property_developer",
      email: "anjali@northernrealty.example",
      phone: "+91 98200 77889",
      associatedDevelopment: "Kashigaon Commercial Centre",
      interestCategory: "interested_in_direct_metro_connection",
      message: "Interested in exploring direct elevated access to Kashigaon Metro.",
      consentToContact: true,
      sourcePage: "/stations/kashigaon-metro",
    };

    const lead1 = await leadPost(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload),
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(lead1.status).toBe(201);

    const leadDup = await leadPost(
      new Request("https://vyomway.com/api/engagement/kashigaon-metro/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload),
      }),
      { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
    );
    expect(leadDup.status).toBe(409);

    // Public engagement summary must NEVER expose private developer lead PII
    const pubSummary = await (
      await engagementGet(
        new Request("https://vyomway.com/api/engagement/kashigaon-metro"),
        { params: Promise.resolve({ projectId: "kashigaon-metro" }) }
      )
    ).json();
    expect(JSON.stringify(pubSummary)).not.toContain("anjali@northernrealty.example");
    expect(JSON.stringify(pubSummary)).not.toContain("Northern Realty");
  });
});

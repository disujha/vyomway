import { describe, it, expect } from "vitest";
import {
  EDITORIAL_MUMBAI_STATIONS,
  editorialRecordToPublicStation,
  getApprovedEditorialStations,
} from "@/lib/editorial-stations";
import { publicStationSchema } from "@/lib/public-api/schemas";
import { NAV_ITEMS } from "@/lib/site-config";
import { participationSubmissionSchema } from "@/lib/participation-schema";
import { getStationCaseStudyBySlug } from "@/lib/public-catalog";

describe("VYOMWAY Editorial Redesign — Catalog Governance, Navigation & Moderation", () => {
  it("exposes only founder-approved stations (`published: true`) and withholds unpublished stations", async () => {
    const approved = getApprovedEditorialStations();
    expect(approved.length).toBeGreaterThanOrEqual(6);
    expect(approved.every((s) => s.published)).toBe(true);

    const unpublished = EDITORIAL_MUMBAI_STATIONS.find((s) => !s.published);
    expect(unpublished).toBeDefined();

    if (unpublished) {
      expect(approved.some((s) => s.slug === unpublished.slug)).toBe(false);
      delete process.env.UCI_PUBLIC_API_BASE_URL;
      const resolved = await getStationCaseStudyBySlug(unpublished.slug);
      expect(resolved).toBeNull();
    }
  });

  it("maps every approved editorial station cleanly to the strict publicStationSchema allow-list", () => {
    for (const rec of getApprovedEditorialStations()) {
      const publicObj = editorialRecordToPublicStation(rec);
      const parsed = publicStationSchema.safeParse(publicObj);
      expect(parsed.success).toBe(true);
      expect(publicObj.publicationStatus).toBe("published");
    }
  });

  it("enforces simplified 5-item public navigation with MetroLink and Solutions without internal UCI terminology", () => {
    expect(NAV_ITEMS.map((i) => i.label)).toEqual([
      "MetroLink",
      "Solutions",
      "Connectivity Atlas",
      "For Developers",
      "About",
    ]);
    for (const item of NAV_ITEMS) {
      expect(item.label.toLowerCase()).not.toContain("uci");
    }
  });

  it("accepts optional moderated photo metadata on community reports and rejects disallowed MIME types", () => {
    const valid = participationSubmissionSchema.safeParse({
      visitorCategory: "commuter",
      intentType: "feedback",
      stationSlug: "kashigaon-metro",
      message: "Crossing near the west exit lacks a continuous shaded footpath.",
      photoAttachment: {
        fileName: "west-exit-crossing.jpg",
        mimeType: "image/jpeg",
        sizeBytes: 420_000,
        caption: "Morning crossing congestion",
      },
      acknowledgesNonBinding: true,
    });
    expect(valid.success).toBe(true);

    const badMime = participationSubmissionSchema.safeParse({
      visitorCategory: "commuter",
      intentType: "feedback",
      message: "Crossing near the west exit lacks a continuous shaded footpath.",
      photoAttachment: {
        fileName: "script.svg",
        mimeType: "image/svg+xml",
        sizeBytes: 1200,
      },
      acknowledgesNonBinding: true,
    });
    expect(badMime.success).toBe(false);
  });

  it("never fabricates numeric traffic-reduction estimates on unassessed editorial stations", () => {
    for (const rec of getApprovedEditorialStations()) {
      expect(rec.urbanImpactAssessment).toBeDefined();
      if (rec.urbanImpactAssessment.confidenceTier !== "Survey-backed") {
        expect(
          rec.urbanImpactAssessment.estimatedShortVehicleTripsShifted
        ).toBeNull();
      }
      expect(rec.potentialConnectionBenefits.length).toBeGreaterThanOrEqual(4);
      expect(rec.whoCouldBenefit.length).toBeGreaterThan(5);
      expect(rec.interventionWorthExploring.length).toBeGreaterThan(5);
    }
  });
});

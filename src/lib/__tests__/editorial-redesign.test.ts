import fs from "node:fs";
import path from "node:path";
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
import { VISUAL_ASSET_MANIFEST } from "@/lib/visual-assets";
import { enquirySchema } from "@/lib/enquiry-schema";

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

  it("enforces simplified 4-item primary navigation with grouped Solutions, Opportunities, Who We Work With, and About", () => {
    expect(NAV_ITEMS.map((i) => i.label)).toEqual([
      "Solutions",
      "Opportunities",
      "Who We Work With",
      "About",
    ]);

    const allSubLabels = NAV_ITEMS.flatMap(
      (item) => item.children?.map((c) => c.label) ?? []
    );
    expect(allSubLabels).toEqual([
      "Access Solutions",
      "MetroLink",
      "Engineering Capabilities",
      "Connectivity Atlas",
      "Project Opportunities",
      "For Developers",
      "For Public Authorities",
      "Infrastructure Partners",
      "About VYOMWAY",
      "Our Approach",
    ]);

    for (const item of NAV_ITEMS) {
      expect(item.label.toLowerCase()).not.toContain("uci");
    }
  });

  it("verifies every visual asset in VISUAL_ASSET_MANIFEST exists in public/ and has descriptive alt text", () => {
    expect(VISUAL_ASSET_MANIFEST.length).toBeGreaterThanOrEqual(15);
    for (const entry of VISUAL_ASSET_MANIFEST) {
      const diskPath = path.join(process.cwd(), "public", entry.src);
      expect(fs.existsSync(diskPath), `Missing image asset: ${entry.src}`).toBe(
        true
      );
      expect(entry.alt.length).toBeGreaterThan(25);
    }
  });

  it("validates shared-infrastructure developer enquiry fields while remaining backward-compatible", () => {
    const res = enquirySchema.safeParse({
      fullName: "Rohan Deshmukh",
      organisation: "Apex Urban Developments",
      designation: "Director — Projects",
      workEmail: "rohan@apexurban.example",
      contactNumber: "+91 98200 77889",
      organisationType: "real_estate_developer",
      projectLocation: "Goregaon East, Mumbai",
      projectName: "Apex Enclave",
      metroStation: "Aarey Metro",
      developmentType: "mixed_use",
      projectStage: "development_planning",
      neighbouringPropertiesBenefit: "yes_multiple",
      sharedFundingInterest: "open_to_shared",
      requirementNature: "metro_connectivity",
      description:
        "Exploring a shared elevated metro link benefiting three adjoining plots.",
    });
    expect(res.success).toBe(true);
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

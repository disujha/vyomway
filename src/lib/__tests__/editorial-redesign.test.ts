import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  EDITORIAL_MUMBAI_STATIONS,
  editorialRecordToPublicStation,
  getApprovedEditorialStations,
} from "@/lib/editorial-stations";
import { publicStationSchema } from "@/lib/public-api/schemas";
import { DOWNLOADABLE_RESOURCES, NAV_ITEMS, SITE_CONFIG } from "@/lib/site-config";
import { participationSubmissionSchema } from "@/lib/participation-schema";
import { getStationCaseStudyBySlug } from "@/lib/public-catalog";
import { VISUAL_ASSET_MANIFEST } from "@/lib/visual-assets";
import { enquirySchema } from "@/lib/enquiry-schema";
import { buildStationSummaryPdf } from "@/lib/pdf-generator";

describe("VyomWay Version 2.0 — Catalog Governance, Navigation, Downloads & Contact Routes", () => {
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

  it("maps every approved editorial station cleanly to the strict publicStationSchema allow-list and keeps Station Status separate from Connectivity Assessment Status", () => {
    const allowedStationStatuses = new Set([
      "Operational",
      "Under construction",
      "Planned / approved",
    ]);
    const allowedAssessmentStatuses = new Set([
      "Desktop screening",
      "Field observation",
      "Preliminary assessment",
      "Authority reviewed",
      "Approved / delivered",
    ]);

    for (const rec of getApprovedEditorialStations()) {
      const publicObj = editorialRecordToPublicStation(rec);
      const parsed = publicStationSchema.safeParse(publicObj);
      expect(parsed.success).toBe(true);
      expect(publicObj.publicationStatus).toBe("published");
      expect(allowedStationStatuses.has(rec.stationStatus)).toBe(true);
      expect(allowedAssessmentStatuses.has(rec.connectivityAssessmentStatus)).toBe(true);
      expect(rec.officialStationName.length).toBeGreaterThan(2);
      expect(rec.surroundingDevelopmentClusters.length).toBeGreaterThanOrEqual(2);
      expect(rec.itemsPendingFieldVerification.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("enforces Version 2.0 primary navigation structure (Home, Solutions, How It Works, Opportunities, Who We Work With, About)", () => {
    expect(NAV_ITEMS.map((i) => i.label)).toEqual([
      "Home",
      "Solutions",
      "How It Works",
      "Opportunities",
      "Who We Work With",
      "About",
    ]);

    const allSubLabels = NAV_ITEMS.flatMap(
      (item) => item.children?.map((c) => c.label) ?? []
    );
    expect(allSubLabels).toEqual([
      "Metro Access Solutions",
      "Pedestrian FOBs",
      "Building-Integrated Connections",
      "Covered Pedestrian Walkways",
      "Integrated Urban Connections",
      "Project Development Process",
      "Shared Beneficiary Model",
      "Funding & Lifecycle Management",
      "Connectivity Atlas",
      "Station Assessments",
      "Project Opportunities",
      "Developers & Property Owners",
      "Public Authorities",
      "Housing Societies & Communities",
      "Engineering & EPC Partners",
      "About VyomWay",
      "Company & Governance",
      "MetroLink Engineering Reference",
      "Role Boundaries",
    ]);

    for (const item of NAV_ITEMS) {
      expect(item.label.toLowerCase()).not.toContain("uci");
    }
  });

  it("verifies all three versioned institutional PDF brochures exist and are valid PDF files", () => {
    expect(DOWNLOADABLE_RESOURCES).toHaveLength(3);
    for (const res of DOWNLOADABLE_RESOURCES) {
      const diskPath = path.join(process.cwd(), "public", res.href);
      expect(fs.existsSync(diskPath), `Missing PDF resource: ${res.href}`).toBe(true);
      const buf = fs.readFileSync(diskPath);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
      expect(buf.length).toBeGreaterThan(20_000);
    }
    expect(SITE_CONFIG.founderName).toBe("Sunil Jha");
    expect(SITE_CONFIG.founderEmail).toBe("sunil@vyomway.com");
    expect(SITE_CONFIG.contactEmail).toBe("enquiry@vyomway.com");
    expect(SITE_CONFIG.contactPhone).toBe("+91 85858 10708");
  });

  it("generates a valid on-demand Station Assessment Summary PDF", () => {
    const rec = getApprovedEditorialStations()[0];
    const pdf = buildStationSummaryPdf({
      officialStationName: rec.officialStationName,
      stationName: rec.stationName,
      metroLine: rec.metroLine,
      transitOperator: rec.transitOperator,
      stationStatus: rec.stationStatus,
      connectivityAssessmentStatus: rec.connectivityAssessmentStatus,
      locality: rec.locality,
      coordinatesLabel: `${rec.coordinates.lat.toFixed(5)} deg N, ${rec.coordinates.lng.toFixed(5)} deg E`,
      statusEvidence: rec.statusEvidence,
      surroundingClusters: rec.surroundingDevelopmentClusters,
      observations: rec.observations,
      interventions: rec.possibleInterventions,
      itemsPendingVerification: rec.itemsPendingFieldVerification,
      sources: rec.sources,
      lastReviewedAt: rec.lastReviewedAt,
      disclaimer: rec.disclaimer,
      stationUrl: `https://vyomway.com/stations/${rec.slug}`,
    });
    expect(pdf.subarray(0, 8).toString("ascii")).toBe("%PDF-1.4");
    expect(pdf.toString("ascii")).toContain("%%EOF");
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

  it("validates all three contact entry routes (Project Enquiry, Public Authority Engagement, Technical Partnership) while remaining backward-compatible", () => {
    const projectRes = enquirySchema.safeParse({
      enquiryRoute: "project_enquiry",
      fullName: "Rohan Deshmukh",
      organisation: "Apex Urban Developments",
      designation: "Director — Projects",
      workEmail: "rohan@apexurban.example",
      contactNumber: "+91 98200 77889",
      projectLocation: "Goregaon East, Mumbai",
      metroStation: "Aarey Metro",
      description:
        "Exploring a shared elevated metro link benefiting three adjoining plots.",
      attachmentMetadata: {
        fileName: "site-context.pdf",
        mimeType: "application/pdf",
        sizeBytes: 350_000,
      },
    });
    expect(projectRes.success).toBe(true);

    const authorityRes = enquirySchema.safeParse({
      enquiryRoute: "public_authority",
      authorityEngagementType: "pilot_catchment_assessment",
      fullName: "Anil Kulkarni",
      organisation: "Metropolitan Transit Planning Cell",
      designation: "Deputy Chief Planner",
      organisationType: "government_public_authority",
      workEmail: "planning@agency.example",
      contactNumber: "+91 98201 11223",
      projectLocation: "Thane Ghodbunder Corridor",
      description:
        "Requesting an introductory meeting and pilot catchment assessment discussion.",
    });
    expect(authorityRes.success).toBe(true);

    const partnerRes = enquirySchema.safeParse({
      enquiryRoute: "technical_partnership",
      partnerCapability: "Structural & Bridge Engineering",
      geographicalCoverage: "Mumbai MMR & Maharashtra",
      fullName: "Meera Nair",
      organisation: "Vector Bridge Consultants",
      designation: "Principal Structural Engineer",
      organisationType: "engineering_consultant",
      requirementNature: "engineering_epc_partnership",
      workEmail: "meera@vectorbridge.example",
      contactNumber: "+91 98190 44556",
      projectLocation: "Mumbai MMR & Maharashtra",
      description:
        "20 years experience in steel pedestrian foot overbridges and coastal IRC bridge design.",
    });
    expect(partnerRes.success).toBe(true);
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

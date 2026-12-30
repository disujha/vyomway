import { describe, it, expect } from "vitest";
import {
  ENGINEERING_DOCUMENTS,
  IMPLEMENTATION_WORKFLOW,
  METROLINK_COMPONENTS,
  ML01_MODEL_INFO,
  PRELIMINARY_MATERIAL_SCHEDULE,
  STRUCTURAL_ALTERNATIVES,
  TECHNICAL_DRAWINGS,
} from "@/lib/metrolink-v2-data";

describe("VYOMWAY MetroLink ML-01 — Interactive Engineering Experience V2 Data Integrity", () => {
  it("defines all 21 independently selectable ML-01 components across the 6 assemblies", () => {
    expect(METROLINK_COMPONENTS).toHaveLength(21);
    const ids = new Set(METROLINK_COMPONENTS.map((c) => c.id));
    expect(ids.size).toBe(21);

    const requiredIds = [
      "PRIMARY_GIRDER_LEFT",
      "PRIMARY_GIRDER_RIGHT",
      "CROSS_GIRDERS",
      "PORTAL_FRAMES",
      "SUPPORT_COLUMNS",
      "BEARINGS",
      "CONNECTIONS",
      "DECK_STRUCTURE",
      "DECK_FINISH",
      "HANDRAILS",
      "ROOF_FRAMES",
      "ROOF_PANELS",
      "GUTTERS",
      "DRAINAGE",
      "PERFORATED_PANELS",
      "GLAZING",
      "SIDE_SCREENS",
      "STAIRCASE",
      "LIFT",
      "OPTIONAL_ESCALATOR",
      "LED_FIXTURES",
    ];
    for (const id of requiredIds) {
      expect(ids.has(id)).toBe(true);
    }
    expect(ML01_MODEL_INFO.modelCode).toBe("VYOMWAY MetroLink ML-01");
  });

  it("provides all 7 interactive technical CAD drawing sheets with common reference metadata", () => {
    expect(TECHNICAL_DRAWINGS).toHaveLength(7);
    for (const sheet of TECHNICAL_DRAWINGS) {
      expect(sheet.drawingNumber).toMatch(/^ML01-/);
      expect(sheet.scale).toBe("NOT TO SCALE");
      expect(sheet.units).toContain("Metres");
    }
  });

  it("includes both structural alternatives, 8 preliminary materials, 8 documents, and 8 workflow stages", () => {
    expect(STRUCTURAL_ALTERNATIVES.map((a) => a.id)).toEqual([
      "intermediate",
      "clear-span",
    ]);
    expect(PRELIMINARY_MATERIAL_SCHEDULE).toHaveLength(8);
    expect(ENGINEERING_DOCUMENTS).toHaveLength(8);
    expect(IMPLEMENTATION_WORKFLOW).toHaveLength(8);

    // Ensure no document falsely claims certified construction approval
    for (const doc of ENGINEERING_DOCUMENTS) {
      expect(doc.status).not.toMatch(/approved for construction|certified/i);
    }
  });
});

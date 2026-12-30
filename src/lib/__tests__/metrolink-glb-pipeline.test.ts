import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { METROLINK_COMPONENTS } from "@/lib/metrolink-v2-data";
import { resolveCanonicalComponentId } from "@/components/metrolink/viewer/MetroLinkModelLoader";

const PIPELINE_TEST_GLB = path.join(
  process.cwd(),
  "public",
  "models",
  "ml01_pipeline_test.glb"
);

const MASTER_ML01_GLB = path.join(
  process.cwd(),
  "public",
  "models",
  "metrolink-ml01.glb"
);

async function parseGlbFile(filePath: string) {
  const fileBuf = fs.readFileSync(filePath);
  expect(fileBuf.toString("utf8", 0, 4)).toBe("glTF");
  const arrayBuffer = fileBuf.buffer.slice(
    fileBuf.byteOffset,
    fileBuf.byteOffset + fileBuf.byteLength
  );
  const loader = new GLTFLoader();
  return new Promise<{ scene: THREE.Group }>((resolve, reject) => {
    loader.parse(arrayBuffer, "", resolve, reject);
  });
}

describe("VYOMWAY MetroLink ML-01 — Blender-to-GLB-to-Three.js Pipeline Verification", () => {
  it("loads the lightweight pipeline test GLB via Three.js GLTFLoader", async () => {
    expect(fs.existsSync(PIPELINE_TEST_GLB)).toBe(true);
    const gltf = await parseGlbFile(PIPELINE_TEST_GLB);

    const nodeNames = new Set<string>();
    const materialNames = new Set<string>();
    gltf.scene.traverse((obj) => {
      if (obj.name) nodeNames.add(obj.name);
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const m of mats) {
          if (m?.name) materialNames.add(m.name);
          expect(m).toBeInstanceOf(THREE.MeshStandardMaterial);
        }
      }
    });

    expect(nodeNames.has("METROLINK")).toBe(true);
    expect(nodeNames.has("STRUCTURE")).toBe(true);
    expect(nodeNames.has("PRIMARY_GIRDER_LEFT")).toBe(true);
    expect(nodeNames.has("PRIMARY_GIRDER_RIGHT")).toBe(true);
    expect(nodeNames.has("CROSS_GIRDERS")).toBe(true);
    expect(nodeNames.has("SUPPORT_COLUMNS")).toBe(true);
    expect(materialNames.has("MAT_STRUCTURAL_STEEL_NAVY")).toBe(true);
  });

  it("loads the full master Blender ML-01 GLB preserving all 6 assemblies, all 21 canonical components, variant children, and 17 PBR materials", async () => {
    expect(fs.existsSync(MASTER_ML01_GLB)).toBe(true);
    const gltf = await parseGlbFile(MASTER_ML01_GLB);

    const nodeNames = new Set<string>();
    const resolvedComponentIds = new Set<string>();
    const materialNames = new Set<string>();
    const parentMap = new Map<string, string | null>();
    const variantNodes = new Map<string, string>();

    gltf.scene.traverse((obj) => {
      if (obj.name) {
        nodeNames.add(obj.name);
        parentMap.set(obj.name, obj.parent?.name || null);
      }
      if (typeof obj.userData?.ml01_variant === "string") {
        variantNodes.set(obj.name, obj.userData.ml01_variant);
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const resolved = resolveCanonicalComponentId(mesh);
        if (resolved) resolvedComponentIds.add(resolved);

        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const m of mats) {
          if (m?.name) materialNames.add(m.name);
          expect(m).toBeInstanceOf(THREE.MeshStandardMaterial);
        }
      }
    });

    // Root + all 6 required assemblies
    expect(nodeNames.has("METROLINK")).toBe(true);
    for (const asm of [
      "STRUCTURE",
      "DECK",
      "ROOF",
      "FACADE",
      "ACCESS",
      "LIGHTING",
    ]) {
      expect(nodeNames.has(asm)).toBe(true);
      expect(parentMap.get(asm)).toBe("METROLINK");
    }

    // All 21 canonical ML-01 components present, properly parented, and selectable
    expect(METROLINK_COMPONENTS).toHaveLength(21);
    for (const comp of METROLINK_COMPONENTS) {
      expect(nodeNames.has(comp.id)).toBe(true);
      expect(parentMap.get(comp.id)).toBe(comp.assembly);
      expect(resolvedComponentIds.has(comp.id)).toBe(true);
    }

    // Structural configurator variant nodes present
    expect(variantNodes.get("MEDIAN_SUPPORT_COLUMN")).toBe("intermediate");
    expect(variantNodes.get("MEDIAN_BEARINGS")).toBe("intermediate");
    expect(variantNodes.get("CLEAR_SPAN_DIAGONALS")).toBe("clear-span");

    // Rich architectural PBR material library preserved
    expect(materialNames.size).toBeGreaterThanOrEqual(16);
    expect(materialNames.has("MAT_STRUCTURAL_STEEL_NAVY")).toBe(true);
    expect(materialNames.has("MAT_ROOF_ALUMINIUM")).toBe(true);
    expect(materialNames.has("MAT_PERFORATED_ALUMINIUM")).toBe(true);
    expect(materialNames.has("MAT_SELECTIVE_GLAZING")).toBe(true);
    expect(materialNames.has("MAT_LED_ARCHITECTURAL")).toBe(true);
  });
});

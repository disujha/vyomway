"use client";

import { useEffect, useMemo, useRef, type PointerEvent, type WheelEvent } from "react";
import {
  METROLINK_COMPONENTS,
  type AssemblyGroup,
  type DesignConfig,
  type ViewerMode,
} from "@/lib/metrolink-v2-data";
import type { CameraPreset } from "@/components/metrolink/viewer/MetroLinkCamera";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face3D {
  verts: Vec3[];
  color: string;
  stroke?: string;
  alpha: number;
  componentId: string | null;
  emissive?: boolean;
}

const COMP_MAP = new Map(METROLINK_COMPONENTS.map((c) => [c.id, c]));

const SPAN = 30;
const HALF_SPAN = 15;
const DECK_Y = 6.0;
const INTERNAL_HALF_W = 2.0;
const CLEAR_HALF_W = 1.75;
const HEADROOM = 2.95;

const PRESET_ORBIT: Record<
  CameraPreset,
  { yaw: number; pitch: number; dist: number; target: Vec3 }
> = {
  perspective: { yaw: 0.68, pitch: 0.34, dist: 46, target: { x: 1, y: 6.0, z: 0 } },
  aerial: { yaw: 0.56, pitch: 0.82, dist: 50, target: { x: 1, y: 5.0, z: 0 } },
  side: { yaw: 0.0, pitch: 0.08, dist: 45, target: { x: 0, y: 6.4, z: 0 } },
  end: { yaw: Math.PI / 2 - 0.16, pitch: 0.12, dist: 38, target: { x: 0, y: 6.5, z: 0 } },
};

const MODE_ORBIT: Partial<
  Record<ViewerMode, { yaw: number; pitch: number; dist: number; target: Vec3 }>
> = {
  structure: { yaw: 0.66, pitch: 0.3, dist: 44, target: { x: 0, y: 5.5, z: 0 } },
  exploded: { yaw: 0.72, pitch: 0.4, dist: 54, target: { x: 0, y: 6.6, z: 0 } },
  section: { yaw: 0.6, pitch: 0.28, dist: 38, target: { x: 0, y: 6.4, z: 0 } },
  station: { yaw: 0.52, pitch: 0.32, dist: 38, target: { x: -13.5, y: 6.4, z: 0 } },
  materials: { yaw: 0.74, pitch: 0.3, dist: 38, target: { x: 0, y: 6.8, z: 0 } },
};

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace("#", "");
  const r = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `rgb(${r},${g},${b})`;
}

function pushBox(
  faces: Face3D[],
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  d: number,
  color: string,
  componentId: string | null,
  alpha = 1,
  emissive = false
) {
  const hx = w / 2;
  const hy = h / 2;
  const hz = d / 2;
  const v: Vec3[] = [
    { x: cx - hx, y: cy - hy, z: cz - hz }, // 0
    { x: cx + hx, y: cy - hy, z: cz - hz }, // 1
    { x: cx + hx, y: cy + hy, z: cz - hz }, // 2
    { x: cx - hx, y: cy + hy, z: cz - hz }, // 3
    { x: cx - hx, y: cy - hy, z: cz + hz }, // 4
    { x: cx + hx, y: cy - hy, z: cz + hz }, // 5
    { x: cx + hx, y: cy + hy, z: cz + hz }, // 6
    { x: cx - hx, y: cy + hy, z: cz + hz }, // 7
  ];
  const quads: [number, number, number, number][] = [
    [4, 5, 6, 7], // +Z
    [1, 0, 3, 2], // -Z
    [5, 1, 2, 6], // +X
    [0, 4, 7, 3], // -X
    [3, 7, 6, 2], // +Y
    [0, 1, 5, 4], // -Y
  ];
  for (const [a, b, c, e] of quads) {
    faces.push({
      verts: [v[a], v[b], v[c], v[e]],
      color,
      alpha,
      componentId,
      emissive,
    });
  }
}

function pushQuad(
  faces: Face3D[],
  verts: Vec3[],
  color: string,
  componentId: string | null,
  alpha = 1,
  emissive = false
) {
  faces.push({ verts, color, alpha, componentId, emissive });
}

function pointInPoly(px: number, py: number, pts: { x: number; y: number }[]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export interface MetroLinkSoftware3DStageProps {
  mode: ViewerMode;
  config: DesignConfig;
  cameraPreset: CameraPreset;
  resetSignal: number;
  autoRotate: boolean;
  selectedComponentId: string | null;
  hoveredComponentId: string | null;
  isolatedComponentId: string | null;
  isolatedAssembly: AssemblyGroup | null;
  highlightedMaterialZone: AssemblyGroup | null;
  explodeFactor: number;
  sectionAxis: "transverse" | "longitudinal";
  sectionPosition: number;
  walkthroughProgress: number;
  walkthroughPlaying: boolean;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
  onHoverComponent: (id: string | null) => void;
  onWalkthroughProgressChange: (next: number) => void;
}

/**
 * Full 3D perspective interactive software renderer (HTML5 2D Canvas).
 * Runs natively in every browser, corporate desktop, and restricted WebGL2 webview
 * with 360-degree orbit, zoom, pan, guided walkthrough, animated exploded view,
 * real-time section cutaways, 21-component click picking, and live configurator sync.
 */
export function MetroLinkSoftware3DStage({
  mode,
  config,
  cameraPreset,
  resetSignal,
  autoRotate,
  selectedComponentId,
  hoveredComponentId,
  isolatedComponentId,
  isolatedAssembly,
  highlightedMaterialZone,
  explodeFactor,
  sectionAxis,
  sectionPosition,
  walkthroughProgress,
  walkthroughPlaying,
  reducedMotion,
  onSelectComponent,
  onHoverComponent,
  onWalkthroughProgressChange,
}: MetroLinkSoftware3DStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Camera orbit state kept in refs for smooth 60fps interaction
  const orbitRef = useRef({
    yaw: PRESET_ORBIT.perspective.yaw,
    pitch: PRESET_ORBIT.perspective.pitch,
    dist: PRESET_ORBIT.perspective.dist,
    target: { ...PRESET_ORBIT.perspective.target },
  });
  const desiredOrbitRef = useRef({
    yaw: PRESET_ORBIT.perspective.yaw,
    pitch: PRESET_ORBIT.perspective.pitch,
    dist: PRESET_ORBIT.perspective.dist,
    target: { ...PRESET_ORBIT.perspective.target },
    transitioning: false,
  });

  const dragRef = useRef({
    active: false,
    pan: false,
    moved: false,
    lastX: 0,
    lastY: 0,
  });

  // Hit-testing polygons cached from latest frame (front-to-back order)
  const hitPolysRef = useRef<{ pts: { x: number; y: number }[]; componentId: string }[]>(
    []
  );

  // Update target camera when mode, preset, or reset changes
  useEffect(() => {
    if (mode === "walkthrough") return;
    const preset =
      mode === "exterior" || !MODE_ORBIT[mode]
        ? PRESET_ORBIT[cameraPreset]
        : MODE_ORBIT[mode]!;
    desiredOrbitRef.current = {
      yaw: preset.yaw,
      pitch: preset.pitch,
      dist: preset.dist,
      target: { ...preset.target },
      transitioning: true,
    };
    if (reducedMotion) {
      orbitRef.current = {
        yaw: preset.yaw,
        pitch: preset.pitch,
        dist: preset.dist,
        target: { ...preset.target },
      };
      desiredOrbitRef.current.transitioning = false;
    }
  }, [mode, cameraPreset, resetSignal, reducedMotion]);

  // Build complete 3D ML-01 face list driven by current mode, config, selection & explode
  const sceneFaces = useMemo(() => {
    const faces: Face3D[] = [];

    const isVisible = (compId: string, condition = true): boolean => {
      if (!condition) return false;
      const spec = COMP_MAP.get(compId);
      if (isolatedComponentId && isolatedComponentId !== compId) return false;
      if (isolatedAssembly && spec && spec.assembly !== isolatedAssembly) return false;
      if (mode === "structure" && spec) {
        return spec.assembly === "STRUCTURE" || compId === "DECK_STRUCTURE";
      }
      return true;
    };

    const offsetOf = (compId: string): Vec3 => {
      const spec = COMP_MAP.get(compId);
      if (!spec || mode !== "exploded") return { x: 0, y: 0, z: 0 };
      return {
        x: spec.explodeVector[0] * explodeFactor,
        y: spec.explodeVector[1] * explodeFactor,
        z: spec.explodeVector[2] * explodeFactor,
      };
    };

    const styleOf = (compId: string, baseHex: string, baseAlpha = 1) => {
      const spec = COMP_MAP.get(compId);
      let color = baseHex;
      let alpha = baseAlpha;
      let emissive = false;
      if (selectedComponentId === compId) {
        color = "#1E90D6";
        emissive = true;
      } else if (hoveredComponentId === compId) {
        color = "#2A8F6E";
      } else if (mode === "materials" && highlightedMaterialZone) {
        if (spec?.assembly === highlightedMaterialZone) {
          emissive = true;
        } else {
          alpha = Math.min(baseAlpha, 0.22);
        }
      }
      return { color, alpha, emissive };
    };

    const addCompBox = (
      compId: string,
      cx: number,
      cy: number,
      cz: number,
      w: number,
      h: number,
      d: number,
      baseHex: string,
      baseAlpha = 1,
      forceEmissive = false
    ) => {
      const off = offsetOf(compId);
      const st = styleOf(compId, baseHex, baseAlpha);
      pushBox(
        faces,
        cx + off.x,
        cy + off.y,
        cz + off.z,
        w,
        h,
        d,
        st.color,
        compId,
        st.alpha,
        st.emissive || forceEmissive
      );
    };

    // Roadway context ribbon on ground plane
    pushQuad(
      faces,
      [
        { x: -11.5, y: 0.02, z: -22 },
        { x: 11.5, y: 0.02, z: -22 },
        { x: 11.5, y: 0.02, z: 22 },
        { x: -11.5, y: 0.02, z: 22 },
      ],
      "#0F243D",
      null,
      0.85
    );
    pushQuad(
      faces,
      [
        { x: -0.18, y: 0.04, z: -22 },
        { x: 0.18, y: 0.04, z: -22 },
        { x: 0.18, y: 0.04, z: 22 },
        { x: -0.18, y: 0.04, z: 22 },
      ],
      "#36577D",
      null,
      0.85
    );

    const girderDepth = config.structure === "clear-span" ? 1.15 : 0.72;
    const girderY = DECK_Y - girderDepth / 2 - 0.14;
    const pierPositions =
      config.structure === "intermediate"
        ? [-HALF_SPAN + 1.5, 0, HALF_SPAN - 1.5]
        : [-HALF_SPAN + 1.5, HALF_SPAN - 1.5];

    const roofColor =
      config.finish === "coated-aluminium"
        ? "#48586B"
        : config.finish === "selective-glazing"
          ? "#C4D4E4"
          : "#E2E8F0";

    const facadeColor =
      config.finish === "coated-aluminium"
        ? "#526375"
        : config.finish === "selective-glazing"
          ? "#AFC4D8"
          : "#CBD5E1";

    // 1. STRUCTURE
    if (isVisible("PRIMARY_GIRDER_LEFT")) {
      addCompBox("PRIMARY_GIRDER_LEFT", 0, girderY, -INTERNAL_HALF_W, SPAN, girderDepth, 0.38, "#163B6B");
    }
    if (isVisible("PRIMARY_GIRDER_RIGHT")) {
      addCompBox("PRIMARY_GIRDER_RIGHT", 0, girderY, INTERNAL_HALF_W, SPAN, girderDepth, 0.38, "#163B6B");
    }
    if (isVisible("CROSS_GIRDERS")) {
      for (let x = -HALF_SPAN; x <= HALF_SPAN; x += 5) {
        addCompBox("CROSS_GIRDERS", x, girderY + 0.04, 0, 0.28, 0.42, INTERNAL_HALF_W * 2 - 0.2, "#244D7E");
      }
    }
    if (isVisible("PORTAL_FRAMES")) {
      for (let x = -HALF_SPAN; x <= HALF_SPAN; x += 3) {
        addCompBox("PORTAL_FRAMES", x, DECK_Y + HEADROOM / 2, -INTERNAL_HALF_W, 0.2, HEADROOM, 0.24, "#0E2D54");
        addCompBox("PORTAL_FRAMES", x, DECK_Y + HEADROOM / 2, INTERNAL_HALF_W, 0.2, HEADROOM, 0.24, "#0E2D54");
        if (config.structure === "clear-span" && x < HALF_SPAN) {
          // Clear-span diagonal truss chords
          const off = offsetOf("PORTAL_FRAMES");
          const st = styleOf("PORTAL_FRAMES", "#1B4678");
          for (const zSide of [-INTERNAL_HALF_W, INTERNAL_HALF_W]) {
            pushQuad(
              faces,
              [
                { x: x + off.x, y: DECK_Y + 0.1 + off.y, z: zSide + off.z },
                { x: x + 0.2 + off.x, y: DECK_Y + 0.1 + off.y, z: zSide + off.z },
                { x: x + 3.0 + off.x, y: DECK_Y + HEADROOM - 0.1 + off.y, z: zSide + off.z },
                { x: x + 2.8 + off.x, y: DECK_Y + HEADROOM - 0.1 + off.y, z: zSide + off.z },
              ],
              st.color,
              "PORTAL_FRAMES",
              st.alpha,
              st.emissive
            );
          }
        }
      }
    }
    if (isVisible("CONNECTIONS")) {
      for (const sx of [-5, 5]) {
        addCompBox("CONNECTIONS", sx, girderY, INTERNAL_HALF_W + 0.22, 0.95, girderDepth * 0.78, 0.1, "#F58220");
        addCompBox("CONNECTIONS", sx, girderY, -INTERNAL_HALF_W - 0.22, 0.95, girderDepth * 0.78, 0.1, "#F58220");
      }
    }
    if (isVisible("BEARINGS")) {
      for (const px of pierPositions) {
        addCompBox("BEARINGS", px, girderY - girderDepth / 2 - 0.14, -1.1, 0.65, 0.24, 0.65, "#1E6B52");
        addCompBox("BEARINGS", px, girderY - girderDepth / 2 - 0.14, 1.1, 0.65, 0.24, 0.65, "#1E6B52");
      }
    }
    if (isVisible("SUPPORT_COLUMNS")) {
      const capTopY = girderY - girderDepth / 2 - 0.26;
      const colH = Math.max(2.4, capTopY - 0.85);
      for (const px of pierPositions) {
        addCompBox("SUPPORT_COLUMNS", px, capTopY - 0.3, 0, 1.05, 0.6, INTERNAL_HALF_W * 2.1, "#8D9EAE");
        addCompBox("SUPPORT_COLUMNS", px, 0.45 + colH / 2, 0, 1.0, colH, 1.0, "#6E7F91");
        addCompBox("SUPPORT_COLUMNS", px, 0.22, 0, 2.2, 0.45, 2.8, "#94A3B8");
      }
    }

    // 2. DECK
    if (isVisible("DECK_STRUCTURE")) {
      addCompBox("DECK_STRUCTURE", 0, DECK_Y - 0.12, 0, SPAN, 0.24, INTERNAL_HALF_W * 2 - 0.15, "#64748B");
    }
    if (isVisible("DECK_FINISH")) {
      addCompBox("DECK_FINISH", 0, DECK_Y + 0.03, 0, SPAN - 0.04, 0.06, CLEAR_HALF_W * 2 + 0.22, "#CBD5E1");
      addCompBox("DECK_FINISH", 0, DECK_Y + 0.07, -CLEAR_HALF_W + 0.38, SPAN - 0.2, 0.03, 0.26, "#D99B43");
      addCompBox("DECK_FINISH", 0, DECK_Y + 0.07, CLEAR_HALF_W - 0.38, SPAN - 0.2, 0.03, 0.26, "#D99B43");
    }
    if (isVisible("HANDRAILS")) {
      for (const z of [-CLEAR_HALF_W, CLEAR_HALF_W]) {
        addCompBox("HANDRAILS", 0, DECK_Y + 1.05, z, SPAN, 0.07, 0.07, "#E2E8F0");
        addCompBox("HANDRAILS", 0, DECK_Y + 0.78, z, SPAN, 0.05, 0.05, "#CBD5E1");
      }
    }

    // 3. ROOF (Segmented Curved Canopy Arch)
    const archSteps = 8;
    const archW = INTERNAL_HALF_W + 0.55;
    const archRise = 0.72;
    const archYAt = (t: number) => {
      // t in [-1, 1]
      return DECK_Y + HEADROOM + 0.1 + archRise * (1 - t * t);
    };

    if (isVisible("ROOF_FRAMES")) {
      const off = offsetOf("ROOF_FRAMES");
      const st = styleOf("ROOF_FRAMES", "#10325C");
      for (let x = -HALF_SPAN; x <= HALF_SPAN; x += 6) {
        for (let i = 0; i < archSteps; i++) {
          const t0 = -1 + (2 * i) / archSteps;
          const t1 = -1 + (2 * (i + 1)) / archSteps;
          const z0 = t0 * (INTERNAL_HALF_W + 0.3);
          const z1 = t1 * (INTERNAL_HALF_W + 0.3);
          const y0 = archYAt(t0) - 0.1;
          const y1 = archYAt(t1) - 0.1;
          pushQuad(
            faces,
            [
              { x: x - 0.12 + off.x, y: y0 + off.y, z: z0 + off.z },
              { x: x + 0.12 + off.x, y: y0 + off.y, z: z0 + off.z },
              { x: x + 0.12 + off.x, y: y1 + off.y, z: z1 + off.z },
              { x: x - 0.12 + off.x, y: y1 + off.y, z: z1 + off.z },
            ],
            st.color,
            "ROOF_FRAMES",
            st.alpha,
            st.emissive
          );
        }
      }
    }

    if (isVisible("ROOF_PANELS")) {
      const off = offsetOf("ROOF_PANELS");
      const st = styleOf("ROOF_PANELS", roofColor);
      // Split into 5 longitudinal bands so section-cut clipping slices smoothly
      const xSegs = 6;
      for (let xi = 0; xi < xSegs; xi++) {
        const x0 = -HALF_SPAN - 0.2 + (xi * (SPAN + 0.4)) / xSegs;
        const x1 = -HALF_SPAN - 0.2 + ((xi + 1) * (SPAN + 0.4)) / xSegs;
        for (let i = 0; i < archSteps; i++) {
          const t0 = -1 + (2 * i) / archSteps;
          const t1 = -1 + (2 * (i + 1)) / archSteps;
          const isSkylight = i === 3 || i === 4;
          const z0 = t0 * archW;
          const z1 = t1 * archW;
          const y0 = archYAt(t0);
          const y1 = archYAt(t1);
          pushQuad(
            faces,
            [
              { x: x0 + off.x, y: y0 + off.y, z: z0 + off.z },
              { x: x1 + off.x, y: y0 + off.y, z: z0 + off.z },
              { x: x1 + off.x, y: y1 + off.y, z: z1 + off.z },
              { x: x0 + off.x, y: y1 + off.y, z: z1 + off.z },
            ],
            isSkylight && selectedComponentId !== "ROOF_PANELS" ? "#8FD0F2" : st.color,
            "ROOF_PANELS",
            isSkylight ? Math.min(st.alpha, 0.72) : st.alpha,
            st.emissive
          );
        }
      }
    }

    if (isVisible("GUTTERS")) {
      for (const z of [-(INTERNAL_HALF_W + 0.54), INTERNAL_HALF_W + 0.54]) {
        addCompBox("GUTTERS", 0, DECK_Y + HEADROOM + 0.02, z, SPAN + 0.5, 0.18, 0.2, "#35557A");
      }
    }

    if (isVisible("DRAINAGE")) {
      for (const px of pierPositions) {
        addCompBox(
          "DRAINAGE",
          px + 0.48,
          (DECK_Y + HEADROOM) / 2,
          -INTERNAL_HALF_W - 0.16,
          0.16,
          DECK_Y + HEADROOM,
          0.16,
          "#475569"
        );
      }
    }

    // 4. FACADE
    const showPerforated = config.enclosure !== "open";
    const showGlazing =
      config.enclosure === "selectively-glazed" ||
      config.finish === "selective-glazing";

    for (let i = 0; i < 10; i++) {
      const bx = -HALF_SPAN + 1.5 + i * 3;
      const isGlassBay = showGlazing && i % 2 === 1;
      if (isGlassBay) {
        if (isVisible("GLAZING", showGlazing)) {
          addCompBox("GLAZING", bx, DECK_Y + 1.28, -INTERNAL_HALF_W - 0.04, 2.74, 2.16, 0.05, "#7CC7EF", 0.38);
          addCompBox("GLAZING", bx, DECK_Y + 1.28, INTERNAL_HALF_W + 0.04, 2.74, 2.16, 0.05, "#7CC7EF", 0.38);
        }
      } else {
        if (isVisible("PERFORATED_PANELS", showPerforated)) {
          addCompBox("PERFORATED_PANELS", bx, DECK_Y + 1.28, -INTERNAL_HALF_W - 0.04, 2.74, 2.16, 0.06, facadeColor, 0.82);
          addCompBox("PERFORATED_PANELS", bx, DECK_Y + 1.28, INTERNAL_HALF_W + 0.04, 2.74, 2.16, 0.06, facadeColor, 0.82);
        }
      }
    }

    if (isVisible("SIDE_SCREENS", showPerforated)) {
      addCompBox("SIDE_SCREENS", 0, DECK_Y + HEADROOM - 0.25, -INTERNAL_HALF_W - 0.07, SPAN, 0.26, 0.08, "#5F7083");
      addCompBox("SIDE_SCREENS", 0, DECK_Y + HEADROOM - 0.25, INTERNAL_HALF_W + 0.07, SPAN, 0.26, 0.08, "#5F7083");
    }

    // 5. ACCESS
    if (isVisible("STAIRCASE")) {
      addCompBox("STAIRCASE", HALF_SPAN + 0.8, DECK_Y - 0.12, INTERNAL_HALF_W + 1.1, 2.8, 0.24, 2.6, "#64748B");
      // Stepped flight visual
      for (let s = 0; s < 5; s++) {
        const sx = HALF_SPAN - 0.2 - s * 1.8;
        const sy = DECK_Y - 0.6 - s * 1.1;
        addCompBox("STAIRCASE", sx, sy, INTERNAL_HALF_W + 2.5, 1.9, 0.35, 1.9, "#1E4370");
        addCompBox("STAIRCASE", sx, sy + 2.5, INTERNAL_HALF_W + 2.5, 2.0, 0.14, 2.2, roofColor);
      }
    }

    const showLift =
      config.access === "stairs-lift" || config.access === "stairs-lift-escalator";
    if (isVisible("LIFT", showLift)) {
      addCompBox("LIFT", HALF_SPAN + 0.2, (DECK_Y + 3.4) / 2, -INTERNAL_HALF_W - 2.0, 2.4, DECK_Y + 3.4, 2.4, "#85C9ED", 0.42);
      addCompBox("LIFT", HALF_SPAN + 0.2, DECK_Y - 1.3, -INTERNAL_HALF_W - 2.0, 1.8, 2.2, 1.8, "#E2E8F0", 0.9);
      addCompBox("LIFT", HALF_SPAN + 0.2, DECK_Y + 3.5, -INTERNAL_HALF_W - 2.0, 2.7, 0.24, 2.7, "#0E2D54");
    }

    const showEscalator = config.access === "stairs-lift-escalator";
    if (isVisible("OPTIONAL_ESCALATOR", showEscalator)) {
      for (let s = 0; s < 5; s++) {
        const sx = -HALF_SPAN + 0.2 + s * 1.8;
        const sy = DECK_Y - 0.6 - s * 1.1;
        addCompBox("OPTIONAL_ESCALATOR", sx, sy, INTERNAL_HALF_W + 2.5, 1.9, 0.65, 1.7, "#475569");
        addCompBox("OPTIONAL_ESCALATOR", sx, sy + 2.6, INTERNAL_HALF_W + 2.5, 2.0, 0.14, 2.1, roofColor);
      }
    }

    // 6. LIGHTING
    if (isVisible("LED_FIXTURES")) {
      addCompBox("LED_FIXTURES", 0, DECK_Y + HEADROOM + 0.26, -1.12, SPAN - 0.8, 0.08, 0.12, "#FFE3A6", 1, true);
      addCompBox("LED_FIXTURES", 0, DECK_Y + HEADROOM + 0.26, 1.12, SPAN - 0.8, 0.08, 0.12, "#FFE3A6", 1, true);
    }

    // 7. REPRESENTATIVE STATION INTERFACE CUTAWAY (STATION MODE)
    if (mode === "station") {
      const sx = -HALF_SPAN - 4.3;
      pushBox(faces, sx, DECK_Y - 0.22, 0, 8.2, 0.44, 11.2, "#35557A", null, 0.92);
      pushBox(faces, sx - 1.2, (DECK_Y - 0.4) / 2, 0, 1.9, DECK_Y - 0.4, 2.3, "#64748B", null, 0.95);
      pushBox(faces, sx, DECK_Y + 4.2, 0, 8.4, 0.28, 11.4, "#1C406D", null, 0.65);
      for (const gz of [-3.0, -1.5, 0, 1.5, 3.0]) {
        pushBox(faces, sx - 1.4, DECK_Y + 0.55, gz, 0.9, 1.05, 0.26, "#F58220", null, 1, true);
      }
      // Movement joint highlight (green) + Security shutter housing (orange)
      pushBox(faces, -HALF_SPAN - 0.15, DECK_Y + 0.05, 0, 0.42, 0.12, INTERNAL_HALF_W * 2, "#1E6B52", "BEARINGS", 1, true);
      pushBox(faces, -HALF_SPAN - 0.25, DECK_Y + HEADROOM + 0.12, 0, 0.46, 0.5, INTERNAL_HALF_W * 2 + 0.2, "#F58220", null, 1, true);
    }

    // Apply real-time Section Cutaway filtering when in SECTION mode
    if (mode === "section") {
      const cutLimit =
        sectionAxis === "transverse" ? sectionPosition * 14 : sectionPosition * 2.5;
      return faces.filter((f) => {
        if (!f.componentId) return true;
        const avg =
          sectionAxis === "transverse"
            ? f.verts.reduce((s, v) => s + v.x, 0) / f.verts.length
            : f.verts.reduce((s, v) => s + v.z, 0) / f.verts.length;
        return avg <= cutLimit;
      });
    }

    return faces;
  }, [
    mode,
    config,
    selectedComponentId,
    hoveredComponentId,
    isolatedComponentId,
    isolatedAssembly,
    highlightedMaterialZone,
    explodeFactor,
    sectionAxis,
    sectionPosition,
  ]);

  // Animation & Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let walkVal = walkthroughProgress;

    const lightDir = normalize({ x: 0.55, y: 0.85, z: 0.45 });

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Update camera position
      let camPos: Vec3;
      let camTarget: Vec3;

      if (mode === "walkthrough") {
        if (walkthroughPlaying && !reducedMotion) {
          walkVal = (walkVal + dt * 0.065) % 1;
          onWalkthroughProgressChange(walkVal);
        } else {
          walkVal = walkthroughProgress;
        }
        const xPos = -13.2 + walkVal * 26.4;
        camPos = { x: xPos, y: 7.65, z: 0.05 };
        camTarget = { x: xPos + 4.8, y: 7.55, z: 0 };
      } else {
        if (desiredOrbitRef.current.transitioning && !reducedMotion) {
          const a = Math.min(1, dt * 6);
          orbitRef.current.yaw += (desiredOrbitRef.current.yaw - orbitRef.current.yaw) * a;
          orbitRef.current.pitch += (desiredOrbitRef.current.pitch - orbitRef.current.pitch) * a;
          orbitRef.current.dist += (desiredOrbitRef.current.dist - orbitRef.current.dist) * a;
          orbitRef.current.target.x +=
            (desiredOrbitRef.current.target.x - orbitRef.current.target.x) * a;
          orbitRef.current.target.y +=
            (desiredOrbitRef.current.target.y - orbitRef.current.target.y) * a;
          orbitRef.current.target.z +=
            (desiredOrbitRef.current.target.z - orbitRef.current.target.z) * a;
          if (
            Math.abs(desiredOrbitRef.current.yaw - orbitRef.current.yaw) < 0.005 &&
            Math.abs(desiredOrbitRef.current.dist - orbitRef.current.dist) < 0.05
          ) {
            desiredOrbitRef.current.transitioning = false;
          }
        } else if (autoRotate && !reducedMotion && !dragRef.current.active) {
          orbitRef.current.yaw += dt * 0.28;
        }

        const { yaw, pitch, dist, target } = orbitRef.current;
        camTarget = target;
        camPos = {
          x: target.x + dist * Math.cos(pitch) * Math.sin(yaw),
          y: target.y + dist * Math.sin(pitch),
          z: target.z + dist * Math.cos(pitch) * Math.cos(yaw),
        };
      }

      // Camera basis vectors
      const forward = normalize(sub(camTarget, camPos));
      const worldUp: Vec3 = { x: 0, y: 1, z: 0 };
      const right = normalize(cross(forward, worldUp));
      const up = cross(right, forward);
      const fovScale = (Math.min(width, height) * 0.96) / Math.tan((38 * Math.PI) / 360);

      const project = (p: Vec3) => {
        const rel = sub(p, camPos);
        const cz = dot(rel, forward);
        if (cz <= 0.35) return null;
        const cx = dot(rel, right);
        const cy = dot(rel, up);
        return {
          x: width / 2 + (cx / cz) * fovScale,
          y: height / 2 - (cy / cz) * fovScale,
          depth: cz,
        };
      };

      // Clear studio architectural background
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, mode === "structure" ? "#05162E" : "#081E3B");
      grad.addColorStop(1, "#051326");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural datum grid lines on y = 0
      ctx.strokeStyle = "rgba(121, 196, 236, 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let g = -24; g <= 24; g += 4) {
        const p1 = project({ x: g, y: 0, z: -24 });
        const p2 = project({ x: g, y: 0, z: 24 });
        if (p1 && p2) {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
        const q1 = project({ x: -24, y: 0, z: g });
        const q2 = project({ x: 24, y: 0, z: g });
        if (q1 && q2) {
          ctx.moveTo(q1.x, q1.y);
          ctx.lineTo(q2.x, q2.y);
        }
      }
      ctx.stroke();

      // Project & depth-sort faces (Painter's Algorithm)
      const projected: {
        pts: { x: number; y: number }[];
        depth: number;
        fill: string;
        alpha: number;
        componentId: string | null;
      }[] = [];

      for (const face of sceneFaces) {
        const pts: { x: number; y: number }[] = [];
        let depthSum = 0;
        let clipped = false;
        for (const v of face.verts) {
          const pv = project(v);
          if (!pv) {
            clipped = true;
            break;
          }
          pts.push({ x: pv.x, y: pv.y });
          depthSum += pv.depth;
        }
        if (clipped) continue;

        // Directional diffuse shading
        const e1 = sub(face.verts[1], face.verts[0]);
        const e2 = sub(face.verts[2], face.verts[0]);
        const n = normalize(cross(e1, e2));
        const ndotl = Math.abs(dot(n, lightDir));
        const shade = face.emissive ? 1.15 : 0.56 + ndotl * 0.54;

        projected.push({
          pts,
          depth: depthSum / face.verts.length,
          fill: shadeHex(face.color, shade),
          alpha: face.alpha,
          componentId: face.componentId,
        });
      }

      projected.sort((a, b) => b.depth - a.depth);

      const hitList: { pts: { x: number; y: number }[]; componentId: string }[] = [];

      for (const poly of projected) {
        ctx.save();
        ctx.globalAlpha = poly.alpha;
        ctx.fillStyle = poly.fill;
        ctx.strokeStyle =
          poly.componentId && poly.componentId === selectedComponentId
            ? "rgba(255,255,255,0.65)"
            : "rgba(5,20,40,0.38)";
        ctx.lineWidth = poly.componentId === selectedComponentId ? 1.2 : 0.65;
        ctx.beginPath();
        ctx.moveTo(poly.pts[0].x, poly.pts[0].y);
        for (let i = 1; i < poly.pts.length; i++) {
          ctx.lineTo(poly.pts[i].x, poly.pts[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        if (poly.componentId) {
          hitList.push({ pts: poly.pts, componentId: poly.componentId });
        }
      }

      // Store reversed (front-to-back) for fast pointer hit picking
      hitPolysRef.current = hitList.reverse();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [
    sceneFaces,
    mode,
    autoRotate,
    selectedComponentId,
    walkthroughProgress,
    walkthroughPlaying,
    reducedMotion,
    onWalkthroughProgressChange,
  ]);

  const pickAt = (clientX: number, clientY: number): string | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    for (const poly of hitPolysRef.current) {
      if (pointInPoly(px, py, poly.pts)) {
        return poly.componentId;
      }
    }
    return null;
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = {
      active: true,
      pan: e.button === 2 || e.shiftKey,
      moved: false,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    desiredOrbitRef.current.transitioning = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current.active && mode !== "walkthrough") {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      if (Math.hypot(dx, dy) > 2) dragRef.current.moved = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;

      if (dragRef.current.pan) {
        orbitRef.current.target.x -= dx * 0.04;
        orbitRef.current.target.y += dy * 0.04;
      } else {
        orbitRef.current.yaw -= dx * 0.008;
        orbitRef.current.pitch = Math.min(
          1.35,
          Math.max(0.05, orbitRef.current.pitch + dy * 0.006)
        );
      }
      return;
    }

    const hit = pickAt(e.clientX, e.clientY);
    onHoverComponent(hit);
    if (canvasRef.current) {
      canvasRef.current.style.cursor = hit ? "pointer" : "grab";
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.moved) {
      const hit = pickAt(e.clientX, e.clientY);
      if (hit) onSelectComponent(hit);
    }
    dragRef.current.active = false;
  };

  const handleWheel = (e: WheelEvent<HTMLCanvasElement>) => {
    if (mode === "walkthrough") return;
    orbitRef.current.dist = Math.min(
      58,
      Math.max(10, orbitRef.current.dist + e.deltaY * 0.025)
    );
  };

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D architectural model of VYOMWAY MetroLink ML-01 — drag to orbit, scroll to zoom, click any structural or architectural element to inspect"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragRef.current.active = false;
      }}
      onContextMenu={(e) => e.preventDefault()}
      onWheel={handleWheel}
      className="w-full h-full block touch-none select-none cursor-grab active:cursor-grabbing"
    />
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import {
  METROLINK_COMPONENTS,
  type AssemblyGroup,
  type DesignConfig,
  type ViewerMode,
} from "@/lib/metrolink-v2-data";

export interface MetroLinkModelProps {
  mode: ViewerMode;
  config: DesignConfig;
  selectedComponentId: string | null;
  hoveredComponentId: string | null;
  isolatedComponentId: string | null;
  isolatedAssembly: AssemblyGroup | null;
  highlightedMaterialZone: AssemblyGroup | null;
  explodeFactor: number;
  clipPlane: THREE.Plane | null;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
  onHoverComponent: (id: string | null) => void;
}

const COMP_MAP = new Map(METROLINK_COMPONENTS.map((c) => [c.id, c]));

// Reference ML-01 dimensions in metres (1 Three.js unit = 1 metre)
const SPAN = 30;
const HALF_SPAN = SPAN / 2;
const DECK_Y = 6.0;
const INTERNAL_HALF_W = 2.0; // ~4.0 m internal width
const CLEAR_HALF_W = 1.75; // 3.5 m clear pedestrian width
const HEADROOM = 2.95; // >= 2.75 m clear headroom target

interface ExplodableNodeProps {
  componentId: string;
  mode: ViewerMode;
  explodeFactor: number;
  isolatedComponentId: string | null;
  isolatedAssembly: AssemblyGroup | null;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  visible?: boolean;
  children: React.ReactNode;
}

function ExplodableNode({
  componentId,
  mode,
  explodeFactor,
  isolatedComponentId,
  isolatedAssembly,
  reducedMotion,
  onSelect,
  onHover,
  visible = true,
  children,
}: ExplodableNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spec = COMP_MAP.get(componentId);

  const isVisible = useMemo(() => {
    if (!visible) return false;
    if (isolatedComponentId && isolatedComponentId !== componentId) {
      return false;
    }
    if (isolatedAssembly && spec && spec.assembly !== isolatedAssembly) {
      return false;
    }
    if (mode === "structure" && spec) {
      return spec.assembly === "STRUCTURE" || componentId === "DECK_STRUCTURE";
    }
    return true;
  }, [
    visible,
    isolatedComponentId,
    componentId,
    isolatedAssembly,
    spec,
    mode,
  ]);

  const targetVec = useMemo(() => {
    if (!spec || mode !== "exploded") return new THREE.Vector3(0, 0, 0);
    return new THREE.Vector3(
      spec.explodeVector[0] * explodeFactor,
      spec.explodeVector[1] * explodeFactor,
      spec.explodeVector[2] * explodeFactor
    );
  }, [spec, mode, explodeFactor]);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    if (reducedMotion) {
      g.position.copy(targetVec);
    } else {
      const alpha = Math.min(1, delta * 7);
      g.position.lerp(targetVec, alpha);
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(componentId);
  };

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(componentId);
    document.body.style.cursor = "pointer";
  };

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(null);
    document.body.style.cursor = "auto";
  };

  return (
    <group
      ref={groupRef}
      name={componentId}
      visible={isVisible}
      onClick={handleClick}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
    >
      {children}
    </group>
  );
}

export function MetroLinkModel({
  mode,
  config,
  selectedComponentId,
  hoveredComponentId,
  isolatedComponentId,
  isolatedAssembly,
  highlightedMaterialZone,
  explodeFactor,
  clipPlane,
  reducedMotion,
  onSelectComponent,
  onHoverComponent,
}: MetroLinkModelProps) {
  const clippingPlanes = useMemo(
    () => (clipPlane ? [clipPlane] : []),
    [clipPlane]
  );

  // Subtle architectural perforated canvas texture for perforated aluminium panels
  const perforatedTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#222222";
    for (let y = 8; y < 128; y += 16) {
      for (let x = 8; x < 128; x += 16) {
        ctx.beginPath();
        ctx.arc(x, y, 4.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 3);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      perforatedTexture?.dispose();
    };
  }, [perforatedTexture]);

  // Curved roof canopy Extrude/Cylinder shell geometry (reusable)
  const canopyArchGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = INTERNAL_HALF_W + 0.55;
    const rise = 0.72;
    shape.moveTo(-w, 0);
    shape.quadraticCurveTo(0, rise, w, 0);
    shape.lineTo(w, 0.12);
    shape.quadraticCurveTo(0, rise + 0.12, -w, 0.12);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: SPAN + 0.6,
      bevelEnabled: false,
      curveSegments: 24,
    });
    geo.translate(0, 0, -(SPAN + 0.6) / 2);
    geo.rotateY(Math.PI / 2);
    return geo;
  }, []);

  // Curved roof rib geometry (single reusable rib)
  const roofRibGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = INTERNAL_HALF_W + 0.35;
    const rise = 0.68;
    shape.moveTo(-w, -0.06);
    shape.quadraticCurveTo(0, rise - 0.06, w, -0.06);
    shape.lineTo(w, 0.06);
    shape.quadraticCurveTo(0, rise + 0.06, -w, 0.06);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: false,
      curveSegments: 20,
    });
    geo.translate(0, 0, -0.09);
    geo.rotateY(Math.PI / 2);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      canopyArchGeometry.dispose();
      roofRibGeometry.dispose();
    };
  }, [canopyArchGeometry, roofRibGeometry]);

  // Material appearance driven by selection, hover, highlight zone, and finish config
  const getMatProps = (
    componentId: string,
    baseColor: string,
    metalness: number,
    roughness: number,
    extra?: {
      transparent?: boolean;
      opacity?: number;
      emissive?: string;
      emissiveIntensity?: number;
      alphaMap?: THREE.Texture | null;
      side?: THREE.Side;
    }
  ) => {
    const spec = COMP_MAP.get(componentId);
    const isSelected = selectedComponentId === componentId;
    const isHovered = hoveredComponentId === componentId;
    const isZoneFocus =
      mode === "materials" &&
      highlightedMaterialZone !== null &&
      spec?.assembly === highlightedMaterialZone;
    const isZoneDimmed =
      mode === "materials" &&
      highlightedMaterialZone !== null &&
      spec?.assembly !== highlightedMaterialZone;

    let color = baseColor;
    let emissive = extra?.emissive ?? "#000000";
    let emissiveIntensity = extra?.emissiveIntensity ?? 0;

    if (isSelected) {
      emissive = "#0879B9";
      emissiveIntensity = 0.42;
      color = "#1E90D6";
    } else if (isHovered) {
      emissive = "#1E6B52";
      emissiveIntensity = 0.25;
    } else if (isZoneFocus) {
      emissive = "#1E6B52";
      emissiveIntensity = 0.22;
    }

    return {
      color,
      metalness,
      roughness,
      emissive,
      emissiveIntensity,
      clippingPlanes,
      clipShadows: true,
      transparent: extra?.transparent || isZoneDimmed,
      opacity: isZoneDimmed ? Math.min(extra?.opacity ?? 1, 0.25) : extra?.opacity ?? 1,
      alphaMap: extra?.alphaMap ?? undefined,
      side: extra?.side ?? THREE.FrontSide,
    };
  };

  // Finish palette colors from Design Configurator / Material Selector
  const roofColor =
    config.finish === "coated-aluminium"
      ? "#3B4A5A"
      : config.finish === "selective-glazing"
        ? "#CBD5E1"
        : "#E2E8F0";

  const facadeColor =
    config.finish === "coated-aluminium"
      ? "#4A5A6B"
      : config.finish === "selective-glazing"
        ? "#B8C7D6"
        : "#D5DCE4";

  const girderDepth = config.structure === "clear-span" ? 1.15 : 0.72;
  const girderY = DECK_Y - girderDepth / 2 - 0.14;

  // Frame X positions along 30m span (every 3m -> 11 frames)
  const framePositions = useMemo(() => {
    const arr: number[] = [];
    for (let x = -HALF_SPAN; x <= HALF_SPAN; x += 3) {
      arr.push(x);
    }
    return arr;
  }, []);

  // Pier positions based on Option A (intermediate) vs Option B (clear-span)
  const pierPositions = useMemo(() => {
    return config.structure === "intermediate"
      ? [-HALF_SPAN + 1.5, 0, HALF_SPAN - 1.5]
      : [-HALF_SPAN + 1.5, HALF_SPAN - 1.5];
  }, [config.structure]);

  // Facade bay indices (10 bays of 3m each)
  const bayCenters = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < 10; i++) {
      arr.push(-HALF_SPAN + 1.5 + i * 3);
    }
    return arr;
  }, []);

  const showPerforated = config.enclosure !== "open";
  const showGlazing =
    config.enclosure === "selectively-glazed" ||
    config.finish === "selective-glazing";
  const showLift =
    config.access === "stairs-lift" || config.access === "stairs-lift-escalator";
  const showEscalator = config.access === "stairs-lift-escalator";

  return (
    <group name="METROLINK">
      {/* ================================================================
          1. STRUCTURE ASSEMBLY
      ================================================================ */}
      <group name="STRUCTURE">
        {/* PRIMARY_GIRDER_LEFT */}
        <ExplodableNode
          componentId="PRIMARY_GIRDER_LEFT"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <mesh position={[0, girderY, -INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN, girderDepth, 0.36]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_LEFT", "#0E2A4D", 0.65, 0.38)}
            />
          </mesh>
          {/* Top & bottom flanges */}
          <mesh position={[0, girderY + girderDepth / 2, -INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN + 0.05, 0.08, 0.48]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_LEFT", "#082B55", 0.72, 0.34)}
            />
          </mesh>
          <mesh position={[0, girderY - girderDepth / 2, -INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN + 0.05, 0.08, 0.48]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_LEFT", "#082B55", 0.72, 0.34)}
            />
          </mesh>
        </ExplodableNode>

        {/* PRIMARY_GIRDER_RIGHT */}
        <ExplodableNode
          componentId="PRIMARY_GIRDER_RIGHT"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <mesh position={[0, girderY, INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN, girderDepth, 0.36]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_RIGHT", "#0E2A4D", 0.65, 0.38)}
            />
          </mesh>
          <mesh position={[0, girderY + girderDepth / 2, INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN + 0.05, 0.08, 0.48]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_RIGHT", "#082B55", 0.72, 0.34)}
            />
          </mesh>
          <mesh position={[0, girderY - girderDepth / 2, INTERNAL_HALF_W]}>
            <boxGeometry args={[SPAN + 0.05, 0.08, 0.48]} />
            <meshStandardMaterial
              {...getMatProps("PRIMARY_GIRDER_RIGHT", "#082B55", 0.72, 0.34)}
            />
          </mesh>
        </ExplodableNode>

        {/* CROSS_GIRDERS */}
        <ExplodableNode
          componentId="CROSS_GIRDERS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {framePositions.map((x) => (
            <mesh key={x} position={[x, girderY + 0.05, 0]}>
              <boxGeometry args={[0.24, 0.42, INTERNAL_HALF_W * 2 - 0.2]} />
              <meshStandardMaterial
                {...getMatProps("CROSS_GIRDERS", "#1C3F6A", 0.65, 0.4)}
              />
            </mesh>
          ))}
        </ExplodableNode>

        {/* PORTAL_FRAMES */}
        <ExplodableNode
          componentId="PORTAL_FRAMES"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {framePositions.map((x) => (
            <group key={x}>
              <mesh position={[x, DECK_Y + HEADROOM / 2, -INTERNAL_HALF_W]}>
                <boxGeometry args={[0.18, HEADROOM, 0.22]} />
                <meshStandardMaterial
                  {...getMatProps("PORTAL_FRAMES", "#0B2545", 0.68, 0.36)}
                />
              </mesh>
              <mesh position={[x, DECK_Y + HEADROOM / 2, INTERNAL_HALF_W]}>
                <boxGeometry args={[0.18, HEADROOM, 0.22]} />
                <meshStandardMaterial
                  {...getMatProps("PORTAL_FRAMES", "#0B2545", 0.68, 0.36)}
                />
              </mesh>
              {/* Clear-span diagonal truss bracing when Option B selected */}
              {config.structure === "clear-span" && x < HALF_SPAN && (
                <>
                  <mesh
                    position={[x + 1.5, DECK_Y + HEADROOM / 2, -INTERNAL_HALF_W]}
                    rotation={[0, 0, Math.atan2(HEADROOM, 3)]}
                  >
                    <boxGeometry args={[3.9, 0.11, 0.12]} />
                    <meshStandardMaterial
                      {...getMatProps("PORTAL_FRAMES", "#12345E", 0.68, 0.36)}
                    />
                  </mesh>
                  <mesh
                    position={[x + 1.5, DECK_Y + HEADROOM / 2, INTERNAL_HALF_W]}
                    rotation={[0, 0, Math.atan2(HEADROOM, 3)]}
                  >
                    <boxGeometry args={[3.9, 0.11, 0.12]} />
                    <meshStandardMaterial
                      {...getMatProps("PORTAL_FRAMES", "#12345E", 0.68, 0.36)}
                    />
                  </mesh>
                </>
              )}
            </group>
          ))}
        </ExplodableNode>

        {/* CONNECTIONS (Modular Splice Plates at 10m / 15m module points) */}
        <ExplodableNode
          componentId="CONNECTIONS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {[-5, 5].map((x) => (
            <group key={x}>
              <mesh position={[x, girderY, INTERNAL_HALF_W + 0.2]}>
                <boxGeometry args={[0.9, girderDepth * 0.78, 0.06]} />
                <meshStandardMaterial
                  {...getMatProps("CONNECTIONS", "#64748B", 0.82, 0.28)}
                />
              </mesh>
              <mesh position={[x, girderY, -INTERNAL_HALF_W - 0.2]}>
                <boxGeometry args={[0.9, girderDepth * 0.78, 0.06]} />
                <meshStandardMaterial
                  {...getMatProps("CONNECTIONS", "#64748B", 0.82, 0.28)}
                />
              </mesh>
            </group>
          ))}
        </ExplodableNode>

        {/* BEARINGS */}
        <ExplodableNode
          componentId="BEARINGS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {pierPositions.map((px) => (
            <group key={px}>
              <mesh
                position={[
                  px,
                  girderY - girderDepth / 2 - 0.14,
                  -INTERNAL_HALF_W * 0.55,
                ]}
              >
                <boxGeometry args={[0.62, 0.22, 0.62]} />
                <meshStandardMaterial
                  {...getMatProps("BEARINGS", "#1E6B52", 0.25, 0.65)}
                />
              </mesh>
              <mesh
                position={[
                  px,
                  girderY - girderDepth / 2 - 0.14,
                  INTERNAL_HALF_W * 0.55,
                ]}
              >
                <boxGeometry args={[0.62, 0.22, 0.62]} />
                <meshStandardMaterial
                  {...getMatProps("BEARINGS", "#1E6B52", 0.25, 0.65)}
                />
              </mesh>
            </group>
          ))}
        </ExplodableNode>

        {/* SUPPORT_COLUMNS + RCC FOUNDATIONS */}
        <ExplodableNode
          componentId="SUPPORT_COLUMNS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {pierPositions.map((px) => {
            const capTopY = girderY - girderDepth / 2 - 0.26;
            const colH = Math.max(2.5, capTopY - 0.85);
            return (
              <group key={px} position={[px, 0, 0]}>
                {/* Hammerhead pier cap */}
                <mesh position={[0, capTopY - 0.3, 0]}>
                  <boxGeometry args={[1.05, 0.6, INTERNAL_HALF_W * 2.15]} />
                  <meshStandardMaterial
                    {...getMatProps("SUPPORT_COLUMNS", "#8C9AA8", 0.2, 0.72)}
                  />
                </mesh>
                {/* Main pier column */}
                <mesh position={[0, 0.45 + colH / 2, 0]}>
                  <cylinderGeometry args={[0.52, 0.58, colH, 20]} />
                  <meshStandardMaterial
                    {...getMatProps("SUPPORT_COLUMNS", "#6C7C8C", 0.35, 0.62)}
                  />
                </mesh>
                {/* Site-cast RCC foundation plinth */}
                <mesh position={[0, 0.22, 0]}>
                  <boxGeometry args={[2.2, 0.45, 2.8]} />
                  <meshStandardMaterial
                    {...getMatProps("SUPPORT_COLUMNS", "#94A3B8", 0.1, 0.85)}
                  />
                </mesh>
              </group>
            );
          })}
        </ExplodableNode>
      </group>

      {/* ================================================================
          2. DECK ASSEMBLY
      ================================================================ */}
      <group name="DECK">
        {/* DECK_STRUCTURE */}
        <ExplodableNode
          componentId="DECK_STRUCTURE"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <mesh position={[0, DECK_Y - 0.12, 0]}>
            <boxGeometry args={[SPAN, 0.24, INTERNAL_HALF_W * 2 - 0.12]} />
            <meshStandardMaterial
              {...getMatProps("DECK_STRUCTURE", "#64748B", 0.35, 0.68)}
            />
          </mesh>
        </ExplodableNode>

        {/* DECK_FINISH */}
        <ExplodableNode
          componentId="DECK_FINISH"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <mesh position={[0, DECK_Y + 0.03, 0]}>
            <boxGeometry args={[SPAN - 0.04, 0.06, CLEAR_HALF_W * 2 + 0.24]} />
            <meshStandardMaterial
              {...getMatProps("DECK_FINISH", "#CBD5E1", 0.1, 0.82)}
            />
          </mesh>
          {/* Continuous Tactile Navigation Strips */}
          <mesh position={[0, DECK_Y + 0.065, -CLEAR_HALF_W + 0.38]}>
            <boxGeometry args={[SPAN - 0.2, 0.015, 0.28]} />
            <meshStandardMaterial
              {...getMatProps("DECK_FINISH", "#D99B43", 0.08, 0.8)}
            />
          </mesh>
          <mesh position={[0, DECK_Y + 0.065, CLEAR_HALF_W - 0.38]}>
            <boxGeometry args={[SPAN - 0.2, 0.015, 0.28]} />
            <meshStandardMaterial
              {...getMatProps("DECK_FINISH", "#D99B43", 0.08, 0.8)}
            />
          </mesh>
        </ExplodableNode>

        {/* HANDRAILS */}
        <ExplodableNode
          componentId="HANDRAILS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {[-CLEAR_HALF_W, CLEAR_HALF_W].map((z) => (
            <group key={z}>
              {/* Upper handrail */}
              <mesh position={[0, DECK_Y + 1.05, z]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.03, 0.03, SPAN, 10]} />
                <meshStandardMaterial
                  {...getMatProps("HANDRAILS", "#E2E8F0", 0.85, 0.22)}
                />
              </mesh>
              {/* Secondary child / wheelchair rail */}
              <mesh position={[0, DECK_Y + 0.78, z]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.024, 0.024, SPAN, 10]} />
                <meshStandardMaterial
                  {...getMatProps("HANDRAILS", "#CBD5E1", 0.85, 0.25)}
                />
              </mesh>
              {/* Balustrade posts */}
              {framePositions.map((x) => (
                <mesh key={x} position={[x, DECK_Y + 0.54, z]}>
                  <boxGeometry args={[0.05, 1.05, 0.05]} />
                  <meshStandardMaterial
                    {...getMatProps("HANDRAILS", "#94A3B8", 0.8, 0.3)}
                  />
                </mesh>
              ))}
            </group>
          ))}
        </ExplodableNode>
      </group>

      {/* ================================================================
          3. ROOF ASSEMBLY
      ================================================================ */}
      <group name="ROOF">
        {/* ROOF_FRAMES */}
        <ExplodableNode
          componentId="ROOF_FRAMES"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {framePositions.map((x) => (
            <mesh
              key={x}
              geometry={roofRibGeometry}
              position={[x, DECK_Y + HEADROOM, 0]}
            >
              <meshStandardMaterial
                {...getMatProps("ROOF_FRAMES", "#082B55", 0.7, 0.35)}
              />
            </mesh>
          ))}
          {/* Longitudinal purlins */}
          {[-1.2, 0, 1.2].map((z) => (
            <mesh key={z} position={[0, DECK_Y + HEADROOM + (z === 0 ? 0.62 : 0.42), z]}>
              <boxGeometry args={[SPAN, 0.08, 0.09]} />
              <meshStandardMaterial
                {...getMatProps("ROOF_FRAMES", "#163A66", 0.7, 0.35)}
              />
            </mesh>
          ))}
        </ExplodableNode>

        {/* ROOF_PANELS */}
        <ExplodableNode
          componentId="ROOF_PANELS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <mesh
            geometry={canopyArchGeometry}
            position={[0, DECK_Y + HEADROOM + 0.08, 0]}
          >
            <meshStandardMaterial
              {...getMatProps("ROOF_PANELS", roofColor, 0.55, 0.34, {
                side: THREE.DoubleSide,
              })}
            />
          </mesh>
          {/* Central Daylighting Skylight Strip */}
          <mesh position={[0, DECK_Y + HEADROOM + 0.82, 0]}>
            <boxGeometry args={[SPAN - 1.2, 0.06, 0.62]} />
            <meshStandardMaterial
              {...getMatProps("ROOF_PANELS", "#BAE6FD", 0.2, 0.15, {
                transparent: true,
                opacity: 0.62,
              })}
            />
          </mesh>
        </ExplodableNode>

        {/* GUTTERS */}
        <ExplodableNode
          componentId="GUTTERS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {[-(INTERNAL_HALF_W + 0.54), INTERNAL_HALF_W + 0.54].map((z) => (
            <mesh key={z} position={[0, DECK_Y + HEADROOM + 0.02, z]}>
              <boxGeometry args={[SPAN + 0.6, 0.16, 0.18]} />
              <meshStandardMaterial
                {...getMatProps("GUTTERS", "#334E6F", 0.6, 0.38)}
              />
            </mesh>
          ))}
        </ExplodableNode>

        {/* DRAINAGE */}
        <ExplodableNode
          componentId="DRAINAGE"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {pierPositions.map((px) => (
            <mesh
              key={px}
              position={[px + 0.45, (DECK_Y + HEADROOM) / 2, -INTERNAL_HALF_W - 0.15]}
            >
              <cylinderGeometry args={[0.075, 0.075, DECK_Y + HEADROOM, 12]} />
              <meshStandardMaterial
                {...getMatProps("DRAINAGE", "#475569", 0.5, 0.45)}
              />
            </mesh>
          ))}
        </ExplodableNode>
      </group>

      {/* ================================================================
          4. FACADE ASSEMBLY
      ================================================================ */}
      <group name="FACADE">
        {/* PERFORATED_PANELS */}
        <ExplodableNode
          componentId="PERFORATED_PANELS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
          visible={showPerforated}
        >
          {bayCenters.map((bx, idx) => {
            const isGlassBay = showGlazing && (idx % 2 === 1);
            if (isGlassBay) return null;
            return (
              <group key={bx}>
                <mesh
                  position={[bx, DECK_Y + 1.28, -INTERNAL_HALF_W - 0.04]}
                >
                  <boxGeometry args={[2.76, 2.2, 0.05]} />
                  <meshStandardMaterial
                    {...getMatProps("PERFORATED_PANELS", facadeColor, 0.62, 0.38, {
                      transparent: true,
                      opacity: 0.9,
                      alphaMap: perforatedTexture,
                    })}
                  />
                </mesh>
                <mesh
                  position={[bx, DECK_Y + 1.28, INTERNAL_HALF_W + 0.04]}
                >
                  <boxGeometry args={[2.76, 2.2, 0.05]} />
                  <meshStandardMaterial
                    {...getMatProps("PERFORATED_PANELS", facadeColor, 0.62, 0.38, {
                      transparent: true,
                      opacity: 0.9,
                      alphaMap: perforatedTexture,
                    })}
                  />
                </mesh>
              </group>
            );
          })}
        </ExplodableNode>

        {/* GLAZING */}
        <ExplodableNode
          componentId="GLAZING"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
          visible={showGlazing}
        >
          {bayCenters.map((bx, idx) => {
            if (idx % 2 !== 1) return null;
            return (
              <group key={bx}>
                <mesh
                  position={[bx, DECK_Y + 1.28, -INTERNAL_HALF_W - 0.04]}
                >
                  <boxGeometry args={[2.76, 2.18, 0.03]} />
                  <meshStandardMaterial
                    {...getMatProps("GLAZING", "#9AD4F5", 0.15, 0.08, {
                      transparent: true,
                      opacity: 0.38,
                    })}
                  />
                </mesh>
                <mesh
                  position={[bx, DECK_Y + 1.28, INTERNAL_HALF_W + 0.04]}
                >
                  <boxGeometry args={[2.76, 2.18, 0.03]} />
                  <meshStandardMaterial
                    {...getMatProps("GLAZING", "#9AD4F5", 0.15, 0.08, {
                      transparent: true,
                      opacity: 0.38,
                    })}
                  />
                </mesh>
              </group>
            );
          })}
        </ExplodableNode>

        {/* SIDE_SCREENS (Upper ventilated louver header strip) */}
        <ExplodableNode
          componentId="SIDE_SCREENS"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
          visible={config.enclosure !== "open"}
        >
          {[-INTERNAL_HALF_W - 0.06, INTERNAL_HALF_W + 0.06].map((z) => (
            <mesh key={z} position={[0, DECK_Y + HEADROOM - 0.25, z]}>
              <boxGeometry args={[SPAN, 0.26, 0.06]} />
              <meshStandardMaterial
                {...getMatProps("SIDE_SCREENS", "#64748B", 0.65, 0.4)}
              />
            </mesh>
          ))}
        </ExplodableNode>
      </group>

      {/* ================================================================
          5. ACCESS ASSEMBLY (Stairs, Lift, Optional Escalator)
      ================================================================ */}
      <group name="ACCESS">
        {/* STAIRCASE (Right-side covered architectural staircase) */}
        <ExplodableNode
          componentId="STAIRCASE"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          <group position={[HALF_SPAN + 0.6, 0, INTERNAL_HALF_W + 2.2]}>
            {/* Upper landing platform */}
            <mesh position={[0, DECK_Y - 0.12, -1.2]}>
              <boxGeometry args={[2.8, 0.24, 2.8]} />
              <meshStandardMaterial
                {...getMatProps("STAIRCASE", "#64748B", 0.4, 0.6)}
              />
            </mesh>
            {/* Sloped covered stair flight */}
            <mesh
              position={[-4.5, DECK_Y / 2, 0.4]}
              rotation={[0, 0, Math.atan2(DECK_Y, 9.2)]}
            >
              <boxGeometry args={[11.1, 0.32, 2.1]} />
              <meshStandardMaterial
                {...getMatProps("STAIRCASE", "#1B3B66", 0.55, 0.45)}
              />
            </mesh>
            {/* Stair canopy cover */}
            <mesh
              position={[-4.5, DECK_Y / 2 + 2.65, 0.4]}
              rotation={[0, 0, Math.atan2(DECK_Y, 9.2)]}
            >
              <boxGeometry args={[11.4, 0.14, 2.45]} />
              <meshStandardMaterial
                {...getMatProps("STAIRCASE", roofColor, 0.5, 0.35)}
              />
            </mesh>
            {/* Landing support posts */}
            <mesh position={[1.1, DECK_Y / 2, -2.1]}>
              <boxGeometry args={[0.24, DECK_Y, 0.24]} />
              <meshStandardMaterial
                {...getMatProps("STAIRCASE", "#082B55", 0.65, 0.38)}
              />
            </mesh>
          </group>
        </ExplodableNode>

        {/* LIFT (Panoramic Glazed Passenger Lift Core) */}
        <ExplodableNode
          componentId="LIFT"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
          visible={showLift}
        >
          <group position={[HALF_SPAN + 0.2, 0, -INTERNAL_HALF_W - 2.0]}>
            {/* Glazed shaft enclosure */}
            <mesh position={[0, (DECK_Y + 3.4) / 2, 0]}>
              <boxGeometry args={[2.5, DECK_Y + 3.4, 2.5]} />
              <meshStandardMaterial
                {...getMatProps("LIFT", "#9BD4F2", 0.2, 0.1, {
                  transparent: true,
                  opacity: 0.42,
                })}
              />
            </mesh>
            {/* Four structural corner mullions */}
            {[
              [-1.25, -1.25],
              [1.25, -1.25],
              [-1.25, 1.25],
              [1.25, 1.25],
            ].map(([mx, mz], i) => (
              <mesh key={i} position={[mx, (DECK_Y + 3.4) / 2, mz]}>
                <boxGeometry args={[0.16, DECK_Y + 3.45, 0.16]} />
                <meshStandardMaterial
                  {...getMatProps("LIFT", "#082B55", 0.72, 0.34)}
                />
              </mesh>
            ))}
            {/* Lift cab visible inside glazed shaft */}
            <mesh position={[0, DECK_Y - 1.3, 0]}>
              <boxGeometry args={[1.9, 2.3, 1.9]} />
              <meshStandardMaterial
                {...getMatProps("LIFT", "#E2E8F0", 0.5, 0.35)}
              />
            </mesh>
            {/* Lift roof cap */}
            <mesh position={[0, DECK_Y + 3.52, 0]}>
              <boxGeometry args={[2.8, 0.22, 2.8]} />
              <meshStandardMaterial
                {...getMatProps("LIFT", "#082B55", 0.65, 0.35)}
              />
            </mesh>
          </group>
        </ExplodableNode>

        {/* OPTIONAL_ESCALATOR */}
        <ExplodableNode
          componentId="OPTIONAL_ESCALATOR"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
          visible={showEscalator}
        >
          <group position={[-HALF_SPAN - 0.6, 0, INTERNAL_HALF_W + 2.2]}>
            {/* Sloped escalator truss */}
            <mesh
              position={[4.6, DECK_Y / 2, 0.4]}
              rotation={[0, 0, -Math.atan2(DECK_Y, 9.5)]}
            >
              <boxGeometry args={[11.4, 0.78, 1.75]} />
              <meshStandardMaterial
                {...getMatProps("OPTIONAL_ESCALATOR", "#475569", 0.75, 0.3)}
              />
            </mesh>
            {/* Glass balustrade */}
            <mesh
              position={[4.6, DECK_Y / 2 + 0.88, 1.24]}
              rotation={[0, 0, -Math.atan2(DECK_Y, 9.5)]}
            >
              <boxGeometry args={[11.2, 0.95, 0.05]} />
              <meshStandardMaterial
                {...getMatProps("OPTIONAL_ESCALATOR", "#BAE6FD", 0.15, 0.1, {
                  transparent: true,
                  opacity: 0.45,
                })}
              />
            </mesh>
            {/* Escalator protective canopy */}
            <mesh
              position={[4.6, DECK_Y / 2 + 2.75, 0.4]}
              rotation={[0, 0, -Math.atan2(DECK_Y, 9.5)]}
            >
              <boxGeometry args={[11.8, 0.14, 2.2]} />
              <meshStandardMaterial
                {...getMatProps("OPTIONAL_ESCALATOR", roofColor, 0.55, 0.34)}
              />
            </mesh>
          </group>
        </ExplodableNode>
      </group>

      {/* ================================================================
          6. LIGHTING ASSEMBLY
      ================================================================ */}
      <group name="LIGHTING">
        <ExplodableNode
          componentId="LED_FIXTURES"
          mode={mode}
          explodeFactor={explodeFactor}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          reducedMotion={reducedMotion}
          onSelect={onSelectComponent}
          onHover={onHoverComponent}
        >
          {[-1.15, 1.15].map((z) => (
            <mesh key={z} position={[0, DECK_Y + HEADROOM + 0.32, z]}>
              <boxGeometry args={[SPAN - 0.8, 0.06, 0.09]} />
              <meshStandardMaterial
                {...getMatProps("LED_FIXTURES", "#FFF4DA", 0.1, 0.2, {
                  emissive: "#FFD48A",
                  emissiveIntensity: mode === "walkthrough" ? 1.4 : 0.9,
                })}
              />
            </mesh>
          ))}
        </ExplodableNode>
      </group>

      {/* ================================================================
          REPRESENTATIVE METRO STATION CONCOURSE CUTAWAY (STATION MODE)
      ================================================================ */}
      {mode === "station" && (
        <group name="STATION_INTERFACE_CONTEXT" position={[-HALF_SPAN - 4.4, 0, 0]}>
          {/* Elevated Station Concourse Deck */}
          <mesh position={[0, DECK_Y - 0.22, 0]}>
            <boxGeometry args={[8.4, 0.44, 11.5]} />
            <meshStandardMaterial
              color="#334E6F"
              metalness={0.2}
              roughness={0.75}
              clippingPlanes={clippingPlanes}
            />
          </mesh>
          {/* Station Support Viaduct Pier */}
          <mesh position={[-1.2, (DECK_Y - 0.4) / 2, 0]}>
            <boxGeometry args={[1.9, DECK_Y - 0.4, 2.4]} />
            <meshStandardMaterial
              color="#64748B"
              metalness={0.1}
              roughness={0.85}
            />
          </mesh>
          {/* Cutaway Rear Wall & Roof Canopy */}
          <mesh position={[0, DECK_Y + 4.4, 0]}>
            <boxGeometry args={[8.6, 0.32, 11.8]} />
            <meshStandardMaterial
              color="#1B3B66"
              metalness={0.4}
              roughness={0.5}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh position={[-4.1, DECK_Y + 2.1, 0]}>
            <boxGeometry args={[0.24, 4.4, 11.5]} />
            <meshStandardMaterial
              color="#0D2A4F"
              metalness={0.2}
              roughness={0.7}
            />
          </mesh>
          {/* Fare-Gate Boundary Row (Orange/Steel Turnstile Indicator) */}
          {[-3.2, -1.6, 0, 1.6, 3.2].map((z) => (
            <mesh key={z} position={[-1.6, DECK_Y + 0.52, z]}>
              <boxGeometry args={[0.95, 1.04, 0.28]} />
              <meshStandardMaterial
                color="#F58220"
                metalness={0.5}
                roughness={0.35}
              />
            </mesh>
          ))}
          {/* Highlighted Movement Joint & Flush Floor Transition Strip */}
          <mesh position={[4.25, DECK_Y + 0.04, 0]}>
            <boxGeometry args={[0.38, 0.09, INTERNAL_HALF_W * 2]} />
            <meshStandardMaterial
              color="#1E6B52"
              emissive="#1E6B52"
              emissiveIntensity={0.45}
            />
          </mesh>
          {/* Security Shutter Overhead Housing */}
          <mesh position={[4.1, DECK_Y + HEADROOM + 0.12, 0]}>
            <boxGeometry args={[0.45, 0.5, INTERNAL_HALF_W * 2 + 0.2]} />
            <meshStandardMaterial
              color="#F58220"
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

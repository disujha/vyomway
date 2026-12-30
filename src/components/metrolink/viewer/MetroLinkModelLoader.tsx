"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import {
  METROLINK_COMPONENTS,
  ML01_MODEL_INFO,
  type AssemblyGroup,
  type DesignConfig,
  type ViewerMode,
} from "@/lib/metrolink-v2-data";
import {
  MetroLinkModel,
  type MetroLinkModelProps,
} from "@/components/metrolink/viewer/MetroLinkModel";

const CANONICAL_COMP_MAP = new Map(METROLINK_COMPONENTS.map((c) => [c.id, c]));

/**
 * Resolves a clicked/traversed Three.js Object3D back to its canonical ML-01
 * component ID by walking up parent nodes (handles both direct meshes and
 * Blender multi-part empties/sub-meshes).
 */
export function resolveCanonicalComponentId(
  obj: THREE.Object3D | null
): string | null {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (CANONICAL_COMP_MAP.has(curr.name)) {
      return curr.name;
    }
    const extraId = curr.userData?.ml01_component;
    if (typeof extraId === "string" && CANONICAL_COMP_MAP.has(extraId)) {
      return extraId;
    }
    curr = curr.parent;
  }
  return null;
}

interface MetroLinkModelLoaderProps extends MetroLinkModelProps {
  /** Optional override GLB URL (defaults to /models/metrolink-ml01.glb). */
  externalGlbUrl?: string;
  onAssetSourceDetected?: (source: "glb" | "conceptual-procedural") => void;
}

interface ExternalGlbSceneProps {
  url: string;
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

function ExternalGlbScene({
  url,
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
}: ExternalGlbSceneProps) {
  const { scene } = useGLTF(url);

  // Clone scene + materials once per loaded asset so highlights/config never mutate Drei's cache
  const { clonedScene, basePositions, originalMatState } = useMemo(() => {
    const clone = scene.clone(true);
    const basePos = new Map<string, THREE.Vector3>();
    const origMat = new Map<
      string,
      {
        color: THREE.Color;
        emissive: THREE.Color;
        emissiveIntensity: number;
        opacity: number;
        transparent: boolean;
      }
    >();

    clone.traverse((obj) => {
      if (CANONICAL_COMP_MAP.has(obj.name)) {
        basePos.set(obj.name, obj.position.clone());
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        mats.forEach((m) => {
          const std = m as THREE.MeshStandardMaterial;
          if (std && "color" in std && std.color) {
            origMat.set(std.uuid, {
              color: std.color.clone(),
              emissive: std.emissive ? std.emissive.clone() : new THREE.Color(0),
              emissiveIntensity: std.emissiveIntensity ?? 0,
              opacity: std.opacity ?? 1,
              transparent: Boolean(std.transparent),
            });
          }
        });
      }
    });

    return {
      clonedScene: clone,
      basePositions: basePos,
      originalMatState: origMat,
    };
  }, [scene]);

  const clipPlanes = useMemo(() => (clipPlane ? [clipPlane] : []), [clipPlane]);
  const targetVecRef = useRef(new THREE.Vector3());

  // Apply Design Configuration Explorer visibility, finishes, selection highlights & clipping
  useEffect(() => {
    const showPerforated = config.enclosure !== "open";
    const showGlazing =
      config.enclosure === "selectively-glazed" ||
      config.finish === "selective-glazing";
    const showLift =
      config.access === "stairs-lift" ||
      config.access === "stairs-lift-escalator";
    const showEscalator = config.access === "stairs-lift-escalator";

    clonedScene.traverse((obj) => {
      // Variant sub-meshes (intermediate median pier vs clear-span diagonal truss bracing)
      const variant = obj.userData?.ml01_variant;
      if (variant === "intermediate") {
        obj.visible = config.structure === "intermediate";
        return;
      }
      if (variant === "clear-span") {
        obj.visible = config.structure === "clear-span";
        return;
      }

      const compId = resolveCanonicalComponentId(obj);
      const spec = compId ? CANONICAL_COMP_MAP.get(compId) : null;

      if (compId && obj.name === compId) {
        let vis = true;
        if (compId === "PERFORATED_PANELS" && !showPerforated) vis = false;
        if (compId === "SIDE_SCREENS" && !showPerforated) vis = false;
        if (compId === "GLAZING" && !showGlazing) vis = false;
        if (compId === "LIFT" && !showLift) vis = false;
        if (compId === "OPTIONAL_ESCALATOR" && !showEscalator) vis = false;

        if (isolatedComponentId && isolatedComponentId !== compId) vis = false;
        if (isolatedAssembly && spec && spec.assembly !== isolatedAssembly) {
          vis = false;
        }
        if (mode === "structure" && spec) {
          vis = spec.assembly === "STRUCTURE" || compId === "DECK_STRUCTURE";
        }
        obj.visible = vis;
      }

      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        const isZoneFocus =
          mode === "materials" &&
          highlightedMaterialZone !== null &&
          spec?.assembly === highlightedMaterialZone;
        const isZoneDimmed =
          mode === "materials" &&
          highlightedMaterialZone !== null &&
          spec?.assembly !== highlightedMaterialZone;

        for (const m of mats) {
          const std = m as THREE.MeshStandardMaterial;
          if (!std) continue;
          std.clippingPlanes = clipPlanes;
          std.clipShadows = true;

          const orig = originalMatState.get(std.uuid);
          if (!orig) continue;

          // Restore base color then apply finish selector overrides for roof & facade panels
          std.color.copy(orig.color);
          if (compId === "ROOF_PANELS") {
            if (config.finish === "coated-aluminium") std.color.set("#3B4A5A");
            else if (config.finish === "selective-glazing") std.color.set("#CBD5E1");
          } else if (compId === "PERFORATED_PANELS") {
            if (config.finish === "coated-aluminium") std.color.set("#4A5A6B");
            else if (config.finish === "selective-glazing") std.color.set("#B8C7D6");
          }

          if (std.emissive) {
            if (compId && compId === selectedComponentId) {
              std.emissive.set("#0879B9");
              std.emissiveIntensity = 0.48;
            } else if (compId && compId === hoveredComponentId) {
              std.emissive.set("#1E6B52");
              std.emissiveIntensity = 0.28;
            } else if (isZoneFocus) {
              std.emissive.set("#1E6B52");
              std.emissiveIntensity = 0.24;
            } else {
              std.emissive.copy(orig.emissive);
              std.emissiveIntensity = orig.emissiveIntensity;
            }
          }

          std.transparent = orig.transparent || isZoneDimmed;
          std.opacity = isZoneDimmed
            ? Math.min(orig.opacity, 0.22)
            : orig.opacity;
          std.needsUpdate = true;
        }
      }
    });
  }, [
    clonedScene,
    mode,
    config,
    selectedComponentId,
    hoveredComponentId,
    isolatedComponentId,
    isolatedAssembly,
    highlightedMaterialZone,
    clipPlanes,
    originalMatState,
  ]);

  // Smooth exploded-view offset animation on canonical GLB nodes
  useFrame((_, delta) => {
    clonedScene.traverse((obj) => {
      const spec = CANONICAL_COMP_MAP.get(obj.name);
      if (!spec) return;
      const base = basePositions.get(obj.name);
      if (!base) return;
      const target = targetVecRef.current.copy(base);
      if (mode === "exploded") {
        target.x += spec.explodeVector[0] * explodeFactor;
        target.y += spec.explodeVector[1] * explodeFactor;
        target.z += spec.explodeVector[2] * explodeFactor;
      }
      if (reducedMotion) {
        obj.position.copy(target);
      } else {
        obj.position.lerp(target, Math.min(1, delta * 7));
      }
    });
  });

  // Dispose cloned materials on unmount
  useEffect(() => {
    return () => {
      clonedScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [clonedScene]);

  return (
    <group>
      <primitive
        object={clonedScene}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          const id = resolveCanonicalComponentId(e.object);
          if (id) onSelectComponent(id);
        }}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          const id = resolveCanonicalComponentId(e.object);
          onHoverComponent(id);
          document.body.style.cursor = id ? "pointer" : "auto";
        }}
        onPointerOut={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          onHoverComponent(null);
          document.body.style.cursor = "auto";
        }}
      />

      {/* Illustrative Station Concourse Cutaway Context (STATION Mode) */}
      {mode === "station" && (
        <group name="STATION_INTERFACE_CONTEXT" position={[-19.4, 0, 0]}>
          <mesh position={[0, 5.78, 0]}>
            <boxGeometry args={[8.4, 0.44, 11.5]} />
            <meshStandardMaterial color="#334E6F" metalness={0.2} roughness={0.75} />
          </mesh>
          <mesh position={[-1.2, 2.8, 0]}>
            <boxGeometry args={[1.9, 5.6, 2.4]} />
            <meshStandardMaterial color="#64748B" metalness={0.1} roughness={0.85} />
          </mesh>
          <mesh position={[0, 10.4, 0]}>
            <boxGeometry args={[8.6, 0.32, 11.8]} />
            <meshStandardMaterial
              color="#1B3B66"
              metalness={0.4}
              roughness={0.5}
              transparent
              opacity={0.78}
            />
          </mesh>
          {[-3.2, -1.6, 0, 1.6, 3.2].map((z) => (
            <mesh key={z} position={[-1.6, 6.52, z]}>
              <boxGeometry args={[0.95, 1.04, 0.28]} />
              <meshStandardMaterial color="#F58220" metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
          <mesh position={[4.25, 6.04, 0]}>
            <boxGeometry args={[0.38, 0.09, 4.0]} />
            <meshStandardMaterial color="#1E6B52" emissive="#1E6B52" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[4.1, 9.07, 0]}>
            <boxGeometry args={[0.45, 0.5, 4.2]} />
            <meshStandardMaterial color="#F58220" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/**
 * Modular GLB / glTF asset loader pipeline.
 * Loads the verified Blender-authored ML-01 GLB (/models/metrolink-ml01.glb by
 * default, or an explicit override URL) via Drei useGLTF with full interactive
 * component picking, configurator sync, exploded view, and section clipping.
 * Falls back cleanly to the procedural MetroLinkModel if the GLB asset is unavailable.
 */
export function MetroLinkModelLoader({
  externalGlbUrl,
  onAssetSourceDetected,
  ...modelProps
}: MetroLinkModelLoaderProps) {
  const targetUrl = externalGlbUrl || ML01_MODEL_INFO.glbAssetPath;
  const [verifiedGlbUrl, setVerifiedGlbUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(targetUrl, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        if (res.ok) {
          setVerifiedGlbUrl(targetUrl);
          onAssetSourceDetected?.("glb");
        } else {
          setVerifiedGlbUrl(null);
          onAssetSourceDetected?.("conceptual-procedural");
        }
      })
      .catch(() => {
        if (!active) return;
        setVerifiedGlbUrl(null);
        onAssetSourceDetected?.("conceptual-procedural");
      });

    return () => {
      active = false;
    };
  }, [targetUrl, onAssetSourceDetected]);

  if (verifiedGlbUrl) {
    return (
      <ExternalGlbScene
        url={verifiedGlbUrl}
        mode={modelProps.mode}
        config={modelProps.config}
        selectedComponentId={modelProps.selectedComponentId}
        hoveredComponentId={modelProps.hoveredComponentId}
        isolatedComponentId={modelProps.isolatedComponentId}
        isolatedAssembly={modelProps.isolatedAssembly}
        highlightedMaterialZone={modelProps.highlightedMaterialZone}
        explodeFactor={modelProps.explodeFactor}
        clipPlane={modelProps.clipPlane}
        reducedMotion={modelProps.reducedMotion}
        onSelectComponent={modelProps.onSelectComponent}
        onHoverComponent={modelProps.onHoverComponent}
      />
    );
  }

  return <MetroLinkModel {...modelProps} />;
}

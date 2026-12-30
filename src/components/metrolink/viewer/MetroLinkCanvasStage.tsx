"use client";

import { Component, useMemo, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import type {
  AssemblyGroup,
  DesignConfig,
  ViewerMode,
} from "@/lib/metrolink-v2-data";
import { MetroLinkModelLoader } from "@/components/metrolink/viewer/MetroLinkModelLoader";
import {
  MetroLinkCamera,
  type CameraPreset,
} from "@/components/metrolink/viewer/MetroLinkCamera";

export interface MetroLinkCanvasStageProps {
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
  sectionPosition: number; // -1 to 1
  walkthroughProgress: number;
  walkthroughPlaying: boolean;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
  onHoverComponent: (id: string | null) => void;
  onWalkthroughProgressChange: (next: number) => void;
  onAssetSourceDetected: (source: "glb" | "conceptual-procedural") => void;
  onWebGLFailure?: () => void;
  externalGlbUrl?: string;
}

class WebGLErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function MetroLinkCanvasStage({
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
  onAssetSourceDetected,
  onWebGLFailure,
  externalGlbUrl,
}: MetroLinkCanvasStageProps) {
  const [contextLost, setContextLost] = useState(false);

  // Real-time WebGL2 local clipping plane for Section mode
  const clipPlane = useMemo(() => {
    if (mode !== "section") return null;
    if (sectionAxis === "transverse") {
      return new THREE.Plane(new THREE.Vector3(-1, 0, 0), sectionPosition * 14);
    }
    return new THREE.Plane(new THREE.Vector3(0, 0, -1), sectionPosition * 2.6);
  }, [mode, sectionAxis, sectionPosition]);

  if (contextLost) {
    return null;
  }

  return (
    <WebGLErrorBoundary
      onError={() => {
        setContextLost(true);
        onWebGLFailure?.();
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [23, 12.5, 22], fov: 38, near: 0.2, far: 180 }}
        gl={{
          antialias: true,
          powerPreference: "default",
          failIfMajorPerformanceCaveat: false,
          localClippingEnabled: true,
        }}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true;
          const dom = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
            onWebGLFailure?.();
          };
          dom.addEventListener("webglcontextlost", onLost, false);
        }}
        className="w-full h-full"
      >
        {/* Clean architectural studio lighting — crisp contrast, zero expensive shadow maps */}
        <color
          attach="background"
          args={[mode === "structure" ? "#061933" : "#0A2140"]}
        />
        <fog
          attach="fog"
          args={[mode === "structure" ? "#061933" : "#0A2140", 52, 118]}
        />
        <ambientLight intensity={0.62} />
        <hemisphereLight args={["#DCEEFF", "#1A2E47", 0.72]} />
        <directionalLight position={[26, 36, 20]} intensity={1.35} color="#FFF8EC" />
        <directionalLight position={[-22, 16, -18]} intensity={0.55} color="#A6D4FA" />

        {/* Ground datum plane & subtle arterial corridor reference markings */}
        <group position={[0, 0, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
            <planeGeometry args={[120, 120]} />
            <meshStandardMaterial color="#07182E" roughness={0.95} metalness={0.05} />
          </mesh>
          <gridHelper args={[90, 45, "#1E426E", "#122B4B"]} position={[0, 0.01, 0]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
            <planeGeometry args={[23, 56]} />
            <meshStandardMaterial color="#0F233B" roughness={0.92} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
            <planeGeometry args={[0.25, 56]} />
            <meshStandardMaterial color="#385A82" roughness={0.9} />
          </mesh>
        </group>

        {/* Master VYOMWAY MetroLink ML-01 Model (GLB pipeline + conceptual procedural fallback) */}
        <MetroLinkModelLoader
          externalGlbUrl={externalGlbUrl}
          mode={mode}
          config={config}
          selectedComponentId={selectedComponentId}
          hoveredComponentId={hoveredComponentId}
          isolatedComponentId={isolatedComponentId}
          isolatedAssembly={isolatedAssembly}
          highlightedMaterialZone={highlightedMaterialZone}
          explodeFactor={explodeFactor}
          clipPlane={clipPlane}
          reducedMotion={reducedMotion}
          onSelectComponent={onSelectComponent}
          onHoverComponent={onHoverComponent}
          onAssetSourceDetected={onAssetSourceDetected}
        />

        <MetroLinkCamera
          mode={mode}
          cameraPreset={cameraPreset}
          resetSignal={resetSignal}
          autoRotate={autoRotate}
          walkthroughProgress={walkthroughProgress}
          walkthroughPlaying={walkthroughPlaying}
          onWalkthroughProgressChange={onWalkthroughProgressChange}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}

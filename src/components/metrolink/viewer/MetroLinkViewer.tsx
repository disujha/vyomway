"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ML01_MODEL_INFO,
  type AssemblyGroup,
  type DesignConfig,
  type FinishOption,
  type ViewerMode,
} from "@/lib/metrolink-v2-data";
import { MetroLinkControls } from "@/components/metrolink/viewer/MetroLinkControls";
import { MetroLinkExplodedView } from "@/components/metrolink/viewer/MetroLinkExplodedView";
import { MetroLinkSectionView } from "@/components/metrolink/viewer/MetroLinkSectionView";
import { MetroLinkMaterialSelector } from "@/components/metrolink/viewer/MetroLinkMaterialSelector";
import { MetroLinkComponentInspector } from "@/components/metrolink/viewer/MetroLinkComponentInspector";
import { MetroLinkFallback } from "@/components/metrolink/viewer/MetroLinkFallback";
import { MetroLinkSoftware3DStage } from "@/components/metrolink/viewer/MetroLinkSoftware3DStage";
import type { CameraPreset } from "@/components/metrolink/viewer/MetroLinkCamera";

// Strict client-only rendering boundary: Three.js never touches Next.js SSR.
const MetroLinkCanvasStage = dynamic(
  () => import("@/components/metrolink/viewer/MetroLinkCanvasStage"),
  {
    ssr: false,
    loading: () => <MetroLinkFallback reason="loading" />,
  }
);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const opts = { failIfMajorPerformanceCaveat: false };
    const gl =
      canvas.getContext("webgl2", opts) ||
      canvas.getContext("webgl", opts) ||
      canvas.getContext("experimental-webgl", opts);
    if (!gl) return false;
    // Release the temporary probe context cleanly so no GPU context slot leaks
    (gl as WebGLRenderingContext)
      .getExtension("WEBGL_lose_context")
      ?.loseContext();
    return true;
  } catch {
    return false;
  }
}

interface MetroLinkViewerProps {
  mode: ViewerMode;
  onModeChange: (mode: ViewerMode) => void;
  config: DesignConfig;
  onConfigFinishChange: (finish: FinishOption) => void;
}

export function MetroLinkViewer({
  mode,
  onModeChange,
  config,
  onConfigFinishChange,
}: MetroLinkViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [assetSource, setAssetSource] = useState<"glb" | "conceptual-procedural">(
    "conceptual-procedural"
  );
  const [testGlbUrl, setTestGlbUrl] = useState<string | undefined>(undefined);

  // Core interactive engineering viewer state
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("perspective");
  const [resetSignal, setResetSignal] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);

  const [selectedComponentId, setSelectedComponentId] = useState<string>(
    "PRIMARY_GIRDER_LEFT"
  );
  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(
    null
  );
  const [isolatedComponentId, setIsolatedComponentId] = useState<string | null>(
    null
  );
  const [isolatedAssembly, setIsolatedAssembly] =
    useState<AssemblyGroup | null>(null);
  const [highlightedMaterialZone, setHighlightedMaterialZone] =
    useState<AssemblyGroup | null>(null);

  const [explodeFactor, setExplodeFactor] = useState(0.72);
  const [sectionAxis, setSectionAxis] = useState<"transverse" | "longitudinal">(
    "transverse"
  );
  const [sectionPosition, setSectionPosition] = useState(0.12);
  const [walkthroughProgress, setWalkthroughProgress] = useState(0.18);
  const [walkthroughPlaying, setWalkthroughPlaying] = useState(false);

  // Progressive lazy mount via IntersectionObserver + media query subscription
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setWebglAvailable(detectWebGLSupport());
          setReducedMotion(mq.matches);
          const params = new URLSearchParams(window.location.search);
          if (params.get("glbTest") === "1") {
            setTestGlbUrl("/models/ml01_pipeline_test.glb");
          }
          setInViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  const handleModeChange = (next: ViewerMode) => {
    onModeChange(next);
    setWalkthroughPlaying(false);
    setIsolatedComponentId(null);
    if (next !== "exploded") setIsolatedAssembly(null);
    if (next !== "materials") setHighlightedMaterialZone(null);
    if (next === "station") {
      setSelectedComponentId("BEARINGS");
    } else if (next === "structure") {
      setSelectedComponentId("PRIMARY_GIRDER_LEFT");
    }
  };

  const handleToggleIsolate = (id: string) => {
    setIsolatedComponentId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={containerRef}
      id="metrolink-3d-viewer"
      className="border border-border-grey bg-white shadow-[0_24px_60px_rgba(8,43,85,0.12)] overflow-hidden scroll-mt-24"
    >
      {/* Top Model Identity & Pipeline Status Strip */}
      <div className="bg-navy-dark text-white px-4 sm:px-6 py-3.5 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#4FB592]" aria-hidden="true" />
          <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.16em]">
            {ML01_MODEL_INFO.modelCode}
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8CD9BE]">
            {!webglAvailable
              ? "Interactive Software 3D Engine · Conceptual ML-01"
              : assetSource === "glb"
                ? "WebGL2 · glTF / GLB Asset Loaded"
                : "WebGL2 · Conceptual Procedural 3D Model · glTF Ready"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-white/65">
          <span>
            Config:{" "}
            <strong className="text-white">
              {config.structure === "clear-span"
                ? "Clear Span"
                : "Intermediate Piers"}
            </strong>{" "}
            &middot;{" "}
            <strong className="text-white">
              {config.enclosure.replace("-", " ")}
            </strong>{" "}
            &middot;{" "}
            <strong className="text-white">
              {config.access.replaceAll("-", " + ")}
            </strong>
          </span>
        </div>
      </div>

      {/* Mode Toolbar & Camera / Walkthrough Bar */}
      <MetroLinkControls
        mode={mode}
        onModeChange={handleModeChange}
        cameraPreset={cameraPreset}
        onCameraPresetChange={(preset) => {
          setCameraPreset(preset);
          setResetSignal((n) => n + 1);
        }}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((v) => !v)}
        onResetCamera={() => {
          setIsolatedComponentId(null);
          setIsolatedAssembly(null);
          setResetSignal((n) => n + 1);
        }}
        walkthroughProgress={walkthroughProgress}
        walkthroughPlaying={walkthroughPlaying}
        onWalkthroughProgressChange={setWalkthroughProgress}
        onToggleWalkthroughPlaying={() => setWalkthroughPlaying((p) => !p)}
      />

      {/* Contextual Mode Sub-Control Panels */}
      {mode === "exploded" && (
        <MetroLinkExplodedView
          explodeFactor={explodeFactor}
          onExplodeFactorChange={setExplodeFactor}
          isolatedAssembly={isolatedAssembly}
          onSelectAssembly={setIsolatedAssembly}
        />
      )}

      {mode === "section" && (
        <MetroLinkSectionView
          sectionAxis={sectionAxis}
          onSectionAxisChange={setSectionAxis}
          sectionPosition={sectionPosition}
          onSectionPositionChange={setSectionPosition}
        />
      )}

      {mode === "materials" && (
        <MetroLinkMaterialSelector
          finish={config.finish}
          onFinishChange={onConfigFinishChange}
          highlightedZone={highlightedMaterialZone}
          onHighlightZoneChange={setHighlightedMaterialZone}
        />
      )}

      {mode === "station" && (
        <div className="px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px]">
          <span className="text-[#8CD9BE] uppercase tracking-[0.12em]">
            Illustrative Station Interface Cutaway &middot; Green: Movement Joint &middot; Orange: Fare-Gate &amp; Overhead Security Shutter
          </span>
          <span className="text-white/60">
            Operator-specific &mdash; subject to metro authority approval
          </span>
        </div>
      )}

      {/* Main Viewer + Contextual Component Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive 3D Viewport (~67% width on desktop, full matched height) */}
        <div className="lg:col-span-8 relative h-[440px] sm:h-[540px] lg:h-auto lg:min-h-[680px] bg-[#0A2140]">
          {!inViewport ? (
            <MetroLinkFallback reason="loading" />
          ) : webglAvailable ? (
            <MetroLinkCanvasStage
              externalGlbUrl={testGlbUrl}
              mode={mode}
              config={config}
              cameraPreset={cameraPreset}
              resetSignal={resetSignal}
              autoRotate={autoRotate}
              selectedComponentId={selectedComponentId}
              hoveredComponentId={hoveredComponentId}
              isolatedComponentId={isolatedComponentId}
              isolatedAssembly={isolatedAssembly}
              highlightedMaterialZone={highlightedMaterialZone}
              explodeFactor={explodeFactor}
              sectionAxis={sectionAxis}
              sectionPosition={sectionPosition}
              walkthroughProgress={walkthroughProgress}
              walkthroughPlaying={walkthroughPlaying}
              reducedMotion={reducedMotion}
              onSelectComponent={setSelectedComponentId}
              onHoverComponent={setHoveredComponentId}
              onWalkthroughProgressChange={setWalkthroughProgress}
              onAssetSourceDetected={setAssetSource}
              onWebGLFailure={() => setWebglAvailable(false)}
            />
          ) : (
            <MetroLinkSoftware3DStage
              mode={mode}
              config={config}
              cameraPreset={cameraPreset}
              resetSignal={resetSignal}
              autoRotate={autoRotate}
              selectedComponentId={selectedComponentId}
              hoveredComponentId={hoveredComponentId}
              isolatedComponentId={isolatedComponentId}
              isolatedAssembly={isolatedAssembly}
              highlightedMaterialZone={highlightedMaterialZone}
              explodeFactor={explodeFactor}
              sectionAxis={sectionAxis}
              sectionPosition={sectionPosition}
              walkthroughProgress={walkthroughProgress}
              walkthroughPlaying={walkthroughPlaying}
              reducedMotion={reducedMotion}
              onSelectComponent={setSelectedComponentId}
              onHoverComponent={setHoveredComponentId}
              onWalkthroughProgressChange={setWalkthroughProgress}
            />
          )}

          {/* Restrained Bottom HUD Note Inside Active 3D Viewport */}
          {inViewport && (
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
              <span className="bg-[#051428]/85 border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/85 backdrop-blur-xs">
                30 m Ref. Crossing &middot; 3.5 m Clear Walk &middot; ~4.0 m Internal &middot; Conceptual Model
              </span>
              {isolatedComponentId && (
                <span className="bg-[#1E6B52]/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                  Isolated: {isolatedComponentId}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Contextual Engineering Component Inspector */}
        <div className="lg:col-span-4">
          <MetroLinkComponentInspector
            selectedComponentId={selectedComponentId}
            isolatedComponentId={isolatedComponentId}
            onSelectComponent={setSelectedComponentId}
            onToggleIsolate={handleToggleIsolate}
            onRestoreAll={() => {
              setIsolatedComponentId(null);
              setIsolatedAssembly(null);
            }}
          />
        </div>
      </div>
    </div>
  );
}

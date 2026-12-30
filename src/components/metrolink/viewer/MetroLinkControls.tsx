"use client";

import { Pause, Play, RotateCcw, RefreshCw } from "lucide-react";
import type { ViewerMode } from "@/lib/metrolink-v2-data";
import type { CameraPreset } from "@/components/metrolink/viewer/MetroLinkCamera";

const MODE_TABS: { id: ViewerMode; label: string }[] = [
  { id: "exterior", label: "EXTERIOR" },
  { id: "walkthrough", label: "WALKTHROUGH" },
  { id: "structure", label: "STRUCTURE" },
  { id: "exploded", label: "EXPLODED" },
  { id: "section", label: "SECTION" },
  { id: "station", label: "STATION" },
  { id: "materials", label: "MATERIALS" },
];

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "perspective", label: "3/4 Perspective" },
  { id: "aerial", label: "Aerial" },
  { id: "side", label: "Elevation" },
  { id: "end", label: "Corridor Axis" },
];

interface MetroLinkControlsProps {
  mode: ViewerMode;
  onModeChange: (mode: ViewerMode) => void;
  cameraPreset: CameraPreset;
  onCameraPresetChange: (preset: CameraPreset) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  onResetCamera: () => void;
  walkthroughProgress: number;
  walkthroughPlaying: boolean;
  onWalkthroughProgressChange: (val: number) => void;
  onToggleWalkthroughPlaying: () => void;
}

export function MetroLinkControls({
  mode,
  onModeChange,
  cameraPreset,
  onCameraPresetChange,
  autoRotate,
  onToggleAutoRotate,
  onResetCamera,
  walkthroughProgress,
  walkthroughPlaying,
  onWalkthroughProgressChange,
  onToggleWalkthroughPlaying,
}: MetroLinkControlsProps) {
  return (
    <div className="bg-[#051428] border-b border-white/12">
      {/* Primary Engineering Mode Toolbar */}
      <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="3D viewer inspection modes"
          className="flex flex-wrap items-center gap-1"
        >
          {MODE_TABS.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onModeChange(tab.id)}
                className={`px-3 sm:px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? "bg-white text-navy font-bold"
                    : "text-white/72 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Camera Utility Actions */}
        <div className="flex items-center gap-2">
          {mode !== "walkthrough" && (
            <button
              type="button"
              onClick={onToggleAutoRotate}
              aria-pressed={autoRotate}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                autoRotate
                  ? "border-[#4FB592] bg-[#1E6B52]/35 text-[#8CD9BE]"
                  : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"
              }`}
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              Auto-Orbit
            </button>
          )}
          <button
            type="button"
            onClick={onResetCamera}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/75 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset View
          </button>
        </div>
      </div>

      {/* Contextual Secondary Strip (Exterior Presets OR Guided Walkthrough Controls) */}
      {mode === "exterior" && (
        <div className="px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mr-2">
              Camera Preset:
            </span>
            {CAMERA_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onCameraPresetChange(p.id)}
                className={`px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer ${
                  cameraPreset === p.id
                    ? "bg-infra-blue text-white font-semibold"
                    : "bg-white/6 text-white/72 hover:bg-white/14 hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-white/50">
            Drag to rotate &middot; Scroll to zoom &middot; Right-drag to pan &middot; Click any element to inspect
          </span>
        </div>
      )}

      {mode === "walkthrough" && (
        <div className="px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onToggleWalkthroughPlaying}
            className="inline-flex items-center gap-1.5 bg-[#1E6B52] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white hover:bg-[#268466] transition-colors cursor-pointer"
          >
            {walkthroughPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                Pause Walk
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                Walk Corridor
              </>
            )}
          </button>
          <div className="flex items-center gap-3 flex-1 min-w-[200px] max-w-md">
            <label
              htmlFor="walkthrough-scrubber"
              className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/70 shrink-0"
            >
              Deck Position: {Math.round(walkthroughProgress * 30)} m / 30 m
            </label>
            <input
              id="walkthrough-scrubber"
              type="range"
              min={0}
              max={100}
              value={Math.round(walkthroughProgress * 100)}
              onChange={(e) =>
                onWalkthroughProgressChange(Number(e.target.value) / 100)
              }
              className="w-full accent-[#4FB592] cursor-pointer"
            />
          </div>
          <span className="font-mono text-[10px] text-[#8CD9BE]">
            Eye-level 1.65 m &middot; ~4.0 m internal width / 3.5 m clear path
          </span>
        </div>
      )}
    </div>
  );
}

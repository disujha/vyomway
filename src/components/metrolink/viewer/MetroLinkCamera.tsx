"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ViewerMode } from "@/lib/metrolink-v2-data";

export type CameraPreset = "perspective" | "aerial" | "side" | "end";

interface MetroLinkCameraProps {
  mode: ViewerMode;
  cameraPreset: CameraPreset;
  resetSignal: number;
  autoRotate: boolean;
  walkthroughProgress: number; // 0 to 1 along 30m deck
  walkthroughPlaying: boolean;
  onWalkthroughProgressChange: (next: number) => void;
  reducedMotion: boolean;
}

const PRESET_VIEWS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  perspective: { pos: [31, 15.5, 29], target: [1, 6.0, 0] },
  aerial: { pos: [20, 34, 32], target: [1, 5.0, 0] },
  side: { pos: [0, 7.5, 42], target: [0, 6.4, 0] },
  end: { pos: [36, 8.6, 5], target: [0, 6.6, 0] },
};

const MODE_VIEWS: Partial<
  Record<
    ViewerMode,
    { pos: [number, number, number]; target: [number, number, number] }
  >
> = {
  structure: { pos: [20, 10.5, 20], target: [0, 5.4, 0] },
  exploded: { pos: [25, 16, 26], target: [0, 6.8, 0] },
  section: { pos: [15, 9.2, 19], target: [0, 6.5, 0] },
  station: { pos: [-11, 11.5, 21], target: [-15, 6.5, 0] },
  materials: { pos: [17, 10.2, 16], target: [0, 6.8, 0] },
};

export function MetroLinkCamera({
  mode,
  cameraPreset,
  resetSignal,
  autoRotate,
  walkthroughProgress,
  walkthroughPlaying,
  onWalkthroughProgressChange,
  reducedMotion,
}: MetroLinkCameraProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const targetPos = useRef(new THREE.Vector3(23, 12.5, 22));
  const targetLook = useRef(new THREE.Vector3(0, 6.2, 0));
  const isTransitioning = useRef(true);
  const walkRef = useRef(walkthroughProgress);

  useEffect(() => {
    walkRef.current = walkthroughProgress;
  }, [walkthroughProgress]);

  useEffect(() => {
    if (mode === "walkthrough") {
      isTransitioning.current = false;
      return;
    }
    const modeOverride = MODE_VIEWS[mode];
    const view =
      mode === "exterior" || !modeOverride
        ? PRESET_VIEWS[cameraPreset]
        : modeOverride;
    targetPos.current.set(...view.pos);
    targetLook.current.set(...view.target);
    isTransitioning.current = true;
  }, [mode, cameraPreset, resetSignal]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (mode === "walkthrough") {
      if (walkthroughPlaying && !reducedMotion) {
        const next = (walkRef.current + delta * 0.065) % 1;
        walkRef.current = next;
        onWalkthroughProgressChange(next);
      }
      const xPos = -13.2 + walkRef.current * 26.4;
      const desiredCam = new THREE.Vector3(xPos, 7.65, 0.05);
      const desiredLook = new THREE.Vector3(xPos + 4.5, 7.55, 0);
      if (reducedMotion) {
        camera.position.copy(desiredCam);
        if (controls) {
          controls.target.copy(desiredLook);
          controls.update();
        }
      } else {
        camera.position.lerp(desiredCam, Math.min(1, delta * 6));
        if (controls) {
          controls.target.lerp(desiredLook, Math.min(1, delta * 6));
          controls.update();
        }
      }
      return;
    }

    if (isTransitioning.current) {
      if (reducedMotion) {
        camera.position.copy(targetPos.current);
        if (controls) controls.target.copy(targetLook.current);
        isTransitioning.current = false;
      } else {
        const step = Math.min(1, delta * 5.2);
        camera.position.lerp(targetPos.current, step);
        if (controls) controls.target.lerp(targetLook.current, step);
        if (
          camera.position.distanceTo(targetPos.current) < 0.08 &&
          (!controls || controls.target.distanceTo(targetLook.current) < 0.08)
        ) {
          isTransitioning.current = false;
        }
      }
    }

    controls?.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      autoRotate={autoRotate && mode !== "walkthrough" && !reducedMotion}
      autoRotateSpeed={0.65}
      minDistance={mode === "walkthrough" ? 1 : 6}
      maxDistance={62}
      maxPolarAngle={Math.PI / 2 - 0.03}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

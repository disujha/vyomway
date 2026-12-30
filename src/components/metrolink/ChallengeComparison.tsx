"use client";

import { useState, useRef, useCallback, type PointerEvent } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

const BEFORE_POINTS = [
  "Busy arterial road",
  "Fragmented footpaths",
  "Unprotected pedestrian movement",
  "Multiple road crossings",
  "Weather exposure",
];

const AFTER_POINTS = [
  "Direct elevated walkway",
  "Protected walking environment",
  "Clear station connection",
  "Accessible vertical movement",
  "Better urban integration",
];

export function ChallengeComparison() {
  const [split, setSplit] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(92, Math.max(8, Math.round(pct))));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-8">
      {/* Quick View Switcher Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex border border-border-grey bg-light-grey p-1"
          role="group"
          aria-label="Comparison view presets"
        >
          <button
            type="button"
            onClick={() => setSplit(88)}
            className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
              split >= 75
                ? "bg-navy text-white font-semibold"
                : "text-graphite hover:text-navy"
            }`}
          >
            Disconnected Access
          </button>
          <button
            type="button"
            onClick={() => setSplit(50)}
            className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
              split > 25 && split < 75
                ? "bg-navy text-white font-semibold"
                : "text-graphite hover:text-navy"
            }`}
          >
            50 / 50 Split
          </button>
          <button
            type="button"
            onClick={() => setSplit(12)}
            className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
              split <= 25
                ? "bg-urban-green text-white font-semibold"
                : "text-graphite hover:text-navy"
            }`}
          >
            Integrated Connection
          </button>
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel-grey">
          Drag divider or use slider to compare
        </span>
      </div>

      {/* Interactive Split-Screen Architectural Comparison */}
      <div className="space-y-3">
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-border-grey bg-navy select-none touch-none cursor-ew-resize"
        >
          {/* RIGHT / BASE LAYER: Integrated Pedestrian Connection */}
          <Image
            src="/images/metrolink/aerial-view.webp"
            alt="Conceptual architectural view of an integrated VYOMWAY MetroLink elevated pedestrian connection spanning a Mumbai arterial road directly between a Metro station and commercial development"
            fill
            sizes="(max-width: 1380px) 100vw, 1380px"
            draggable={false}
            className="object-cover object-center"
          />

          {/* LEFT / CLIPPED LAYER: Disconnected Urban Access */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <Image
              src="/images/metrolink/challenge-before.webp"
              alt="Street-level view of disconnected urban access outside an elevated Mumbai Metro station with busy multi-lane arterial traffic and fragmented unprotected footpaths"
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              draggable={false}
              className="object-cover object-center"
            />
          </div>

          {/* Corner Status Badges */}
          <div className="pointer-events-none absolute top-4 left-4 z-10 bg-navy/90 px-3 py-1.5 backdrop-blur-xs border border-white/15">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
              Disconnected Access
            </span>
          </div>
          <div className="pointer-events-none absolute top-4 right-4 z-10 bg-urban-green/95 px-3 py-1.5 backdrop-blur-xs border border-white/20">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
              Integrated Connection (Concept)
            </span>
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_16px_rgba(5,29,59,0.75)]"
            style={{ left: `${split}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lg">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Accessible Keyboard Range Control */}
        <div className="flex items-center gap-4">
          <label
            htmlFor="challenge-split-range"
            className="sr-only"
          >
            Adjust comparison between disconnected urban access and integrated pedestrian connection
          </label>
          <input
            id="challenge-split-range"
            type="range"
            min={8}
            max={92}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="w-full accent-navy cursor-pointer"
          />
        </div>
      </div>

      {/* Side-by-Side Structured Comparison Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 border border-border-grey">
        <div className="bg-light-grey/70 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-border-grey">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-steel-grey">
            Existing Condition &middot; Disconnected Urban Access
          </p>
          <ul className="mt-5 space-y-3">
            {BEFORE_POINTS.map((point, idx) => (
              <li
                key={point}
                className="flex items-baseline gap-3.5 text-[15.5px] text-graphite"
              >
                <span className="font-mono text-[11px] text-steel-grey/75 shrink-0">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 sm:p-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-urban-green">
            Proposed Concept &middot; Integrated Pedestrian Connection
          </p>
          <ul className="mt-5 space-y-3">
            {AFTER_POINTS.map((point, idx) => (
              <li
                key={point}
                className="flex items-baseline gap-3.5 text-[15.5px] font-medium text-navy"
              >
                <span className="font-mono text-[11px] font-semibold text-urban-green shrink-0">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

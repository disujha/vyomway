"use client";

import { useState } from "react";

interface JourneyPoint {
  id: string;
  index: string;
  title: string;
  annotation: string;
  detail: string;
}

const JOURNEY_POINTS: JourneyPoint[] = [
  {
    id: "metro-station",
    index: "01",
    title: "Metro Station",
    annotation: "CONCOURSE INTERFACE",
    detail:
      "Departure begins at concourse or entry level, avoiding unnecessary descent to congested street footpaths.",
  },
  {
    id: "pedestrian-connection",
    index: "02",
    title: "Pedestrian Connection",
    annotation: "ELEVATED CORRIDOR",
    detail:
      "A sheltered, grade-separated span carries daily foot traffic safely across arterial roads, rail lines, or urban drains.",
  },
  {
    id: "access-transfer",
    index: "03",
    title: "Access / Transfer Point",
    annotation: "VERTICAL CIRCULATION",
    detail:
      "Integrated lifts, escalators, and sheltered transfer zones reconcile level differences cleanly for every commuter.",
  },
  {
    id: "development",
    index: "04",
    title: "Development",
    annotation: "DESTINATION ARRIVAL",
    detail:
      "Direct landing at the township boundary, podium, or commercial plaza completes a continuous urban journey.",
  },
];

function ArchitecturalMicroDrawing({
  id,
  active,
}: {
  id: string;
  active: boolean;
}) {
  const primary = "#082B55";
  const accent = active ? "#0879B9" : "#7D8B99";
  const highlight = active ? "#F58220" : "#0879B9";

  switch (id) {
    case "metro-station":
      return (
        <svg viewBox="0 0 120 76" className="h-[68px] w-[108px]" aria-hidden="true">
          {/* Isometric-inspired architectural metro concourse elevation */}
          <line x1="6" y1="68" x2="114" y2="68" stroke="#CBD4DD" strokeWidth="1" />
          <path d="M 16 46 L 104 46 L 104 22 L 16 22 Z" fill="#FFFFFF" stroke={primary} strokeWidth="1.4" />
          <path d="M 10 22 L 110 22 L 102 12 L 18 12 Z" fill={primary} fillOpacity={active ? "0.1" : "0.04"} stroke={primary} strokeWidth="1.2" />
          <line x1="28" y1="46" x2="28" y2="68" stroke={primary} strokeWidth="2" />
          <line x1="92" y1="46" x2="92" y2="68" stroke={primary} strokeWidth="2" />
          {/* Glazed concourse bays */}
          <rect x="26" y="27" width="16" height="13" fill="none" stroke={accent} strokeWidth="1.1" />
          <rect x="52" y="27" width="16" height="13" fill="none" stroke={accent} strokeWidth="1.1" />
          <rect x="78" y="27" width="16" height="13" fill="none" stroke={accent} strokeWidth="1.1" />
          {/* Concourse datum line */}
          <line x1="16" y1="42" x2="104" y2="42" stroke={highlight} strokeWidth="1.5" />
        </svg>
      );
    case "pedestrian-connection":
      return (
        <svg viewBox="0 0 120 76" className="h-[68px] w-[108px]" aria-hidden="true">
          <line x1="6" y1="68" x2="114" y2="68" stroke="#CBD4DD" strokeWidth="1" />
          {/* Roadway dashed marker beneath span */}
          <line x1="34" y1="65" x2="86" y2="65" stroke="#9AA5B1" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Pier supports */}
          <path d="M 24 44 L 19 68" stroke={primary} strokeWidth="1.8" />
          <path d="M 96 44 L 101 68" stroke={primary} strokeWidth="1.8" />
          {/* Covered truss span */}
          <rect x="10" y="25" width="100" height="19" fill="#FFFFFF" stroke={primary} strokeWidth="1.4" />
          <line x1="10" y1="21" x2="110" y2="21" stroke={accent} strokeWidth="1.4" />
          {/* Diagonal architectural truss lines */}
          <path d="M 18 44 L 34 25 L 50 44 L 66 25 L 82 44 L 98 25" fill="none" stroke={accent} strokeWidth="1" />
          {/* Deck route highlight */}
          <line x1="10" y1="44" x2="110" y2="44" stroke={highlight} strokeWidth="1.8" />
        </svg>
      );
    case "access-transfer":
      return (
        <svg viewBox="0 0 120 76" className="h-[68px] w-[108px]" aria-hidden="true">
          <line x1="6" y1="68" x2="114" y2="68" stroke="#CBD4DD" strokeWidth="1" />
          {/* Terminal pavilion frame */}
          <rect x="20" y="16" width="80" height="52" fill="#FFFFFF" stroke={primary} strokeWidth="1.4" />
          <line x1="14" y1="16" x2="106" y2="16" stroke={primary} strokeWidth="2" />
          {/* Lift core */}
          <rect x="30" y="22" width="22" height="46" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.2" />
          <rect x="35" y="34" width="12" height="14" fill="none" stroke={highlight} strokeWidth="1.5" />
          {/* Escalator diagonal */}
          <line x1="62" y1="30" x2="90" y2="62" stroke={primary} strokeWidth="2.2" />
          <line x1="62" y1="25" x2="90" y2="57" stroke={accent} strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 76" className="h-[68px] w-[108px]" aria-hidden="true">
          <line x1="6" y1="68" x2="114" y2="68" stroke="#CBD4DD" strokeWidth="1" />
          {/* Entry canopy */}
          <line x1="14" y1="54" x2="36" y2="54" stroke={highlight} strokeWidth="1.8" />
          <line x1="25" y1="54" x2="25" y2="68" stroke={accent} strokeWidth="1.2" />
          {/* Primary residential / commercial tower */}
          <rect x="36" y="14" width="34" height="54" fill="#FFFFFF" stroke={primary} strokeWidth="1.4" />
          {[22, 30, 38, 46, 54].map((y) => (
            <line key={y} x1="42" y1={y} x2="64" y2={y} stroke={accent} strokeWidth="1.1" />
          ))}
          {/* Secondary urban block */}
          <rect x="76" y="28" width="30" height="40" fill={primary} fillOpacity={active ? "0.08" : "0.03"} stroke={primary} strokeWidth="1.4" />
          {[36, 44, 52].map((y) => (
            <line key={y} x1="82" y1={y} x2="100" y2={y} stroke={accent} strokeWidth="1.1" />
          ))}
        </svg>
      );
  }
}

export function InteractiveCorridorDiagram() {
  const [activeId, setActiveId] = useState<string>(JOURNEY_POINTS[0].id);
  const activePoint =
    JOURNEY_POINTS.find((point) => point.id === activeId) || JOURNEY_POINTS[0];

  return (
    <div className="w-full">
      {/* Desktop Horizontal Fine-Line Architectural Illustration */}
      <div className="hidden lg:block">
        <div
          className="relative pt-2 pb-8"
          role="tablist"
          aria-label="Continuous station-to-development journey"
        >
          {/* Continuous architectural route hairline */}
          <div
            className="absolute left-[10%] right-[10%] top-[106px] h-[1px] bg-border-grey"
            aria-hidden="true"
          />
          <div
            className="absolute left-[10%] right-[10%] top-[106px] h-[1px] border-t border-dashed border-infra-blue/50"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-8 relative">
            {JOURNEY_POINTS.map((point) => {
              const isActive = point.id === activeId;
              return (
                <button
                  key={point.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveId(point.id)}
                  onFocus={() => setActiveId(point.id)}
                  onClick={() => setActiveId(point.id)}
                  className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-infra-blue focus-visible:outline-offset-4"
                >
                  <div className="flex items-end justify-between pb-4">
                    <ArchitecturalMicroDrawing id={point.id} active={isActive} />
                    <span
                      className={`font-mono text-[11px] font-medium transition-colors ${
                        isActive ? "text-infra-blue" : "text-graphite/55"
                      }`}
                    >
                      {point.index}
                    </span>
                  </div>

                  {/* Node Marker on Route Line */}
                  <div className="relative flex items-center h-6">
                    <span
                      className={`h-3 w-3 rounded-full border-2 transition-colors ${
                        isActive
                          ? "bg-energy-orange border-energy-orange"
                          : "bg-white border-navy group-hover:border-infra-blue"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-4 pr-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-graphite/70">
                      {point.annotation}
                    </p>
                    <p
                      className={`mt-1.5 font-heading text-[18px] font-semibold transition-colors ${
                        isActive
                          ? "text-navy"
                          : "text-navy/75 group-hover:text-navy"
                      }`}
                    >
                      {point.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Restrained Technical Note Strip */}
        <div
          role="tabpanel"
          className="border-t border-border-grey pt-6 grid grid-cols-12 gap-8 items-baseline"
        >
          <div className="col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
              Point {activePoint.index} &middot; {activePoint.title}
            </span>
          </div>
          <p className="col-span-9 text-[16px] leading-[1.7] text-navy">
            {activePoint.detail}
          </p>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Architectural Route */}
      <div className="lg:hidden border-t border-border-grey divide-y divide-border-grey">
        {JOURNEY_POINTS.map((point) => {
          const isActive = point.id === activeId;
          return (
            <button
              key={point.id}
              type="button"
              aria-expanded={isActive}
              onClick={() => setActiveId(point.id)}
              className="w-full py-6 text-left flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                      isActive ? "bg-energy-orange" : "bg-navy/35"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-graphite/70">
                      {point.index} &middot; {point.annotation}
                    </p>
                    <p className="mt-0.5 font-heading text-[19px] font-semibold text-navy">
                      {point.title}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 scale-75 origin-right">
                  <ArchitecturalMicroDrawing id={point.id} active={isActive} />
                </div>
              </div>

              {isActive && (
                <p className="pl-6 text-[16px] leading-[1.68] text-graphite">
                  {point.detail}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

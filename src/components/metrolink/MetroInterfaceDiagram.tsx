"use client";

import { useState } from "react";
import Image from "next/image";

type InterfaceMode = "station" | "podium";

interface InterfacePoint {
  code: string;
  label: string;
  detail: string;
  cx: number;
  cy: number;
}

const STATION_POINTS: InterfacePoint[] = [
  {
    code: "01",
    label: "Station Concourse",
    detail:
      "Elevated concourse structural deck aligned with bridge arrival datum.",
    cx: 120,
    cy: 222,
  },
  {
    code: "02",
    label: "Unpaid Passenger Area",
    detail:
      "Public concourse circulation zone (where applicable under station layout) allowing direct walkway access before ticketing.",
    cx: 215,
    cy: 256,
  },
  {
    code: "03",
    label: "Fare-Gate Boundary",
    detail:
      "Clear physical separation between unpaid walkway transition and paid station platform concourse.",
    cx: 155,
    cy: 175,
  },
  {
    code: "04",
    label: "Security Shutter",
    detail:
      "Motorised overhead fire/security shutter (where required by operator) isolating the station outside operating hours.",
    cx: 332,
    cy: 142,
  },
  {
    code: "05",
    label: "CCTV & Surveillance Integration",
    detail:
      "Recessed portal cameras and lighting coordinated with transit security visibility protocols.",
    cx: 374,
    cy: 122,
  },
  {
    code: "06",
    label: "Floor-Level Transition",
    detail:
      "Flush, step-free slip-resistant threshold plate with continuous tactile guidance paving.",
    cx: 356,
    cy: 266,
  },
  {
    code: "07",
    label: "Movement Joint",
    detail:
      "Engineered seismic and thermal expansion joint isolating bridge structural loads from the station frame.",
    cx: 392,
    cy: 282,
  },
  {
    code: "08",
    label: "Bridge Structural Landing",
    detail:
      "Dedicated independent support pier or engineered corbel bearing carrying bridge dead and live loads.",
    cx: 432,
    cy: 318,
  },
  {
    code: "09",
    label: "Accessible Passage",
    detail:
      "Generous barrier-free clear passage with dual handrails and weather-protected canopy seal.",
    cx: 560,
    cy: 218,
  },
];

const PODIUM_POINTS: InterfacePoint[] = [
  {
    code: "01",
    label: "Elevated Corridor Approach",
    detail:
      "Curved-canopy MetroLink bridge span approaching commercial development setback cleanly.",
    cx: 165,
    cy: 212,
  },
  {
    code: "02",
    label: "Independent Support & Bearing",
    detail:
      "Structural support column and elastomeric bearings preventing lateral load transfer into the tower frame.",
    cx: 310,
    cy: 320,
  },
  {
    code: "03",
    label: "Thermal & Seismic Joint",
    detail:
      "Flush architectural movement joint bridging differential settlement between bridge pier and building podium.",
    cx: 352,
    cy: 274,
  },
  {
    code: "04",
    label: "Weatherproof Canopy Seal",
    detail:
      "Flexible flashing and rain-deflection hood maintaining monsoon-tight transition at the facade opening.",
    cx: 374,
    cy: 132,
  },
  {
    code: "05",
    label: "Podium Arrival & Security Zone",
    detail:
      "Controlled lobby vestibule with turnstiles, CCTV coverage, and direct elevator bank access.",
    cx: 520,
    cy: 244,
  },
];

export function MetroInterfaceDiagram() {
  const [mode, setMode] = useState<InterfaceMode>("station");
  const [activeCode, setActiveCode] = useState<string>("07");

  const points = mode === "station" ? STATION_POINTS : PODIUM_POINTS;
  const activePoint =
    points.find((p) => p.code === activeCode) ?? points[0];

  const handleModeChange = (next: InterfaceMode) => {
    setMode(next);
    setActiveCode(next === "station" ? "07" : "03");
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex border border-white/20 bg-white/5 p-1"
          role="tablist"
          aria-label="Interface connection type"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "station"}
            onClick={() => handleModeChange("station")}
            className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
              mode === "station"
                ? "bg-white text-navy font-semibold"
                : "text-white/75 hover:text-white"
            }`}
          >
            01 &middot; Metro Station Concourse Cutaway
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "podium"}
            onClick={() => handleModeChange("podium")}
            className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
              mode === "podium"
                ? "bg-white text-navy font-semibold"
                : "text-white/75 hover:text-white"
            }`}
          >
            02 &middot; Commercial Building Podium Interface
          </button>
        </div>

        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/60">
          Select numbered callouts to inspect interface details
        </span>
      </div>

      {/* Main Cutaway Technical Diagram + Architectural Visual Companion */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Precision Architectural Cutaway SVG */}
        <div className="lg:col-span-8 border border-white/15 bg-[#081F3D] p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/12">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8CD9BE]">
              {mode === "station"
                ? "CUTAWAY SECTION · METRO STATION CONCOURSE INTERFACE"
                : "CUTAWAY SECTION · COMMERCIAL BUILDING PODIUM INTERFACE"}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
              Illustrative Schematic
            </span>
          </div>

          <svg
            viewBox="0 0 720 380"
            role="img"
            aria-label={
              mode === "station"
                ? "Architectural cutaway illustration of VYOMWAY MetroLink entering a Metro station concourse showing unpaid passenger area, fare-gate boundary, movement joint, structural landing, security shutter, CCTV, and accessible floor transition"
                : "Architectural cutaway illustration of VYOMWAY MetroLink connecting to a commercial building podium showing independent support pier, thermal and seismic joint, canopy weather seal, and lobby arrival zone"
            }
            className="w-full h-auto my-4"
          >
            <defs>
              <pattern
                id="dark-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.06"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="720" height="380" fill="url(#dark-grid)" />

            {mode === "station" ? (
              <>
                {/* Metro Station Structure (Left Half) */}
                <rect
                  x="30"
                  y="44"
                  width="304"
                  height="232"
                  fill="#0D2F59"
                  stroke="#4A74A5"
                  strokeWidth="1.5"
                />
                {/* Station Roof Truss */}
                <path
                  d="M 24,54 Q 182,18 340,54"
                  fill="none"
                  stroke="#79C4EC"
                  strokeWidth="3"
                />
                {/* Paid vs Unpaid Concourse Shading */}
                <rect
                  x="32"
                  y="112"
                  width="120"
                  height="156"
                  fill="#082447"
                  opacity="0.75"
                />
                <rect
                  x="154"
                  y="112"
                  width="178"
                  height="156"
                  fill="#123A6B"
                  opacity="0.65"
                />
                {/* Fare-Gate Boundary Line */}
                <line
                  x1="154"
                  y1="112"
                  x2="154"
                  y2="268"
                  stroke="#F58220"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                {/* Fare Gate Turnstile Silhouettes */}
                <rect x="148" y="218" width="12" height="50" fill="#F58220" opacity="0.85" />
                <text
                  x="92"
                  y="96"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                  fill="#94A3B8"
                >
                  PAID CONCOURSE
                </text>
                <text
                  x="244"
                  y="96"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                  fill="#8CD9BE"
                >
                  UNPAID PASSENGER AREA
                </text>

                {/* Concourse Floor Slab */}
                <rect
                  x="30"
                  y="268"
                  width="326"
                  height="18"
                  fill="#3B5B82"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                {/* Station Support Pier */}
                <rect
                  x="90"
                  y="286"
                  width="46"
                  height="74"
                  fill="#234268"
                  stroke="#4A74A5"
                  strokeWidth="1.2"
                />

                {/* Security Shutter Box at Portal */}
                <rect
                  x="324"
                  y="128"
                  width="18"
                  height="32"
                  fill="#F58220"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />
                <line
                  x1="333"
                  y1="160"
                  x2="333"
                  y2="266"
                  stroke="#F58220"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />

                {/* CCTV Dome Unit */}
                <circle cx="374" cy="130" r="6" fill="#8CD9BE" />

                {/* MetroLink Elevated Bridge Entering (Right Half) */}
                {/* Curved Canopy */}
                <path
                  d="M 342,118 Q 520,104 694,116 L 694,130 Q 520,118 342,130 Z"
                  fill="#DCE7F3"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                {/* Facade Perforated Panels */}
                <rect
                  x="398"
                  y="144"
                  width="292"
                  height="122"
                  fill="#173D6E"
                  fillOpacity="0.65"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                {/* Bridge Arch Ribs */}
                {[425, 495, 565, 635].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="128"
                    x2={x}
                    y2="268"
                    stroke="#79C4EC"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                  />
                ))}

                {/* Flush Floor Level Transition & Movement Joint */}
                <rect
                  x="356"
                  y="268"
                  width="34"
                  height="14"
                  fill="#8CD9BE"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                />
                {/* Bridge Primary Girder & Composite Deck */}
                <rect
                  x="390"
                  y="268"
                  width="304"
                  height="26"
                  fill="#295282"
                  stroke="#79C4EC"
                  strokeWidth="1.3"
                />
                {/* Elastomeric Bearing & Bridge Landing Column */}
                <rect
                  x="414"
                  y="294"
                  width="34"
                  height="10"
                  fill="#4FB592"
                />
                <rect
                  x="410"
                  y="304"
                  width="42"
                  height="56"
                  fill="#33537B"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                <text
                  x="554"
                  y="336"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                  fill="#94A3B8"
                >
                  METROLINK MODULAR SPAN
                </text>
              </>
            ) : (
              <>
                {/* MetroLink Approach (Left Half) */}
                <path
                  d="M 28,118 Q 200,104 378,120 L 378,134 Q 200,118 28,130 Z"
                  fill="#DCE7F3"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <rect
                  x="32"
                  y="144"
                  width="320"
                  height="124"
                  fill="#173D6E"
                  fillOpacity="0.65"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                {[85, 165, 245, 325].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="128"
                    x2={x}
                    y2="268"
                    stroke="#79C4EC"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                  />
                ))}
                {/* Bridge Girder */}
                <rect
                  x="28"
                  y="268"
                  width="322"
                  height="26"
                  fill="#295282"
                  stroke="#79C4EC"
                  strokeWidth="1.3"
                />
                {/* Independent Support Pier */}
                <rect x="292" y="294" width="36" height="10" fill="#4FB592" />
                <rect
                  x="288"
                  y="304"
                  width="44"
                  height="56"
                  fill="#33537B"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                {/* Thermal & Seismic Joint */}
                <rect
                  x="350"
                  y="268"
                  width="26"
                  height="16"
                  fill="#8CD9BE"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                />

                {/* Commercial Building Podium (Right Half) */}
                <rect
                  x="376"
                  y="34"
                  width="312"
                  height="326"
                  fill="#0E325E"
                  stroke="#4A74A5"
                  strokeWidth="1.5"
                />
                {/* Double-Height Glazed Lobby */}
                <rect
                  x="388"
                  y="112"
                  width="288"
                  height="156"
                  fill="#154073"
                  stroke="#79C4EC"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                {/* Podium Floor Slab */}
                <rect
                  x="376"
                  y="268"
                  width="312"
                  height="18"
                  fill="#3B5B82"
                  stroke="#79C4EC"
                  strokeWidth="1.2"
                />
                {/* Turnstiles inside Podium */}
                <rect x="524" y="220" width="12" height="48" fill="#F58220" />
                <text
                  x="534"
                  y="94"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                  fill="#8CD9BE"
                >
                  COMMERCIAL BUILDING PODIUM LOBBY
                </text>
              </>
            )}

            {/* Interactive Numbered Interface Hotspots */}
            {points.map((pt) => {
              const active = pt.code === activePoint.code;
              return (
                <g
                  key={pt.code}
                  onClick={() => setActiveCode(pt.code)}
                  onMouseEnter={() => setActiveCode(pt.code)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r="19"
                      fill="#8CD9BE"
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r="12"
                    fill={active ? "#8CD9BE" : "#051D3B"}
                    stroke={active ? "#FFFFFF" : "#8CD9BE"}
                    strokeWidth="1.6"
                  />
                  <text
                    x={pt.cx}
                    y={pt.cy + 4}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                    fill={active ? "#051D3B" : "#FFFFFF"}
                  >
                    {pt.code}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Active Interface Callout Footer Bar */}
          <div className="border-t border-white/15 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8CD9BE]">
                Interface Point {activePoint.code}
              </span>
              <p className="font-heading text-[18px] font-bold text-white">
                {activePoint.label}
              </p>
              <p className="text-[13.5px] text-white/78 mt-0.5">
                {activePoint.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Companion Architectural Context Visual + Complete Interface Checklist */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <figure className="border border-white/15 overflow-hidden bg-navy-dark">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={
                  mode === "station"
                    ? "/images/metrolink/station-concourse.webp"
                    : "/images/metrolink/podium-interface.webp"
                }
                alt={
                  mode === "station"
                    ? "Architectural view of an integrated transit concourse arrival hall with wide accessible passenger circulation, vertical lifts, and escalators"
                    : "Architectural visualization of an elevated pedestrian skywalk docking directly into a commercial development podium terrace"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 font-mono text-[10.5px] text-white/65 border-t border-white/12">
              {mode === "station"
                ? "Illustrative station concourse circulation context"
                : "Illustrative commercial podium interface context"}
            </figcaption>
          </figure>

          <div className="border border-white/15 bg-white/5 divide-y divide-white/10 flex-1">
            {points.map((pt) => {
              const active = pt.code === activePoint.code;
              return (
                <button
                  key={pt.code}
                  type="button"
                  onClick={() => setActiveCode(pt.code)}
                  onMouseEnter={() => setActiveCode(pt.code)}
                  className={`w-full text-left px-4 py-2.5 flex items-baseline gap-3 transition-colors cursor-pointer ${
                    active
                      ? "bg-white/14 text-white"
                      : "text-white/75 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10.5px] font-semibold text-[#8CD9BE] shrink-0">
                    {pt.code}
                  </span>
                  <span className="text-[13.5px] font-medium">{pt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="font-mono text-[11.5px] text-white/60">
        Illustrative interface &mdash; subject to station-specific design,
        operator requirements and statutory approvals.
      </p>
    </div>
  );
}

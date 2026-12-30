"use client";

import { useState } from "react";

type FabricationMode = "all" | "factory" | "site";

interface StructuralComponent {
  id: number;
  code: string;
  name: string;
  fabrication: "factory" | "site" | "hybrid";
  fabricationLabel: string;
  summary: string;
  anchorY: number;
}

const STRUCTURAL_COMPONENTS: StructuralComponent[] = [
  {
    id: 1,
    code: "01",
    name: "Roof Canopy",
    fabrication: "factory",
    fabricationLabel: "Factory-Fabricated",
    summary:
      "Lightweight curved standing-seam aluminium roof cassettes with integrated perimeter rainwater gutters and central daylight strip.",
    anchorY: 78,
  },
  {
    id: 2,
    code: "02",
    name: "Curved Roof Support Frames",
    fabrication: "factory",
    fabricationLabel: "Factory-Fabricated",
    summary:
      "Precision-rolled dark structural steel arch ribs fabricated in repeatable module bays with bolted splice connections.",
    anchorY: 132,
  },
  {
    id: 3,
    code: "03",
    name: "Perforated Facade Panels",
    fabrication: "factory",
    fabricationLabel: "Factory-Fabricated",
    summary:
      "Modular anodized perforated aluminium screens alternating with selective laminated glazing for monsoon deflection and airflow.",
    anchorY: 194,
  },
  {
    id: 4,
    code: "04",
    name: "Primary Longitudinal Girders",
    fabrication: "factory",
    fabricationLabel: "Factory-Fabricated",
    summary:
      "Twin welded steel longitudinal girders engineered in transportable 10–15m structural module targets for controlled factory QA.",
    anchorY: 256,
  },
  {
    id: 5,
    code: "05",
    name: "Transverse Cross Members",
    fabrication: "factory",
    fabricationLabel: "Factory-Fabricated",
    summary:
      "Bolted steel floor cross-beams tying longitudinal girders together and distributing pedestrian live loads uniformly.",
    anchorY: 298,
  },
  {
    id: 6,
    code: "06",
    name: "Composite Pedestrian Deck",
    fabrication: "hybrid",
    fabricationLabel: "Factory Deck / Site Finish",
    summary:
      "Profiled composite structural slab finished with durable anti-skid walking surface, tactile guidance strips, and concealed service ducts.",
    anchorY: 344,
  },
  {
    id: 7,
    code: "07",
    name: "Bearings & Movement Joints",
    fabrication: "site",
    fabricationLabel: "Site-Assembled",
    summary:
      "Elastomeric bearings and expansion joints isolating thermal movement, vibration, and seismic displacement at support piers.",
    anchorY: 398,
  },
  {
    id: 8,
    code: "08",
    name: "Structural Columns",
    fabrication: "hybrid",
    fabricationLabel: "Factory-Fabricated / Site-Erected",
    summary:
      "Slender protective-coated steel or composite piers positioned to respect road carriageways, footpaths, and underground utilities.",
    anchorY: 454,
  },
  {
    id: 9,
    code: "09",
    name: "RCC Foundations",
    fabrication: "site",
    fabricationLabel: "Site-Constructed",
    summary:
      "Site-cast reinforced concrete pile caps and foundations engineered specifically to local geotechnical investigation results.",
    anchorY: 518,
  },
];

export function ExplodedStructureDiagram() {
  const [filter, setFilter] = useState<FabricationMode>("all");
  const [activeId, setActiveId] = useState<number>(4);

  const isHighlighted = (comp: StructuralComponent) => {
    if (filter === "factory") {
      return comp.fabrication === "factory" || comp.fabrication === "hybrid";
    }
    if (filter === "site") {
      return comp.fabrication === "site" || comp.fabrication === "hybrid";
    }
    return true;
  };

  const layerOpacity = (id: number) => {
    const comp = STRUCTURAL_COMPONENTS.find((c) => c.id === id)!;
    if (!isHighlighted(comp)) return 0.18;
    if (activeId === id) return 1;
    return 0.78;
  };

  const activeComp =
    STRUCTURAL_COMPONENTS.find((c) => c.id === activeId) ??
    STRUCTURAL_COMPONENTS[0];

  return (
    <div className="space-y-6">
      {/* Filter Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-grey pb-5">
        <div
          className="inline-flex flex-wrap gap-2"
          role="group"
          aria-label="Filter structural elements by fabrication method"
        >
          {(
            [
              { key: "all", label: "All 9 Structural Layers" },
              { key: "factory", label: "Factory-Fabricated Elements" },
              { key: "site", label: "Site-Assembled / Constructed" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilter(btn.key)}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                filter === btn.key
                  ? "border-navy bg-navy text-white font-semibold"
                  : "border-border-grey bg-white text-graphite hover:border-navy hover:text-navy"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] text-steel-grey">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-navy inline-block" aria-hidden="true" />
            Factory-Fabricated
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 bg-urban-green inline-block"
              aria-hidden="true"
            />
            Site-Assembled / Constructed
          </span>
        </div>
      </div>

      {/* Main Split: Exploded Isometric CAD SVG + Interactive Component Spec List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Crisp Vector Exploded Isometric Illustration */}
        <div className="lg:col-span-7 bg-[#F7F9FB] border border-border-grey p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-grey/80">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy font-semibold">
              FIG 01 &middot; Exploded Isometric Structural Assembly
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
              Click or hover any layer
            </span>
          </div>

          <svg
            viewBox="0 0 760 565"
            role="img"
            aria-label="Exploded isometric technical diagram of the VYOMWAY MetroLink modular bridge showing 9 vertically separated structural layers from roof canopy to RCC foundations"
            className="w-full h-auto mt-3"
          >
            <defs>
              <pattern
                id="iso-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#E3E8ED"
                  strokeWidth="0.6"
                />
              </pattern>
              <pattern
                id="perf-dots"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="3" cy="3" r="1.1" fill="#082B55" fillOpacity="0.45" />
              </pattern>
            </defs>

            <rect width="760" height="565" fill="url(#iso-grid)" />

            {/* Vertical Isometric Assembly Guide Lines */}
            <g stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.7">
              <line x1="160" y1="88" x2="160" y2="505" />
              <line x1="470" y1="40" x2="470" y2="445" />
              <line x1="255" y1="125" x2="255" y2="525" />
              <line x1="560" y1="75" x2="560" y2="480" />
            </g>

            {/* LAYER 9 — RCC FOUNDATIONS (Site-Constructed) */}
            <g
              opacity={layerOpacity(9)}
              onMouseEnter={() => setActiveId(9)}
              onClick={() => setActiveId(9)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {/* Left Foundation Pad */}
              <polygon
                points="195,512 248,488 292,504 239,528"
                fill={activeId === 9 ? "#1E6B52" : "#94A3B8"}
                stroke="#082B55"
                strokeWidth="1.4"
              />
              <polygon
                points="195,512 239,528 239,544 195,528"
                fill={activeId === 9 ? "#144F3C" : "#64748B"}
                stroke="#082B55"
                strokeWidth="1.2"
              />
              <polygon
                points="239,528 292,504 292,520 239,544"
                fill={activeId === 9 ? "#185E47" : "#7C8B9B"}
                stroke="#082B55"
                strokeWidth="1.2"
              />
              {/* Right Foundation Pad */}
              <polygon
                points="440,468 493,444 537,460 484,484"
                fill={activeId === 9 ? "#1E6B52" : "#94A3B8"}
                stroke="#082B55"
                strokeWidth="1.4"
              />
              <polygon
                points="440,468 484,484 484,500 440,484"
                fill={activeId === 9 ? "#144F3C" : "#64748B"}
                stroke="#082B55"
                strokeWidth="1.2"
              />
              <polygon
                points="484,484 537,460 537,476 484,500"
                fill={activeId === 9 ? "#185E47" : "#7C8B9B"}
                stroke="#082B55"
                strokeWidth="1.2"
              />
            </g>

            {/* LAYER 8 — STRUCTURAL COLUMNS */}
            <g
              opacity={layerOpacity(8)}
              onMouseEnter={() => setActiveId(8)}
              onClick={() => setActiveId(8)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {/* Left Column */}
              <rect
                x="230"
                y="428"
                width="24"
                height="72"
                fill={activeId === 8 ? "#0879B9" : "#334E6F"}
                stroke="#082B55"
                strokeWidth="1.4"
              />
              <polygon
                points="214,424 242,414 270,424 242,434"
                fill={activeId === 8 ? "#082B55" : "#4A6482"}
                stroke="#082B55"
                strokeWidth="1.3"
              />
              {/* Right Column */}
              <rect
                x="475"
                y="384"
                width="24"
                height="72"
                fill={activeId === 8 ? "#0879B9" : "#334E6F"}
                stroke="#082B55"
                strokeWidth="1.4"
              />
              <polygon
                points="459,380 487,370 515,380 487,390"
                fill={activeId === 8 ? "#082B55" : "#4A6482"}
                stroke="#082B55"
                strokeWidth="1.3"
              />
            </g>

            {/* LAYER 7 — BEARINGS & MOVEMENT JOINTS (Site-Assembled) */}
            <g
              opacity={layerOpacity(7)}
              onMouseEnter={() => setActiveId(7)}
              onClick={() => setActiveId(7)}
              className="cursor-pointer transition-opacity duration-200"
            >
              <polygon
                points="224,398 242,390 260,398 242,406"
                fill="#1E6B52"
                stroke="#051D3B"
                strokeWidth="1.4"
              />
              <rect
                x="224"
                y="398"
                width="36"
                height="9"
                fill={activeId === 7 ? "#1E6B52" : "#2E8B6E"}
                stroke="#051D3B"
                strokeWidth="1.2"
              />
              <polygon
                points="469,354 487,346 505,354 487,362"
                fill="#1E6B52"
                stroke="#051D3B"
                strokeWidth="1.4"
              />
              <rect
                x="469"
                y="354"
                width="36"
                height="9"
                fill={activeId === 7 ? "#1E6B52" : "#2E8B6E"}
                stroke="#051D3B"
                strokeWidth="1.2"
              />
              {/* Movement joint strip */}
              <line
                x1="158"
                y1="382"
                x2="236"
                y2="412"
                stroke="#1E6B52"
                strokeWidth="3.5"
                strokeDasharray="6 3"
              />
            </g>

            {/* LAYER 6 — COMPOSITE PEDESTRIAN DECK */}
            <g
              opacity={layerOpacity(6)}
              onMouseEnter={() => setActiveId(6)}
              onClick={() => setActiveId(6)}
              className="cursor-pointer transition-opacity duration-200"
            >
              <polygon
                points="156,356 468,298 564,332 252,390"
                fill={activeId === 6 ? "#DCEAF4" : "#CBD5E1"}
                stroke="#082B55"
                strokeWidth="1.6"
              />
              <polygon
                points="156,356 252,390 252,400 156,366"
                fill="#64748B"
                stroke="#082B55"
                strokeWidth="1.2"
              />
              <polygon
                points="252,390 564,332 564,342 252,400"
                fill="#475569"
                stroke="#082B55"
                strokeWidth="1.2"
              />
              {/* Tactile Strip Line */}
              <line
                x1="178"
                y1="360"
                x2="486"
                y2="303"
                stroke="#F58220"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />
            </g>

            {/* LAYER 5 — TRANSVERSE CROSS MEMBERS */}
            <g
              opacity={layerOpacity(5)}
              onMouseEnter={() => setActiveId(5)}
              onClick={() => setActiveId(5)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const t = i / 6;
                const x1 = 166 + t * 296;
                const y1 = 312 - t * 55;
                const x2 = x1 + 92;
                const y2 = y1 + 33;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={activeId === 5 ? "#0879B9" : "#334155"}
                    strokeWidth={activeId === 5 ? "5" : "3.5"}
                  />
                );
              })}
            </g>

            {/* LAYER 4 — PRIMARY LONGITUDINAL GIRDERS */}
            <g
              opacity={layerOpacity(4)}
              onMouseEnter={() => setActiveId(4)}
              onClick={() => setActiveId(4)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {/* Rear Longitudinal Girder */}
              <polygon
                points="156,282 468,224 468,240 156,298"
                fill={activeId === 4 ? "#0879B9" : "#1B3B66"}
                stroke="#051D3B"
                strokeWidth="1.4"
              />
              {/* Front Longitudinal Girder */}
              <polygon
                points="252,316 564,258 564,274 252,332"
                fill={activeId === 4 ? "#082B55" : "#0F2B4F"}
                stroke="#051D3B"
                strokeWidth="1.5"
              />
              {/* Splice Plate Bolts at Module Joints */}
              {[0.33, 0.66].map((t, idx) => (
                <rect
                  key={idx}
                  x={252 + t * 312 - 5}
                  y={316 - t * 58}
                  width="10"
                  height="16"
                  fill="#F58220"
                  stroke="#051D3B"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* LAYER 3 — PERFORATED FACADE PANELS */}
            <g
              opacity={layerOpacity(3)}
              onMouseEnter={() => setActiveId(3)}
              onClick={() => setActiveId(3)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {/* Front-side modular facade cassettes */}
              {[0, 1, 2, 3, 4].map((i) => {
                const t0 = i * 0.2;
                const t1 = (i + 0.92) * 0.2;
                const xA = 254 + t0 * 308;
                const yA = 252 - t0 * 57;
                const xB = 254 + t1 * 308;
                const yB = 252 - t1 * 57;
                const isGlass = i === 1 || i === 3;
                return (
                  <g key={i}>
                    <polygon
                      points={`${xA},${yA} ${xB},${yB} ${xB},${yB - 48} ${xA},${yA - 48}`}
                      fill={
                        isGlass
                          ? activeId === 3
                            ? "#BAE6FD"
                            : "#E0F2FE"
                          : activeId === 3
                            ? "#CBD5E1"
                            : "#E2E8F0"
                      }
                      fillOpacity={isGlass ? 0.68 : 0.92}
                      stroke="#082B55"
                      strokeWidth="1.2"
                    />
                    {!isGlass && (
                      <polygon
                        points={`${xA},${yA} ${xB},${yB} ${xB},${yB - 48} ${xA},${yA - 48}`}
                        fill="url(#perf-dots)"
                      />
                    )}
                  </g>
                );
              })}
            </g>

            {/* LAYER 2 — CURVED ROOF SUPPORT FRAMES */}
            <g
              opacity={layerOpacity(2)}
              onMouseEnter={() => setActiveId(2)}
              onClick={() => setActiveId(2)}
              className="cursor-pointer transition-opacity duration-200"
            >
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const t = i / 5;
                const bx = 160 + t * 304;
                const by = 186 - t * 56;
                return (
                  <path
                    key={i}
                    d={`M ${bx},${by} Q ${bx + 46},${by - 28} ${bx + 94},${by + 33}`}
                    fill="none"
                    stroke={activeId === 2 ? "#0879B9" : "#082B55"}
                    strokeWidth={activeId === 2 ? "4.5" : "3.2"}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Longitudinal Purlin Tie */}
              <line
                x1="206"
                y1="173"
                x2="510"
                y2="117"
                stroke="#475569"
                strokeWidth="2"
              />
            </g>

            {/* LAYER 1 — ROOF CANOPY */}
            <g
              opacity={layerOpacity(1)}
              onMouseEnter={() => setActiveId(1)}
              onClick={() => setActiveId(1)}
              className="cursor-pointer transition-opacity duration-200"
            >
              <path
                d="M 152,118 Q 202,84 252,150 L 564,92 Q 514,26 464,60 Z"
                fill={activeId === 1 ? "#E8F4FC" : "#FFFFFF"}
                stroke="#082B55"
                strokeWidth="1.8"
              />
              {/* Central Skylight Strip */}
              <path
                d="M 196,112 L 508,54 L 520,65 L 208,123 Z"
                fill="#79C4EC"
                fillOpacity="0.45"
                stroke="#0879B9"
                strokeWidth="1"
              />
              {/* Perimeter Gutter Edge */}
              <line
                x1="252"
                y1="150"
                x2="564"
                y2="92"
                stroke="#082B55"
                strokeWidth="3"
              />
            </g>

            {/* Clean Engineering Callout Leader Lines & Numbered Nodes on Right Side */}
            {STRUCTURAL_COMPONENTS.map((comp) => {
              const active = activeId === comp.id;
              const dimmed = !isHighlighted(comp);
              const badgeFill =
                comp.fabrication === "site"
                  ? "#1E6B52"
                  : active
                    ? "#0879B9"
                    : "#082B55";

              return (
                <g
                  key={comp.id}
                  opacity={dimmed ? 0.25 : 1}
                  onMouseEnter={() => setActiveId(comp.id)}
                  onClick={() => setActiveId(comp.id)}
                  className="cursor-pointer"
                >
                  <line
                    x1="572"
                    y1={comp.anchorY}
                    x2="612"
                    y2={comp.anchorY}
                    stroke={active ? "#0879B9" : "#94A3B8"}
                    strokeWidth={active ? "1.8" : "1"}
                  />
                  <circle
                    cx="572"
                    cy={comp.anchorY}
                    r={active ? "4" : "2.5"}
                    fill={badgeFill}
                  />
                  <rect
                    x="612"
                    y={comp.anchorY - 12}
                    width="136"
                    height="24"
                    fill={active ? badgeFill : "#FFFFFF"}
                    stroke={badgeFill}
                    strokeWidth={active ? "1.5" : "1"}
                  />
                  <text
                    x="622"
                    y={comp.anchorY + 4}
                    fontSize="10.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="600"
                    fill={active ? "#FFFFFF" : "#082B55"}
                  >
                    {comp.code} &middot;{" "}
                    {comp.name.length > 14
                      ? `${comp.name.slice(0, 13)}…`
                      : comp.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Active Layer Inspection + Complete 9-Component Index */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Component Callout Card */}
          <div className="bg-navy text-white p-6 sm:p-7 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8CD9BE]">
                Layer {activeComp.code} &middot; {activeComp.fabricationLabel}
              </span>
            </div>
            <h3 className="font-heading text-[24px] font-bold text-white leading-tight">
              {activeComp.name}
            </h3>
            <p className="text-[14.5px] leading-[1.65] text-white/82">
              {activeComp.summary}
            </p>
          </div>

          {/* Interactive 9-Layer Structured Index */}
          <div className="border border-border-grey bg-white divide-y divide-border-grey">
            {STRUCTURAL_COMPONENTS.map((comp) => {
              const active = activeId === comp.id;
              const matches = isHighlighted(comp);
              return (
                <button
                  key={comp.id}
                  type="button"
                  onMouseEnter={() => setActiveId(comp.id)}
                  onClick={() => setActiveId(comp.id)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? "bg-steel-light"
                      : matches
                        ? "bg-white hover:bg-light-grey/70"
                        : "bg-white opacity-45"
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-semibold shrink-0 ${
                        comp.fabrication === "site"
                          ? "text-urban-green"
                          : "text-infra-blue"
                      }`}
                    >
                      {comp.code}
                    </span>
                    <span className="font-heading text-[14.5px] font-semibold text-navy truncate">
                      {comp.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 shrink-0 ${
                      comp.fabrication === "site"
                        ? "bg-urban-green-soft text-urban-green"
                        : comp.fabrication === "hybrid"
                          ? "bg-steel-light text-navy"
                          : "bg-[#E8F4FC] text-navy"
                    }`}
                  >
                    {comp.fabrication === "factory"
                      ? "Factory"
                      : comp.fabrication === "site"
                        ? "Site"
                        : "Factory + Site"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

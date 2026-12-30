"use client";

import { useState } from "react";
import Image from "next/image";

const DELIVERY_STAGES = [
  {
    code: "01",
    title: "Site Survey and Feasibility",
    mode: "Site",
    detail:
      "Topographic survey, underground utility scanning, geotechnical investigation, traffic staging analysis, and station interface review.",
  },
  {
    code: "02",
    title: "Engineering and Design",
    mode: "Engineering",
    detail:
      "Site-specific structural analysis, modular bay detailing, independent proof checking, and coordination of statutory submissions.",
  },
  {
    code: "03",
    title: "Factory Fabrication",
    mode: "Factory",
    detail:
      "Precision steel cutting, welding, NDT inspection, hot-dip galvanizing / protective coating, and trial assembly in controlled shop conditions.",
  },
  {
    code: "04",
    title: "Modular Transportation",
    mode: "Logistics",
    detail:
      "Pre-assembled 10–15m structural bays and facade cassettes scheduled for off-peak delivery aligned with urban road clearances.",
  },
  {
    code: "05",
    title: "Site Erection",
    mode: "Site",
    detail:
      "Bolted crane-assisted placement of prefabricated spans onto completed RCC foundations and piers, planned around traffic windows.",
  },
  {
    code: "06",
    title: "Testing and Handover",
    mode: "Commissioning",
    detail:
      "Load/deflection verification as specified, MEP & lift commissioning, safety audit, as-built documentation, and lifecycle inspection plan.",
  },
];

export function FabricationSequenceDiagram() {
  const [activeStage, setActiveStage] = useState(2);

  return (
    <div className="space-y-10">
      {/* Horizontal 6-Stage Interactive Delivery Sequence */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border border-border-grey bg-white divide-y sm:divide-y-0 sm:divide-x divide-border-grey">
        {DELIVERY_STAGES.map((stage, idx) => {
          const active = idx === activeStage;
          return (
            <button
              key={stage.code}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`text-left p-5 flex flex-col justify-between gap-3 transition-colors cursor-pointer ${
                active
                  ? "bg-navy text-white"
                  : "bg-white text-navy hover:bg-light-grey/75"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[12px] font-bold ${
                    active ? "text-[#8CD9BE]" : "text-urban-green"
                  }`}
                >
                  {stage.code}
                </span>
                <span
                  className={`font-mono text-[9.5px] uppercase tracking-[0.1em] px-1.5 py-0.5 ${
                    active
                      ? "bg-white/15 text-white/90"
                      : "bg-light-grey text-steel-grey"
                  }`}
                >
                  {stage.mode}
                </span>
              </div>
              <h3
                className={`font-heading text-[16px] font-bold leading-snug ${
                  active ? "text-white" : "text-navy"
                }`}
              >
                {stage.title}
              </h3>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Description */}
      <div className="bg-light-grey border border-border-grey px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[12px] font-bold text-navy shrink-0">
            STAGE {DELIVERY_STAGES[activeStage].code} &middot;{" "}
            {DELIVERY_STAGES[activeStage].title}
          </span>
        </div>
        <p className="text-[14.5px] text-graphite max-w-3xl">
          {DELIVERY_STAGES[activeStage].detail}
        </p>
      </div>

      {/* Dual Visual Pair: Real Factory Fabrication Scene + Crane-Assisted Modular Assembly Schematic */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Industrial Steel Fabrication Scene */}
        <figure className="lg:col-span-6 border border-border-grey bg-white flex flex-col justify-between">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
            <Image
              src="/images/metrolink/fabrication-factory.webp"
              alt="Structural engineers inspecting a 12-metre prefabricated dark steel pedestrian bridge truss module and stacked perforated aluminium panels inside an Indian fabrication facility"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <figcaption className="p-5 border-t border-border-grey space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-infra-blue font-semibold">
              Controlled Off-Site Fabrication
            </span>
            <p className="text-[14px] text-graphite leading-relaxed">
              Primary steel girders, curved roof frames, and facade panels
              fabricated in repeatable shop jigs with documented weld and
              coating inspection prior to dispatch.
            </p>
          </figcaption>
        </figure>

        {/* Right: Precision SVG — Crane-Assisted Erection & Factory-vs-Site Exploded Assembly */}
        <div className="lg:col-span-6 border border-border-grey bg-[#F8FAFC] flex flex-col justify-between">
          <div className="px-5 py-3 border-b border-border-grey flex items-center justify-between gap-2 bg-white">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy">
              FIG 03 &middot; Factory-Made Modules vs. Site-Installed Elements
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-urban-green">
              Crane-Assisted Assembly
            </span>
          </div>

          <div className="p-4 sm:p-5">
            <svg
              viewBox="0 0 600 320"
              role="img"
              aria-label="Engineering schematic illustrating crane-assisted modular erection of factory-fabricated bridge spans and curved canopy modules onto site-constructed RCC foundations and structural piers"
              className="w-full h-auto"
            >
              <defs>
                <pattern
                  id="asm-grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#E3E8ED"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="600" height="320" fill="url(#asm-grid)" />

              {/* Mobile Crane Silhouette (Left) */}
              <g stroke="#454B54" strokeWidth="1.5" fill="none">
                {/* Crane Carrier */}
                <rect
                  x="22"
                  y="248"
                  width="92"
                  height="22"
                  fill="#334155"
                  stroke="#082B55"
                />
                <circle cx="42" cy="274" r="7" fill="#082B55" />
                <circle cx="68" cy="274" r="7" fill="#082B55" />
                <circle cx="96" cy="274" r="7" fill="#082B55" />
                {/* Telescopic Boom */}
                <line
                  x1="78"
                  y1="248"
                  x2="296"
                  y2="34"
                  stroke="#082B55"
                  strokeWidth="6"
                />
                <line
                  x1="78"
                  y1="248"
                  x2="296"
                  y2="34"
                  stroke="#F58220"
                  strokeWidth="2"
                />
                {/* Hoist Cables & Spreader Bar */}
                <line x1="296" y1="34" x2="296" y2="72" stroke="#082B55" strokeWidth="1.5" />
                <rect x="242" y="72" width="108" height="6" fill="#F58220" stroke="#082B55" strokeWidth="1" />
                <line x1="252" y1="78" x2="220" y2="112" stroke="#454B54" strokeWidth="1.2" />
                <line x1="340" y1="78" x2="372" y2="112" stroke="#454B54" strokeWidth="1.2" />
              </g>

              {/* Hoisted Factory-Fabricated Bridge Module (Navy / Infra Blue) */}
              <g>
                {/* Curved Canopy Top */}
                <path
                  d="M 192,108 Q 296,90 400,108 L 400,118 Q 296,102 192,118 Z"
                  fill="#E8F4FC"
                  stroke="#082B55"
                  strokeWidth="1.6"
                />
                {/* Modular Truss Frame */}
                <rect
                  x="196"
                  y="118"
                  width="200"
                  height="52"
                  fill="#082B55"
                  fillOpacity="0.12"
                  stroke="#082B55"
                  strokeWidth="2"
                />
                {[236, 276, 316, 356].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="118"
                    x2={x}
                    y2="170"
                    stroke="#082B55"
                    strokeWidth="1.6"
                  />
                ))}
                {/* Primary Longitudinal Girder */}
                <rect
                  x="192"
                  y="164"
                  width="208"
                  height="14"
                  fill="#082B55"
                />
              </g>

              {/* Downward Placement Arrows */}
              <g stroke="#0879B9" strokeWidth="1.5" strokeDasharray="3 3">
                <line x1="210" y1="184" x2="210" y2="212" />
                <line x1="382" y1="184" x2="382" y2="212" />
              </g>

              {/* Pre-Installed Adjacent Span (Right) */}
              <g opacity="0.8">
                <path
                  d="M 412,158 Q 492,146 572,158 L 572,168 Q 492,156 412,168 Z"
                  fill="#FFFFFF"
                  stroke="#082B55"
                  strokeWidth="1.4"
                />
                <rect
                  x="412"
                  y="168"
                  width="160"
                  height="48"
                  fill="#CBD5E1"
                  fillOpacity="0.45"
                  stroke="#082B55"
                  strokeWidth="1.5"
                />
                <rect x="412" y="210" width="160" height="12" fill="#334E6F" />
              </g>

              {/* Site-Constructed Piers & RCC Foundations (Urban Green Accent) */}
              {[210, 396, 540].map((cx) => (
                <g key={cx}>
                  {/* Bearing */}
                  <rect
                    x={cx - 12}
                    y="222"
                    width="24"
                    height="7"
                    fill="#1E6B52"
                  />
                  {/* Column */}
                  <rect
                    x={cx - 14}
                    y="229"
                    width="28"
                    height="48"
                    fill="#94A3B8"
                    stroke="#082B55"
                    strokeWidth="1.4"
                  />
                  {/* RCC Foundation Plinth */}
                  <rect
                    x={cx - 28}
                    y="277"
                    width="56"
                    height="18"
                    fill="#1E6B52"
                    fillOpacity="0.22"
                    stroke="#1E6B52"
                    strokeWidth="1.6"
                  />
                </g>
              ))}

              {/* Ground Datum Line */}
              <line
                x1="14"
                y1="281"
                x2="586"
                y2="281"
                stroke="#082B55"
                strokeWidth="1.5"
              />

              {/* Crisp SVG Labels */}
              <g fontSize="9" fontFamily="var(--font-mono), monospace" fontWeight="600">
                <rect x="314" y="32" width="272" height="44" fill="#FFFFFF" stroke="#082B55" strokeWidth="1" />
                <text x="324" y="49" fill="#082B55">
                  FACTORY-FABRICATED MODULE (10–15 m)
                </text>
                <text x="324" y="64" fill="#5B6674" fontWeight="400">
                  Bolted splices · Pre-coated steel · Canopy
                </text>

                <rect x="140" y="298" width="320" height="18" fill="#E8F3EF" stroke="#1E6B52" strokeWidth="0.9" />
                <text x="300" y="310" textAnchor="middle" fill="#1E6B52">
                  SITE-CONSTRUCTED RCC FOUNDATIONS, PIERS &amp; BEARINGS
                </text>
              </g>
            </svg>
          </div>

          <div className="p-5 border-t border-border-grey bg-white space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-urban-green font-semibold">
              Coordinated Modular Assembly
            </span>
            <p className="text-[14px] text-graphite leading-relaxed">
              Off-site superstructure fabrication proceeds in parallel with
              site-cast foundations, supporting bolted crane placement during
              permitted night or off-peak traffic windows where site access
              allows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

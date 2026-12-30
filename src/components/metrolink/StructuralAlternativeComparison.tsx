"use client";

import { Eye } from "lucide-react";
import {
  STRUCTURAL_ALTERNATIVES,
  type StructureOption,
} from "@/lib/metrolink-v2-data";

interface StructuralAlternativeComparisonProps {
  activeStructure: StructureOption;
  onSelectStructure: (option: StructureOption) => void;
  onPreviewIn3D: (option: StructureOption) => void;
}

function ElevationSchematic({ option }: { option: StructureOption }) {
  const isClear = option === "clear-span";
  return (
    <svg
      viewBox="0 0 480 155"
      role="img"
      aria-label={
        isClear
          ? "Option B Clear Span elevation schematic showing unobstructed 30 metre crossing with deeper primary girder and zero intermediate road columns"
          : "Option A Intermediate Supported Spans elevation schematic showing 30 metre crossing divided by an intermediate median support column"
      }
      className="w-full h-auto bg-[#071B36] border border-white/12"
    >
      {/* Ground / Road Datum */}
      <line x1="16" y1="132" x2="464" y2="132" stroke="#79C4EC" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* Curved Canopy */}
      <path d="M 42,40 Q 240,30 438,40 L 438,46 Q 240,36 42,46 Z" fill="#DCE7F3" />
      {/* Facade / Truss */}
      <rect x="46" y="48" width="388" height="30" fill="#173D6E" fillOpacity="0.6" stroke="#79C4EC" strokeWidth="1" />
      {isClear &&
        [68, 118, 168, 218, 268, 318, 368].map((x) => (
          <line key={x} x1={x} y1="78" x2={x + 48} y2="48" stroke="#8CD9BE" strokeWidth="1.3" />
        ))}
      {/* Primary Longitudinal Girder (Deeper on Clear Span) */}
      <rect
        x="42"
        y="78"
        width="396"
        height={isClear ? 16 : 10}
        fill={isClear ? "#8CD9BE" : "#79C4EC"}
      />
      {/* End Support Piers */}
      {[56, 424].map((x) => (
        <g key={x}>
          <rect x={x - 10} y={isClear ? 94 : 88} width="20" height={isClear ? 38 : 44} fill="#94A3B8" />
          <rect x={x - 18} y="132" width="36" height="8" fill="#4FB592" />
        </g>
      ))}
      {/* Intermediate Median Pier (Option A Only) */}
      {!isClear && (
        <g>
          <rect x="231" y="88" width="18" height="44" fill="#F58220" />
          <rect x="223" y="132" width="34" height="8" fill="#F58220" />
          <text x="240" y="150" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono), monospace" fill="#F58220">
            INTERMEDIATE MEDIAN SUPPORT
          </text>
        </g>
      )}
      {isClear && (
        <text x="240" y="122" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono), monospace" fill="#8CD9BE">
          UNOBSTRUCTED CLEAR CARRIAGEWAY (ZERO MEDIAN PIERS)
        </text>
      )}
      <text x="240" y="20" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="#FFFFFF">
        {isClear ? "SINGLE 30 m CLEAR SPAN CONCEPT" : "2 × 15 m / 3 × 10 m SUPPORTED SPANS"}
      </text>
    </svg>
  );
}

export function StructuralAlternativeComparison({
  activeStructure,
  onSelectStructure,
  onPreviewIn3D,
}: StructuralAlternativeComparisonProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {STRUCTURAL_ALTERNATIVES.map((alt) => {
          const isSelected = activeStructure === alt.id;
          return (
            <article
              key={alt.id}
              className={`border transition-colors flex flex-col justify-between ${
                isSelected
                  ? "border-[#8CD9BE] bg-navy"
                  : "border-white/15 bg-navy-dark/80"
              }`}
            >
              <div className="p-6 sm:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8CD9BE]">
                      {alt.optionCode}
                    </span>
                    <h3 className="mt-1.5 font-heading text-[26px] sm:text-[30px] font-bold text-white leading-tight">
                      {alt.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPreviewIn3D(alt.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#8CD9BE] bg-[#1E6B52] text-white font-semibold"
                        : "border-white/30 bg-white/8 text-white hover:bg-white hover:text-navy"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {isSelected ? "Active in 3D Viewer" : "Preview in 3D"}
                  </button>
                </div>

                <p className="text-[15px] leading-relaxed text-white/80">
                  {alt.tagline}
                </p>

                {/* Typical Elevation Diagram */}
                <ElevationSchematic option={alt.id} />

                {/* Arrangement & Support Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white/5 border border-white/10 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#79C4EC]">
                      Span Arrangement
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/90 leading-snug">
                      {alt.spanConcept}
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#79C4EC]">
                      Support Layout
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/90 leading-snug">
                      {alt.supportLayout}
                    </p>
                  </div>
                </div>

                {/* Advantages & Limitations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13.5px]">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8CD9BE] font-semibold">
                      Key Advantages
                    </p>
                    <ul className="mt-2.5 space-y-2 text-white/82">
                      {alt.advantages.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[#4FB592] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-energy-orange font-semibold">
                      Key Limitations
                    </p>
                    <ul className="mt-2.5 space-y-2 text-white/82">
                      {alt.limitations.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-energy-orange shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Cost Drivers & Erection Constraints */}
                <div className="pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13.5px]">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/60">
                      Primary Cost Drivers
                    </p>
                    <ul className="mt-2 space-y-1.5 text-white/75 list-disc pl-4">
                      {alt.costDrivers.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/60">
                      Erection Constraints
                    </p>
                    <ul className="mt-2 space-y-1.5 text-white/75 list-disc pl-4">
                      {alt.erectionConstraints.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-3.5 border-t border-white/12 flex items-center justify-between gap-3 bg-[#051428]/60">
                <span className="font-mono text-[10.5px] text-white/55">
                  Conceptual structural scheme
                </span>
                <button
                  type="button"
                  onClick={() => onSelectStructure(alt.id)}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8CD9BE] hover:text-white transition-colors cursor-pointer"
                >
                  {isSelected ? "Selected Configuration ✓" : "Select for 3D Config →"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Objective Engineering Selection Statement */}
      <div className="border-l-4 border-[#4FB592] bg-navy-dark p-5 sm:p-6 text-[14.5px] leading-relaxed text-white/85">
        <strong className="text-white">No universal default scheme:</strong>{" "}
        Neither intermediate-supported spans nor clear-span construction is
        universally superior. Final structural selection depends strictly on
        carriageway geometry, underground utility corridors, geotechnical soil
        strata, traffic-block permissions, crane staging access, and detailed
        structural analysis.
      </div>
    </div>
  );
}

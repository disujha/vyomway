"use client";

import type { AssemblyGroup, FinishOption } from "@/lib/metrolink-v2-data";

const FINISH_OPTIONS: { id: FinishOption; label: string; swatch: string }[] = [
  { id: "natural-aluminium", label: "Natural Aluminium", swatch: "#D5DCE4" },
  {
    id: "coated-aluminium",
    label: "Architectural Coated Aluminium",
    swatch: "#4A5A6B",
  },
  { id: "selective-glazing", label: "Selective Glazing", swatch: "#9AD4F5" },
];

const MATERIAL_ZONES: { id: AssemblyGroup | null; label: string }[] = [
  { id: null, label: "All Zones" },
  { id: "STRUCTURE", label: "Steel Structure" },
  { id: "ROOF", label: "Curved Roof" },
  { id: "FACADE", label: "Facade & Glazing" },
  { id: "DECK", label: "Deck & Handrails" },
  { id: "LIGHTING", label: "LED Lighting" },
];

interface MetroLinkMaterialSelectorProps {
  finish: FinishOption;
  onFinishChange: (finish: FinishOption) => void;
  highlightedZone: AssemblyGroup | null;
  onHighlightZoneChange: (zone: AssemblyGroup | null) => void;
}

export function MetroLinkMaterialSelector({
  finish,
  onFinishChange,
  highlightedZone,
  onHighlightZoneChange,
}: MetroLinkMaterialSelectorProps) {
  return (
    <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          Proposed Finish:
        </span>
        {FINISH_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onFinishChange(opt.id)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 border font-mono text-[10.5px] transition-colors cursor-pointer ${
              finish === opt.id
                ? "border-[#8CD9BE] bg-white text-navy font-semibold"
                : "border-white/18 bg-white/6 text-white/80 hover:bg-white/12"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/25 shrink-0"
              style={{ backgroundColor: opt.swatch }}
              aria-hidden="true"
            />
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55 mr-1">
          Highlight Zone:
        </span>
        {MATERIAL_ZONES.map((z) => (
          <button
            key={z.label}
            type="button"
            onClick={() => onHighlightZoneChange(z.id)}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              highlightedZone === z.id
                ? "bg-[#1E6B52] text-white font-semibold"
                : "bg-white/8 text-white/75 hover:bg-white/16 hover:text-white"
            }`}
          >
            {z.label}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import {
  ASSEMBLY_LABELS,
  type AssemblyGroup,
} from "@/lib/metrolink-v2-data";

const ASSEMBLIES: AssemblyGroup[] = [
  "STRUCTURE",
  "DECK",
  "ROOF",
  "FACADE",
  "ACCESS",
  "LIGHTING",
];

interface MetroLinkExplodedViewProps {
  explodeFactor: number;
  onExplodeFactorChange: (val: number) => void;
  isolatedAssembly: AssemblyGroup | null;
  onSelectAssembly: (assembly: AssemblyGroup | null) => void;
}

export function MetroLinkExplodedView({
  explodeFactor,
  onExplodeFactorChange,
  isolatedAssembly,
  onSelectAssembly,
}: MetroLinkExplodedViewProps) {
  return (
    <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-[220px]">
        <label
          htmlFor="explode-slider"
          className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8CD9BE] shrink-0"
        >
          Explode Separation: {Math.round(explodeFactor * 100)}%
        </label>
        <input
          id="explode-slider"
          type="range"
          min={0}
          max={100}
          value={Math.round(explodeFactor * 100)}
          onChange={(e) => onExplodeFactorChange(Number(e.target.value) / 100)}
          className="w-32 sm:w-44 accent-[#4FB592] cursor-pointer"
        />
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Isolate structural assembly"
      >
        <button
          type="button"
          onClick={() => onSelectAssembly(null)}
          className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
            isolatedAssembly === null
              ? "bg-white text-navy font-semibold"
              : "bg-white/8 text-white/75 hover:bg-white/16 hover:text-white"
          }`}
        >
          All Assemblies
        </button>
        {ASSEMBLIES.map((grp) => (
          <button
            key={grp}
            type="button"
            onClick={() =>
              onSelectAssembly(isolatedAssembly === grp ? null : grp)
            }
            title={ASSEMBLY_LABELS[grp]}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
              isolatedAssembly === grp
                ? "bg-[#1E6B52] text-white font-semibold"
                : "bg-white/8 text-white/75 hover:bg-white/16 hover:text-white"
            }`}
          >
            {grp}
          </button>
        ))}
      </div>
    </div>
  );
}

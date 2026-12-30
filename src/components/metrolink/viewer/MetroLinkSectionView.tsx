"use client";

interface MetroLinkSectionViewProps {
  sectionAxis: "transverse" | "longitudinal";
  onSectionAxisChange: (axis: "transverse" | "longitudinal") => void;
  sectionPosition: number; // -1 to 1
  onSectionPositionChange: (pos: number) => void;
}

export function MetroLinkSectionView({
  sectionAxis,
  onSectionAxisChange,
  sectionPosition,
  onSectionPositionChange,
}: MetroLinkSectionViewProps) {
  const cutLabel =
    sectionAxis === "transverse"
      ? `${((sectionPosition + 1) * 15).toFixed(1)} m along 30 m span`
      : `${(sectionPosition * 2.0).toFixed(2)} m from corridor centreline`;

  return (
    <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#071B36] flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          Cut Plane:
        </span>
        <button
          type="button"
          onClick={() => onSectionAxisChange("transverse")}
          className={`px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
            sectionAxis === "transverse"
              ? "bg-white text-navy font-semibold"
              : "bg-white/8 text-white/75 hover:bg-white/15"
          }`}
        >
          Transverse Cutaway
        </button>
        <button
          type="button"
          onClick={() => onSectionAxisChange("longitudinal")}
          className={`px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
            sectionAxis === "longitudinal"
              ? "bg-white text-navy font-semibold"
              : "bg-white/8 text-white/75 hover:bg-white/15"
          }`}
        >
          Longitudinal Cutaway
        </button>
      </div>

      <div className="flex items-center gap-3 min-w-[230px]">
        <label
          htmlFor="section-plane-slider"
          className="font-mono text-[10.5px] text-[#8CD9BE] shrink-0"
        >
          Plane: {cutLabel}
        </label>
        <input
          id="section-plane-slider"
          type="range"
          min={-90}
          max={90}
          value={Math.round(sectionPosition * 100)}
          onChange={(e) => onSectionPositionChange(Number(e.target.value) / 100)}
          className="w-32 sm:w-44 accent-[#4FB592] cursor-pointer"
        />
      </div>

      <span className="font-mono text-[10px] text-white/60">
        Preliminary ref: ~4.0 m internal &middot; 3.5 m clear walk &middot; 2.75 m min headroom
      </span>
    </div>
  );
}

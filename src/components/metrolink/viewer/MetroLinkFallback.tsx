"use client";

import Image from "next/image";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface MetroLinkFallbackProps {
  reason: "loading" | "webgl-unavailable" | "context-lost";
  onRetry?: () => void;
}

export function MetroLinkFallback({ reason, onRetry }: MetroLinkFallbackProps) {
  return (
    <div className="relative w-full h-full min-h-[420px] sm:min-h-[540px] bg-navy-dark overflow-hidden flex items-end">
      <Image
        src="/images/metrolink/hero-exterior.webp"
        alt="Architectural rendering of VYOMWAY MetroLink ML-01 modular elevated pedestrian skywalk"
        fill
        sizes="(max-width: 1024px) 100vw, 70vw"
        className="object-cover object-center opacity-70"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#051D3B]/95 via-[#051D3B]/55 to-[#051D3B]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8CD9BE]">
            {reason !== "loading" && (
              <AlertTriangle className="h-3.5 w-3.5 text-energy-orange" aria-hidden="true" />
            )}
            <span>
              {reason === "loading"
                ? "Preparing Interactive WebGL2 Engineering Viewport…"
                : reason === "context-lost"
                  ? "WebGL2 Graphics Context Interrupted"
                  : "Static Architectural Fallback View"}
            </span>
          </div>
          <p className="text-[14.5px] leading-relaxed text-white/85">
            {reason === "loading"
              ? "Loading VYOMWAY MetroLink ML-01 scene hierarchy, modular structural assemblies, and component metadata."
              : "Your browser or device currently restricts live 3D WebGL2 rendering. You can still inspect every ML-01 component in the Component Inspector beside this panel, browse all 7 CAD technical drawings, and explore the material schedule below."}
          </p>
        </div>

        {onRetry && reason !== "loading" && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 border border-white/40 bg-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:bg-white hover:text-navy transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry 3D Viewer
          </button>
        )}
      </div>
    </div>
  );
}

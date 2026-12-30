"use client";

import { useState } from "react";
import type {
  DesignConfig,
  StructureOption,
  ViewerMode,
} from "@/lib/metrolink-v2-data";
import { MetroLinkViewer } from "@/components/metrolink/viewer/MetroLinkViewer";
import { DesignConfigExplorer } from "@/components/metrolink/DesignConfigExplorer";
import { StructuralAlternativeComparison } from "@/components/metrolink/StructuralAlternativeComparison";

const INITIAL_CONFIG: DesignConfig = {
  structure: "intermediate",
  enclosure: "selectively-glazed",
  access: "stairs-lift",
  finish: "natural-aluminium",
};

/**
 * Coordinates shared configuration and viewer mode state between the central
 * interactive 3D ML-01 viewer, the live Design Configuration Explorer, and
 * the Option A vs. Option B Structural Alternative Comparison.
 */
export function MetroLinkInteractiveExperience() {
  const [config, setConfig] = useState<DesignConfig>(INITIAL_CONFIG);
  const [viewerMode, setViewerMode] = useState<ViewerMode>("exterior");

  const scrollToViewer = () => {
    const el = document.getElementById("metrolink-3d-viewer");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePreviewStructureIn3D = (option: StructureOption) => {
    setConfig((prev) => ({ ...prev, structure: option }));
    setViewerMode("structure");
    scrollToViewer();
  };

  return (
    <>
      {/* =====================================================================
          INTERACTIVE 3D ENGINEERING VIEWER + LIVE DESIGN CONFIGURATOR (LIGHT)
      ===================================================================== */}
      <section
        id="interactive-3d-experience"
        className="bg-light-grey py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                Interactive Engineering Model &middot; VYOMWAY MetroLink ML-01
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                Explore the Architecture and Structural System in 3D.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.62] text-graphite">
                Inspect all 21 independently selectable components across
                exterior orbit, interior corridor walkthrough, structural frame,
                exploded assembly, live section cutaways, station interface, and
                proposed finishes.
              </p>
            </div>
          </div>

          {/* Central 3D Interactive Viewer + Component Inspector */}
          <MetroLinkViewer
            mode={viewerMode}
            onModeChange={setViewerMode}
            config={config}
            onConfigFinishChange={(finish) =>
              setConfig((prev) => ({ ...prev, finish }))
            }
          />

          {/* Live Design Configuration Explorer (Updates 3D Model Immediately) */}
          <div id="design-configurator" className="pt-4 scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Design Configuration Explorer
                </p>
                <h3 className="mt-2 font-heading text-[26px] sm:text-[32px] font-bold text-navy leading-tight">
                  Configure Structure, Enclosure, Vertical Access &amp; Finish.
                </h3>
              </div>
              <p className="font-mono text-[11px] text-steel-grey">
                Every selection updates the 3D ML-01 scene above in real time
              </p>
            </div>

            <DesignConfigExplorer
              config={config}
              onChange={setConfig}
              onScrollToViewer={scrollToViewer}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          STRUCTURAL ALTERNATIVE COMPARISON: OPTION A vs. OPTION B (DARK)
      ===================================================================== */}
      <section
        id="structural-alternatives"
        className="bg-navy text-white py-20 lg:py-28 scroll-mt-20 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                Structural Alternative Comparison
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                Intermediate Supported Spans vs. Clear Span.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16.5px] leading-[1.62] text-white/80">
                Evaluate how carriageway width, median pier availability,
                girder depth, foundation loads, and crane staging shape the
                structural arrangement for each site.
              </p>
            </div>
          </div>

          <StructuralAlternativeComparison
            activeStructure={config.structure}
            onSelectStructure={(opt) =>
              setConfig((prev) => ({ ...prev, structure: opt }))
            }
            onPreviewIn3D={handlePreviewStructureIn3D}
          />
        </div>
      </section>
    </>
  );
}

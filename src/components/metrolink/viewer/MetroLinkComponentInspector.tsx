"use client";

import { useState } from "react";
import { ChevronDown, Eye, EyeOff, Layers } from "lucide-react";
import {
  ASSEMBLY_LABELS,
  METROLINK_COMPONENTS,
  type AssemblyGroup,
} from "@/lib/metrolink-v2-data";

const ASSEMBLY_ORDER: AssemblyGroup[] = [
  "STRUCTURE",
  "DECK",
  "ROOF",
  "FACADE",
  "ACCESS",
  "LIGHTING",
];

interface MetroLinkComponentInspectorProps {
  selectedComponentId: string;
  isolatedComponentId: string | null;
  onSelectComponent: (id: string) => void;
  onToggleIsolate: (id: string) => void;
  onRestoreAll: () => void;
}

export function MetroLinkComponentInspector({
  selectedComponentId,
  isolatedComponentId,
  onSelectComponent,
  onToggleIsolate,
  onRestoreAll,
}: MetroLinkComponentInspectorProps) {
  const [treeOpen, setTreeOpen] = useState(false);

  const selected =
    METROLINK_COMPONENTS.find((c) => c.id === selectedComponentId) ??
    METROLINK_COMPONENTS[0];

  const isIsolated = isolatedComponentId === selected.id;

  return (
    <aside
      aria-label="ML-01 Component Inspector"
      className="bg-white border-t lg:border-t-0 lg:border-l border-border-grey flex flex-col justify-between h-full"
    >
      <div className="p-5 sm:p-6 space-y-5">
        {/* Inspector Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-border-grey">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-urban-green">
              Selected Component
            </p>
            <h3 className="mt-1 font-heading text-[21px] font-bold text-navy leading-snug">
              {selected.name}
            </h3>
            <p className="mt-1 font-mono text-[10px] text-steel-grey break-all">
              {selected.nodeName}
            </p>
          </div>
        </div>

        {/* Isolate / Restore Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleIsolate(selected.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
              isIsolated
                ? "border-urban-green bg-urban-green text-white font-semibold"
                : "border-navy bg-navy text-white hover:bg-infra-blue hover:border-infra-blue"
            }`}
          >
            {isIsolated ? (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Isolated (Restore)
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                Isolate Component
              </>
            )}
          </button>

          {isolatedComponentId && (
            <button
              type="button"
              onClick={onRestoreAll}
              className="px-3 py-2 border border-border-grey font-mono text-[10.5px] uppercase tracking-[0.1em] text-navy hover:bg-light-grey transition-colors cursor-pointer"
            >
              Restore Full Model
            </button>
          )}
        </div>

        {/* Structured Technical Specification Ledger */}
        <dl className="divide-y divide-border-grey border-y border-border-grey text-[13.5px]">
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel-grey">
              Function
            </dt>
            <dd className="mt-1 leading-relaxed text-navy">
              {selected.function}
            </dd>
          </div>
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel-grey">
              Proposed Material
            </dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              {selected.proposedMaterial}
            </dd>
          </div>
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel-grey">
              Connection Method
            </dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              {selected.connectionMethod}
            </dd>
          </div>
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel-grey">
              Finish / Protection
            </dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              {selected.finish}
            </dd>
          </div>
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel-grey">
              Maintenance Considerations
            </dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              {selected.maintenanceConsiderations}
            </dd>
          </div>
          <div className="py-3">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-urban-green">
              Engineering Status
            </dt>
            <dd className="mt-1 leading-relaxed text-navy font-medium">
              {selected.engineeringStatus}
            </dd>
          </div>
        </dl>

        {/* Accessible Scene Hierarchy Browser (All 21 Independent ML-01 Components) */}
        <div className="border border-border-grey bg-light-grey/50">
          <button
            type="button"
            onClick={() => setTreeOpen((prev) => !prev)}
            aria-expanded={treeOpen}
            className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-infra-blue" aria-hidden="true" />
              Browse ML-01 Scene Hierarchy ({METROLINK_COMPONENTS.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                treeOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {treeOpen && (
            <div className="max-h-[260px] overflow-y-auto border-t border-border-grey bg-white divide-y divide-border-grey">
              {ASSEMBLY_ORDER.map((group) => {
                const items = METROLINK_COMPONENTS.filter(
                  (c) => c.assembly === group
                );
                return (
                  <div key={group} className="p-3 space-y-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-infra-blue px-1.5">
                      {group} &middot; {ASSEMBLY_LABELS[group]}
                    </p>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        const active = item.id === selected.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectComponent(item.id)}
                            className={`w-full text-left px-2 py-1.5 text-[12.5px] transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                              active
                                ? "bg-navy text-white font-semibold"
                                : "text-graphite hover:bg-light-grey hover:text-navy"
                            }`}
                          >
                            <span className="truncate">{item.name}</span>
                            <span
                              className={`font-mono text-[9.5px] shrink-0 ${
                                active ? "text-[#8CD9BE]" : "text-steel-grey"
                              }`}
                            >
                              {item.id.split("_")[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Disclaimer Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-light-grey border-t border-border-grey font-mono text-[10px] leading-relaxed text-steel-grey">
        Conceptual representation only. Material grades, structural capacities,
        and construction details require site-specific licensed engineering.
      </div>
    </aside>
  );
}

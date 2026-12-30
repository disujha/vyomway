"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import type {
  AccessOption,
  DesignConfig,
  EnclosureOption,
  FinishOption,
  StructureOption,
} from "@/lib/metrolink-v2-data";

const STRUCTURE_CHOICES: {
  id: StructureOption;
  label: string;
  note: string;
}[] = [
  {
    id: "intermediate",
    label: "Intermediate-Supported",
    note: "Shorter modular spans with median/footpath pier where feasible",
  },
  {
    id: "clear-span",
    label: "Clear-Span",
    note: "Unobstructed arterial crossing with deeper girder / truss frame",
  },
];

const ENCLOSURE_CHOICES: {
  id: EnclosureOption;
  label: string;
  note: string;
}[] = [
  {
    id: "open",
    label: "Open-Sided",
    note: "Curved canopy with guardrails and maximum open cross-ventilation",
  },
  {
    id: "semi-enclosed",
    label: "Semi-Enclosed",
    note: "Continuous perforated aluminium sun and monsoon-spray screens",
  },
  {
    id: "selectively-glazed",
    label: "Selectively Glazed",
    note: "Perforated aluminium alternating with clear laminated glass bays",
  },
];

const ACCESS_CHOICES: {
  id: AccessOption;
  label: string;
  note: string;
}[] = [
  {
    id: "stairs",
    label: "Stairs",
    note: "Covered architectural staircase where level podium/station lift exists",
  },
  {
    id: "stairs-lift",
    label: "Stairs + Lift",
    note: "Covered staircase paired with panoramic accessible passenger lift",
  },
  {
    id: "stairs-lift-escalator",
    label: "Stairs + Lift + Escalator",
    note: "Adds optional covered escalator where peak passenger volume justifies",
  },
];

const FINISH_CHOICES: {
  id: FinishOption;
  label: string;
  note: string;
}[] = [
  {
    id: "natural-aluminium",
    label: "Natural Aluminium",
    note: "Anodized silver-grey architectural panels & curved roof sheet",
  },
  {
    id: "coated-aluminium",
    label: "Architectural Coated Aluminium",
    note: "Slate-grey PVDF coastal-grade architectural cladding finish",
  },
  {
    id: "selective-glazing",
    label: "Selective Glazing",
    note: "Expanded transparent laminated glass bays with metallic mullions",
  },
];

interface DesignConfigExplorerProps {
  config: DesignConfig;
  onChange: (next: DesignConfig) => void;
  onScrollToViewer: () => void;
}

export function DesignConfigExplorer({
  config,
  onChange,
  onScrollToViewer,
}: DesignConfigExplorerProps) {
  return (
    <div className="bg-white border border-border-grey">
      {/* Header Strip */}
      <div className="px-6 py-4 bg-light-grey/75 border-b border-border-grey flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5">
          <SlidersHorizontal
            className="h-4 w-4 text-urban-green"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
            Live Visual Concept Configurator &middot; Synced With 3D ML-01 Model
          </span>
        </div>
        <button
          type="button"
          onClick={onScrollToViewer}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-infra-blue hover:text-navy transition-colors cursor-pointer"
        >
          View Live Update in 3D Viewport
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 4 Configuration Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border-grey">
        {/* 1. STRUCTURE */}
        <div className="p-6 space-y-3">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-urban-green">
            01 &middot; Structure
          </p>
          <div className="space-y-2">
            {STRUCTURE_CHOICES.map((opt) => {
              const active = config.structure === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, structure: opt.id })}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue hover:bg-white"
                  }`}
                >
                  <span className="block font-heading text-[14.5px] font-bold">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-1 block text-[12px] leading-snug ${
                      active ? "text-white/78" : "text-graphite"
                    }`}
                  >
                    {opt.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. ENCLOSURE */}
        <div className="p-6 space-y-3">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-urban-green">
            02 &middot; Enclosure
          </p>
          <div className="space-y-2">
            {ENCLOSURE_CHOICES.map((opt) => {
              const active = config.enclosure === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, enclosure: opt.id })}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue hover:bg-white"
                  }`}
                >
                  <span className="block font-heading text-[14.5px] font-bold">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-1 block text-[12px] leading-snug ${
                      active ? "text-white/78" : "text-graphite"
                    }`}
                  >
                    {opt.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. ACCESS */}
        <div className="p-6 space-y-3">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-urban-green">
            03 &middot; Vertical Access
          </p>
          <div className="space-y-2">
            {ACCESS_CHOICES.map((opt) => {
              const active = config.access === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, access: opt.id })}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue hover:bg-white"
                  }`}
                >
                  <span className="block font-heading text-[14.5px] font-bold">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-1 block text-[12px] leading-snug ${
                      active ? "text-white/78" : "text-graphite"
                    }`}
                  >
                    {opt.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. FINISH */}
        <div className="p-6 space-y-3">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-urban-green">
            04 &middot; Finish
          </p>
          <div className="space-y-2">
            {FINISH_CHOICES.map((opt) => {
              const active = config.finish === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, finish: opt.id })}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue hover:bg-white"
                  }`}
                >
                  <span className="block font-heading text-[14.5px] font-bold">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-1 block text-[12px] leading-snug ${
                      active ? "text-white/78" : "text-graphite"
                    }`}
                  >
                    {opt.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Visual Concept Summary & Project-Specific Assessment CTA */}
      <div className="px-6 py-5 bg-navy text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8CD9BE]">
            Visual Concept Configuration &mdash; Not a Structural or Cost Calculation
          </p>
          <p className="text-[14px] text-white/85 leading-relaxed">
            Selected arrangement:{" "}
            <strong className="text-white">
              {config.structure === "clear-span"
                ? "Clear-Span"
                : "Intermediate-Supported"}
            </strong>{" "}
            &middot;{" "}
            <strong className="text-white capitalize">
              {config.enclosure.replace("-", " ")}
            </strong>{" "}
            &middot;{" "}
            <strong className="text-white capitalize">
              {config.access.replaceAll("-", " + ")}
            </strong>{" "}
            &middot;{" "}
            <strong className="text-white capitalize">
              {config.finish.replace("-", " ")}
            </strong>
            . Structural safety, approved dimensions, and capital estimates are
            determined strictly through project-specific engineering.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
        >
          Request a project-specific engineering assessment
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

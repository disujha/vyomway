"use client";

import { useState } from "react";
import { IMPLEMENTATION_WORKFLOW } from "@/lib/metrolink-v2-data";

export function ImplementationWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = IMPLEMENTATION_WORKFLOW[activeIndex];

  return (
    <div className="space-y-6">
      {/* 8-Step Horizontal Interactive Stepper */}
      <div
        role="tablist"
        aria-label="Project implementation workflow stages"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border border-border-grey bg-white divide-x divide-y lg:divide-y-0 divide-border-grey"
      >
        {IMPLEMENTATION_WORKFLOW.map((step, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={step.code}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-4 transition-colors cursor-pointer flex flex-col justify-between gap-2.5 ${
                active
                  ? "bg-navy text-white"
                  : "bg-white text-navy hover:bg-light-grey/75"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-bold ${
                  active ? "text-[#8CD9BE]" : "text-urban-green"
                }`}
              >
                {step.code}
              </span>
              <span
                className={`font-heading text-[14px] font-bold leading-snug ${
                  active ? "text-white" : "text-navy"
                }`}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Comprehensive Governance Breakdown */}
      <div className="bg-white border border-border-grey p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border-grey">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-urban-green">
              Stage {current.code} of 08
            </span>
            <h3 className="mt-1 font-heading text-[26px] sm:text-[30px] font-bold text-navy leading-tight">
              {current.title}
            </h3>
          </div>

          {/* Explicit Role Separation: VYOMWAY vs Appointed Specialists / Authorities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:max-w-2xl">
            <div className="bg-navy text-white p-3.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8CD9BE]">
                VYOMWAY Proposed Role
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-white/90">
                {current.vyomwayRole}
              </p>
            </div>
            <div className="bg-light-grey border border-border-grey p-3.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-navy font-semibold">
                Licensed Consultants / EPC / Authorities
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-graphite">
                {current.externalRole}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Structured Engineering Stage Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-[13.5px]">
          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy">
              Key Activities
            </p>
            <ul className="space-y-2 text-graphite">
              {current.activities.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-infra-blue shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy">
              Required Inputs
            </p>
            <ul className="space-y-2 text-graphite">
              {current.inputs.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-steel-grey shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-urban-green">
              Stage Deliverables
            </p>
            <ul className="space-y-2 text-navy font-medium">
              {current.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-urban-green shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-energy-orange">
              Key Dependencies
            </p>
            <ul className="space-y-2 text-graphite">
              {current.dependencies.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-energy-orange shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

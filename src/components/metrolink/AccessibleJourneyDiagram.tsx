"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const JOURNEY_NODES = [
  {
    step: "01",
    title: "Metro Concourse",
    subtitle: "Station interface",
    provisions: [
      "Flush level threshold with barrier-free floor transition",
      "Clear wayfinding signage coordinated with operator norms",
      "Unpaid concourse integration & CCTV visibility",
    ],
  },
  {
    step: "02",
    title: "Elevated Corridor",
    subtitle: "Protected crossing",
    provisions: [
      "Continuous anti-skid deck with tactile navigation pathway",
      "Dual-height brushed stainless steel handrails",
      "Uniform LED lighting & emergency backup illumination",
    ],
  },
  {
    step: "03",
    title: "Vertical Access",
    subtitle: "Lift, stair & optional escalator",
    provisions: [
      "Wheelchair-accessible passenger lift with generous landings",
      "Covered staircase with non-slip nosings and intermediate rest landings",
      "Optional weather-protected escalator where commuter demand justifies",
    ],
  },
  {
    step: "04",
    title: "Development Entrance",
    subtitle: "Destination arrival",
    provisions: [
      "Direct podium entry or shaded street-level arrival plaza",
      "Coordinated security boundary without obstructing egress",
      "Seamless continuation into building lobby or footpath network",
    ],
  },
];

export function AccessibleJourneyDiagram() {
  const [activeStep, setActiveStep] = useState(0);
  const current = JOURNEY_NODES[activeStep];

  return (
    <div className="bg-white border border-border-grey p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-urban-green">
            Continuous Passenger Movement Sequence
          </p>
          <h3 className="mt-1 font-heading text-[20px] sm:text-[22px] font-bold text-navy">
            Metro Concourse &rarr; Elevated Corridor &rarr; Vertical Access &rarr; Development Entrance
          </h3>
        </div>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-steel-grey">
          Select a stage to inspect provisions
        </span>
      </div>

      {/* Interactive 4-Stage Horizontal Journey Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
        {JOURNEY_NODES.map((node, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={node.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`group relative text-left p-5 border transition-all duration-200 cursor-pointer ${
                isActive
                  ? "border-navy bg-navy text-white"
                  : "border-border-grey bg-light-grey/50 text-navy hover:border-infra-blue hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    isActive ? "text-[#8CD9BE]" : "text-urban-green"
                  }`}
                >
                  STAGE {node.step}
                </span>
                {idx < JOURNEY_NODES.length - 1 && (
                  <ArrowRight
                    className={`h-4 w-4 hidden lg:block transition-transform duration-200 ${
                      isActive
                        ? "text-[#8CD9BE] translate-x-0.5"
                        : "text-steel-grey/60"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-2.5 font-heading text-[18px] font-bold leading-snug">
                {node.title}
              </p>
              <p
                className={`mt-1 text-[13px] ${
                  isActive ? "text-white/75" : "text-graphite"
                }`}
              >
                {node.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Stage Detail Provisions Bar */}
      <div className="border-t border-border-grey pt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        {current.provisions.map((item, idx) => (
          <div
            key={item}
            className="bg-light-grey/70 border border-border-grey px-4 py-3.5 flex items-start gap-3"
          >
            <span className="font-mono text-[11px] font-semibold text-urban-green mt-0.5 shrink-0">
              {current.step}.{idx + 1}
            </span>
            <p className="text-[13.5px] leading-relaxed text-navy">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

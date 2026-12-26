"use client";

import { useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";

interface CorridorNode {
  id: string;
  step: string;
  label: string;
  shortRole: string;
  explanation: string;
  keyElements: string[];
}

const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: "metro-station",
    step: "01",
    label: "Metro Station",
    shortRole: "Concourse tie-in",
    explanation:
      "Connects at concourse or entry level so commuters transition out of the station without descending to congested street footpaths.",
    keyElements: [
      "Station concourse or exit interface",
      "Transit authority coordination",
      "Clear passenger wayfinding",
    ],
  },
  {
    id: "walkway",
    step: "02",
    label: "Walkway",
    shortRole: "Grade-separated span",
    explanation:
      "A covered elevated corridor (or exploratory guided span where distance requires) carries people safely above arterial roads, rail lines, or drains.",
    keyElements: [
      "Weather & heat protection",
      "Engineered road clearances",
      "Natural daylight & ventilation",
    ],
  },
  {
    id: "access-core",
    step: "03",
    label: "Access Core",
    shortRole: "Vertical circulation",
    explanation:
      "Lifts, escalators, stairs, and sheltered transfer zones ensure barrier-free movement for senior citizens, families, and peak-hour commuters.",
    keyElements: [
      "Passenger lifts & escalators",
      "Barrier-free ramps & tactile paths",
      "Power, lighting & upkeep planning",
    ],
  },
  {
    id: "development",
    step: "04",
    label: "Development",
    shortRole: "Direct arrival",
    explanation:
      "Lands cleanly at the township podium, commercial plaza, or urban destination—turning nearby metro proximity into practical daily access.",
    keyElements: [
      "Sheltered arrival plaza",
      "Boundary & security integration",
      "Direct internal walkway link",
    ],
  },
];

function NodeGraphic({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#FFFFFF" : "#082B55";
  const accent = active ? "#79C4EC" : "#0879B9";

  switch (id) {
    case "metro-station":
      return (
        <svg viewBox="0 0 64 44" className="h-10 w-14" aria-hidden="true">
          <rect x="6" y="10" width="52" height="20" fill="none" stroke={stroke} strokeWidth="2.2" />
          <line x1="2" y1="30" x2="62" y2="30" stroke={stroke} strokeWidth="2.2" />
          <line x1="16" y1="30" x2="16" y2="41" stroke={stroke} strokeWidth="2.5" />
          <line x1="48" y1="30" x2="48" y2="41" stroke={stroke} strokeWidth="2.5" />
          <rect x="14" y="15" width="10" height="9" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.4" />
          <rect x="27" y="15" width="10" height="9" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.4" />
          <rect x="40" y="15" width="10" height="9" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.4" />
          <polygon points="4,10 60,10 54,4 10,4" fill={accent} />
        </svg>
      );
    case "walkway":
      return (
        <svg viewBox="0 0 64 44" className="h-10 w-14" aria-hidden="true">
          <rect x="4" y="14" width="56" height="14" fill="none" stroke={stroke} strokeWidth="2.2" />
          <line x1="4" y1="11" x2="60" y2="11" stroke={accent} strokeWidth="2.4" />
          <line x1="16" y1="14" x2="16" y2="28" stroke={accent} strokeWidth="1.5" />
          <line x1="28" y1="14" x2="28" y2="28" stroke={accent} strokeWidth="1.5" />
          <line x1="40" y1="14" x2="40" y2="28" stroke={accent} strokeWidth="1.5" />
          <line x1="52" y1="14" x2="52" y2="28" stroke={accent} strokeWidth="1.5" />
          <line x1="14" y1="28" x2="10" y2="41" stroke={stroke} strokeWidth="2.5" />
          <line x1="50" y1="28" x2="54" y2="41" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case "access-core":
      return (
        <svg viewBox="0 0 64 44" className="h-10 w-14" aria-hidden="true">
          <rect x="8" y="6" width="48" height="34" fill="none" stroke={stroke} strokeWidth="2.2" />
          <rect x="14" y="11" width="14" height="24" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.6" />
          <rect x="17" y="18" width="8" height="10" fill={stroke} />
          <line x1="34" y1="14" x2="50" y2="34" stroke={stroke} strokeWidth="3" />
          <line x1="34" y1="14" x2="50" y2="34" stroke={accent} strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 44" className="h-10 w-14" aria-hidden="true">
          <rect x="8" y="6" width="22" height="34" fill="none" stroke={stroke} strokeWidth="2.2" />
          <rect x="34" y="14" width="22" height="26" fill="none" stroke={stroke} strokeWidth="2.2" />
          <line x1="13" y1="13" x2="25" y2="13" stroke={accent} strokeWidth="2" />
          <line x1="13" y1="20" x2="25" y2="20" stroke={accent} strokeWidth="2" />
          <line x1="13" y1="27" x2="25" y2="27" stroke={accent} strokeWidth="2" />
          <line x1="39" y1="21" x2="51" y2="21" stroke={accent} strokeWidth="2" />
          <line x1="39" y1="28" x2="51" y2="28" stroke={accent} strokeWidth="2" />
        </svg>
      );
  }
}

export function InteractiveCorridorDiagram() {
  const [activeId, setActiveId] = useState<string>(CORRIDOR_NODES[0].id);
  const activeNode =
    CORRIDOR_NODES.find((node) => node.id === activeId) || CORRIDOR_NODES[0];

  return (
    <div className="bg-white border border-border-grey">
      <div className="px-6 sm:px-8 py-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Interactive Connectivity System
          </p>
          <h3 className="mt-1 font-heading text-[20px] sm:text-[22px] font-bold text-navy">
            Metro Station &rarr; Walkway &rarr; Access Core &rarr; Development
          </h3>
        </div>
        <span className="text-[14px] text-graphite">
          Hover or tap any stage to inspect
        </span>
      </div>

      {/* Desktop Horizontal Interactive Flow (lg+) */}
      <div className="hidden lg:block p-8">
        <div
          className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-3"
          role="tablist"
          aria-label="Connectivity stages"
        >
          {CORRIDOR_NODES.map((node, idx) => {
            const isActive = node.id === activeId;
            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  onClick={() => setActiveId(node.id)}
                  className={`text-left p-5 border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "bg-navy border-navy text-white"
                      : "bg-light-grey border-border-grey text-navy hover:border-infra-blue"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[12px] font-bold ${
                        isActive ? "text-[#79C4EC]" : "text-infra-blue"
                      }`}
                    >
                      STEP {node.step}
                    </span>
                    <NodeGraphic id={node.id} active={isActive} />
                  </div>
                  <p
                    className={`mt-4 font-heading text-[18px] font-bold ${
                      isActive ? "text-white" : "text-navy"
                    }`}
                  >
                    {node.label}
                  </p>
                  <p
                    className={`mt-1 text-[14px] ${
                      isActive ? "text-white/80" : "text-graphite"
                    }`}
                  >
                    {node.shortRole}
                  </p>
                </button>

                {idx < CORRIDOR_NODES.length - 1 && (
                  <div className="flex items-center justify-center px-1" aria-hidden="true">
                    <ArrowRight className="h-5 w-5 text-infra-blue" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Stage Explanation Panel */}
        <div
          role="tabpanel"
          className="mt-6 bg-light-grey border border-border-grey border-l-4 border-l-infra-blue p-7 grid grid-cols-12 gap-8 items-center"
        >
          <div className="col-span-7">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-infra-blue">
              Stage {activeNode.step} &middot; {activeNode.label}
            </p>
            <p className="mt-2 text-[16px] leading-[1.7] text-navy font-medium">
              {activeNode.explanation}
            </p>
          </div>
          <ul className="col-span-5 space-y-2 border-l border-border-grey pl-6">
            {activeNode.keyElements.map((el) => (
              <li
                key={el}
                className="flex items-center gap-2.5 text-[15px] text-graphite"
              >
                <span className="h-1.5 w-1.5 bg-infra-blue shrink-0" aria-hidden="true" />
                <span>{el}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Stack (< lg) — No tiny diagrams */}
      <div className="lg:hidden p-5 sm:p-6 space-y-3">
        {CORRIDOR_NODES.map((node, idx) => {
          const isActive = node.id === activeId;
          return (
            <div key={node.id}>
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveId(node.id)}
                className={`w-full text-left p-5 border transition-colors ${
                  isActive
                    ? "bg-navy border-navy text-white"
                    : "bg-light-grey border-border-grey text-navy"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span
                      className={`font-mono text-[12px] font-bold ${
                        isActive ? "text-[#79C4EC]" : "text-infra-blue"
                      }`}
                    >
                      STEP {node.step} &middot; {node.shortRole}
                    </span>
                    <p
                      className={`mt-1 font-heading text-[19px] font-bold ${
                        isActive ? "text-white" : "text-navy"
                      }`}
                    >
                      {node.label}
                    </p>
                  </div>
                  <NodeGraphic id={node.id} active={isActive} />
                </div>

                {isActive && (
                  <div className="mt-4 pt-4 border-t border-white/15 space-y-3">
                    <p className="text-[16px] leading-[1.65] text-white/90">
                      {node.explanation}
                    </p>
                    <ul className="space-y-1.5">
                      {node.keyElements.map((el) => (
                        <li
                          key={el}
                          className="flex items-center gap-2.5 text-[15px] text-white/80"
                        >
                          <span
                            className="h-1.5 w-1.5 bg-[#79C4EC] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </button>

              {idx < CORRIDOR_NODES.length - 1 && (
                <div
                  className="flex justify-center py-1.5 text-infra-blue"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

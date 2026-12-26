"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What factors determine project cost?",
    answer:
      "Capital and lifecycle cost depend primarily on corridor span length, structural type (steel, composite, or concrete), vertical access requirements (lifts, escalators, and covered entry cores), underground utility relocation, road clearance geometry, and glazing or shading specifications. We establish indicative cost ranges only after assessing site conditions rather than quoting generic per-metre assumptions.",
  },
  {
    question: "What are typical timelines for an urban connectivity project?",
    answer:
      "Schedules vary significantly by site complexity and approval dependencies. A typical sequence moves through initial corridor assessment and feasibility, multidisciplinary engineering design, statutory clearances, off-site steel fabrication, and staged on-site erection. Clarifying authority interfaces and utility constraints early is the most effective way to keep delivery predictable.",
  },
  {
    question: "How are approvals and statutory clearances handled?",
    answer:
      "External transit links typically involve metro rail agencies, municipal corporations, traffic departments, and relevant land or highway authorities. VYOMWAY maps required approvals during feasibility and coordinates licensed engineering consultants and statutory documentation with the project sponsor—without implying pre-existing clearances or bypassing formal authority review.",
  },
  {
    question: "What if the walkway crosses public roads or third-party land?",
    answer:
      "Right-of-way and pier placement are evaluated in the earliest stage of site assessment. We identify municipal road easements, stormwater or utility zones, station boundary tie-ins, and private land interfaces upfront so alignment geometry is realistic before detailed structural design begins.",
  },
  {
    question: "How is long-term maintenance and operations managed?",
    answer:
      "Walkways and vertical access systems succeed only when lifts, escalators, lighting, drainage, glazing, and security remain dependable after handover. We factor maintainability, service access, and clear operational responsibility between the developer, facility management team, and relevant public interfaces directly into the design brief.",
  },
];

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-border-grey divide-y divide-border-grey">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-6 text-left flex items-center justify-between gap-6 group cursor-pointer"
            >
              <span className="font-heading text-[18px] sm:text-[20px] font-bold text-navy group-hover:text-infra-blue transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-navy shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-infra-blue" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-6 pr-4 sm:pr-12">
                <p className="text-[16px] leading-[1.75] text-graphite">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

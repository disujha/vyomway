"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQ_ITEMS = [
  {
    question:
      "Does the developer need to own the land where the connection will be built?",
    answer:
      "Not necessarily. While landing structures or access cores frequently sit within the development parcel, elevated spans commonly cross public roads, municipal easements, or transit corridors. Any alignment beyond the developer's boundary requires right-of-way evaluation and formal permissions from the relevant municipal, highway, or transit authorities.",
  },
  {
    question:
      "Can a private developer fund a connection to a metro station?",
    answer:
      "In many metropolitan jurisdictions, transit agencies and urban development bodies have frameworks that allow private developments to propose, fund, or co-develop last-mile pedestrian connections subject to policy guidelines, technical review, and formal agreements. Applicability, commercial terms, and approval conditions depend on the local authority and are never automatic.",
  },
  {
    question:
      "How do you select between a walkway and an automated passenger system?",
    answer:
      "Selection follows site assessment rather than preference. Covered pedestrian walkways and integrated vertical access systems are typically evaluated first for direct walking distances where structural and landing conditions permit. Automated passenger systems are explored only where distance, elevation, or site constraints indicate walking alone may be impractical—and remain subject to technical, economic, and regulatory feasibility.",
  },
  {
    question:
      "Which authorities and transport operators may need to be involved?",
    answer:
      "Depending on corridor geometry, coordination may involve the metro rail operator, municipal corporation, urban development authority, traffic police, utility agencies, or railway/highway departments. Mapping the relevant institutional stakeholders and approval sequence is an early part of our site assessment.",
  },
  {
    question:
      "Can VYOMWAY coordinate specialist engineering and EPC partners?",
    answer:
      "Yes. Connectivity infrastructure spans structural, civil, architectural, vertical transport, safety, and systems disciplines. VYOMWAY structures the project scope and coordinates qualified engineering consultants, specialist technology providers, and EPC contractors appropriate to each project's requirements.",
  },
  {
    question:
      "What information is needed to initiate a connectivity assessment?",
    answer:
      "To begin an initial conversation, a site location or Google Maps pin, approximate relationship to the nearest operational or planned metro station, development type and stage, and any known boundary or road constraints are sufficient. Formal surveys and drawings can follow if the opportunity warrants deeper feasibility study.",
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
              className="w-full py-6 text-left flex items-start justify-between gap-6 group cursor-pointer"
            >
              <span className="font-heading text-[18px] sm:text-[19px] font-semibold text-navy group-hover:text-infra-blue transition-colors leading-snug">
                {item.question}
              </span>
              <span className="mt-1 text-navy/70 group-hover:text-infra-blue transition-colors shrink-0">
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="pb-6 pr-2 sm:pr-12">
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

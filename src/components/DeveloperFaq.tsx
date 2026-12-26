"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const DEVELOPER_FAQ_ITEMS = [
  {
    question: "Why appoint VYOMWAY instead of approaching a contractor directly?",
    answer:
      "A single bridge contractor, lift supplier, or transit equipment vendor naturally proposes what they fabricate or sell. VYOMWAY works on the developer's side first—defining the connectivity requirement, evaluating whether a walkway, integrated access core, automated cabin, ropeway, or hybrid solution fits the site, and structuring the engineering and procurement scope before contractor packages are tendered.",
  },
  {
    question: "Can VYOMWAY work with our existing architect and PMC?",
    answer:
      "Yes. Dedicated connectivity infrastructure must integrate smoothly with your masterplan architect, development facade, podium levels, and project management consultant (PMC). VYOMWAY coordinates specialized external transit and corridor requirements alongside your existing design and delivery team rather than replacing them.",
  },
  {
    question: "Can VYOMWAY compare walkway, cabin and ropeway options?",
    answer:
      "Yes. Technology-neutral comparison is central to our role. During a Connectivity Opportunity Assessment, we evaluate elevated walkways, integrated access systems, automated passenger cabin concepts, ropeway-based connections, and hybrid layouts against distance, terrain, land availability, passenger demand, statutory pathways, capital cost, and long-term operations.",
  },
  {
    question: "Who performs the structural and specialist engineering?",
    answer:
      "Licensed structural, civil, geotechnical, architectural, MEP, traffic, and safety consultants perform the respective formal engineering design, proof-checking, and statutory sign-offs. VYOMWAY defines the integrated project brief and coordinates these specialist disciplines so the structure, access systems, and urban interfaces work together coherently.",
  },
  {
    question: "Does VYOMWAY undertake construction itself or work with EPC partners?",
    answer:
      "VYOMWAY is a project development and integration organisation—not a civil construction contractor or equipment manufacturer. Construction, fabrication, equipment supply, and commissioning are executed by qualified EPC contractors and specialist suppliers selected according to the project's technical and commercial requirements.",
  },
  {
    question: "Can the project be developed in phases?",
    answer:
      "In many large townships and commercial developments, phased delivery is practical—for example, aligning landing provisions, podium reserves, and primary pedestrian links with earlier phases while preserving structural or corridor provisions for future expansions as occupancy grows. Phasing viability is evaluated during option assessment.",
  },
  {
    question: "What information is required for an initial assessment?",
    answer:
      "For an initial discussion, your site location, approximate relationship to the nearby metro station or target destination, development type and stage, and any known road, rail, or boundary constraints are sufficient. For a formal Connectivity Opportunity Assessment, site plans, masterplan drawings, and parcel boundaries allow deeper route and engineering evaluation.",
  },
];

export function DeveloperFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-border-grey divide-y divide-border-grey">
      {DEVELOPER_FAQ_ITEMS.map((item, idx) => {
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

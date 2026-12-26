import { Check } from "lucide-react";

const COMPARISON_OPTIONS = [
  {
    code: "A",
    title: "Elevated Pedestrian Walkway",
    suitability:
      "Suitable for pedestrian connections where route alignment, urban clearance, landing space, and structural feasibility permit direct walking access.",
    considerations: [
      "Direct, continuous self-paced pedestrian movement",
      "Weather-protected corridor separated from surface traffic",
      "Requires practical vertical access at both ends",
    ],
    status: "Conventional pedestrian infrastructure",
  },
  {
    code: "B",
    title: "Integrated Access Infrastructure",
    suitability:
      "Suitable where multiple levels, barrier-free accessibility, longer horizontal spans, and high-volume passenger circulation must be resolved seamlessly.",
    considerations: [
      "Combines passenger lifts, escalators, and travellators",
      "Addresses grade separation between concourses and podiums",
      "Depends on reliable mechanical upkeep and power planning",
    ],
    status: "Vertical & horizontal access systems",
  },
  {
    code: "C",
    title: "Automated Passenger & Ropeway Systems",
    suitability:
      "Potentially suitable where site conditions, distance, elevation, passenger requirements, and operating economics justify evaluating automated cabins, guided transport, or ropeway-based connections.",
    considerations: [
      "Evaluated objectively alongside specialist system providers",
      "Higher electromechanical, safety, and statutory coordination scope",
      "Exploratory — strictly subject to feasibility and approvals",
    ],
    status: "Exploratory — Subject to feasibility & approvals",
    conceptual: true,
  },
  {
    code: "D",
    title: "Hybrid Infrastructure",
    suitability:
      "May combine covered walkways, vertical access terminals, and specialised elements depending on phased development plans and site constraints.",
    considerations: [
      "Tailored to complex multi-parcel or phased developments",
      "Balances immediate pedestrian access with future adaptability",
      "Structured around site-specific structural and land realities",
    ],
    status: "Site-specific integrated architecture",
  },
];

const SUITABILITY_FACTORS = [
  "Site geography",
  "Distance and alignment",
  "Passenger demand",
  "Land and right-of-way",
  "Structural conditions",
  "Existing transport interfaces",
  "Regulatory and safety requirements",
  "Capital and operating costs",
  "Long-term maintenance",
];

export function SolutionComparisonFramework() {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COMPARISON_OPTIONS.map((option) => (
          <div
            key={option.code}
            className="bg-white border border-border-grey flex flex-col justify-between"
          >
            <div className="p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-border-grey">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-navy font-heading text-[13px] font-extrabold text-white">
                    {option.code}
                  </span>
                  <h3 className="font-heading text-[19px] sm:text-[20px] font-bold text-navy">
                    {option.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-[1.72] text-graphite">
                {option.suitability}
              </p>

              <ul className="mt-5 space-y-2.5">
                {option.considerations.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] text-graphite"
                  >
                    <Check
                      className="h-4 w-4 text-infra-blue shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] border-t border-border-grey ${
                option.conceptual
                  ? "bg-light-grey text-navy border-l-4 border-l-energy-orange"
                  : "bg-light-grey/70 text-infra-blue"
              }`}
            >
              {option.status}
            </div>
          </div>
        ))}
      </div>

      {/* Nine Suitability Determinants */}
      <div className="bg-white border border-border-grey p-7 sm:p-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
              Objective Assessment Principle
            </p>
            <h3 className="mt-2 font-heading text-[22px] font-bold text-navy leading-snug">
              No Single Approach Is Universally Faster, Simpler, or Better.
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
              Final infrastructure suitability is determined through site-level
              feasibility rather than assumptions. Each project is evaluated
              against nine practical engineering and commercial factors:
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SUITABILITY_FACTORS.map((factor, idx) => (
                <li
                  key={factor}
                  className="bg-light-grey border border-border-grey px-4 py-3.5 text-[13.5px] font-medium text-navy flex items-start gap-2.5"
                >
                  <span className="font-mono text-[11px] font-bold text-infra-blue mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

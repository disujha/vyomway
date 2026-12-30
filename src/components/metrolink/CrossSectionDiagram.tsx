const PRELIMINARY_PARAMETERS = [
  { label: "Reference Crossing", value: "30 metres" },
  { label: "Typical Clear Pedestrian Width", value: "3.5 metres" },
  { label: "Typical Structural Module Target", value: "10–15 metres" },
  { label: "Proposed Clear Internal Width", value: "~4.0 metres" },
  { label: "Preliminary Clear Headroom Target", value: "2.75 m minimum" },
];

export function CrossSectionDiagram() {
  return (
    <div className="bg-white border border-border-grey">
      <div className="px-6 py-4 border-b border-border-grey flex flex-wrap items-center justify-between gap-3 bg-light-grey/60">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
          FIG 02 &middot; Typical Cross-Section &amp; Preliminary Reference Envelope
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-urban-green font-medium">
          Illustrative Concept Dimensions &mdash; Not For Construction
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* CAD-Style Cross-Section Vector Drawing */}
        <div className="lg:col-span-8 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-border-grey bg-[#F9FBFC]">
          <svg
            viewBox="0 0 760 440"
            role="img"
            aria-label="Dimensioned cross-section technical drawing of VYOMWAY MetroLink bridge showing 4 metre proposed internal width, 3.5 metre typical clear pedestrian width, 2.75 metre minimum clear headroom target, curved canopy roof, perforated facade screens, longitudinal girders, bearings, and central pier"
            className="w-full h-auto"
          >
            <defs>
              <pattern
                id="sec-grid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#E3E8ED"
                  strokeWidth="0.6"
                />
              </pattern>
              <marker
                id="dim-tick"
                viewBox="0 0 10 10"
                refX="5"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 1 9 L 9 1" stroke="#082B55" strokeWidth="1.6" />
              </marker>
            </defs>

            <rect width="760" height="440" fill="url(#sec-grid)" />

            {/* Vertical Centerline */}
            <line
              x1="380"
              y1="26"
              x2="380"
              y2="424"
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="8 4 2 4"
            />

            {/* Curved Roof Canopy Shell */}
            <path
              d="M 148,118 Q 380,44 612,118 L 606,130 Q 380,62 154,130 Z"
              fill="#FFFFFF"
              stroke="#082B55"
              strokeWidth="2.2"
            />
            {/* Roof Structural Arch Rib */}
            <path
              d="M 168,128 Q 380,68 592,128"
              fill="none"
              stroke="#082B55"
              strokeWidth="6"
            />
            {/* Skylight Clerestory Crown */}
            <path
              d="M 332,77 Q 380,68 428,77"
              fill="none"
              stroke="#0879B9"
              strokeWidth="4.5"
            />

            {/* Concealed Perimeter Rainwater Gutters */}
            <rect
              x="148"
              y="118"
              width="14"
              height="12"
              fill="#0879B9"
              stroke="#082B55"
              strokeWidth="1.2"
            />
            <rect
              x="598"
              y="118"
              width="14"
              height="12"
              fill="#0879B9"
              stroke="#082B55"
              strokeWidth="1.2"
            />

            {/* Natural Cross-Ventilation Airflow Arrows under Eaves */}
            <g stroke="#1E6B52" strokeWidth="1.5" fill="none">
              <path d="M 118,144 L 164,144" />
              <path d="M 157,139 L 164,144 L 157,149" />
              <path d="M 596,144 L 642,144" />
              <path d="M 635,139 L 642,144 L 635,149" />
            </g>

            {/* Left & Right Vertical Structural Posts */}
            <rect
              x="176"
              y="128"
              width="14"
              height="156"
              fill="#082B55"
            />
            <rect
              x="570"
              y="128"
              width="14"
              height="156"
              fill="#082B55"
            />

            {/* Perforated Aluminium Facade & Selective Glazing Screens */}
            <rect
              x="167"
              y="156"
              width="9"
              height="118"
              fill="#CBD5E1"
              stroke="#082B55"
              strokeWidth="1.2"
            />
            <rect
              x="584"
              y="156"
              width="9"
              height="118"
              fill="#BAE6FD"
              fillOpacity="0.65"
              stroke="#0879B9"
              strokeWidth="1.2"
            />

            {/* Handrails (Interior Clear Pedestrian Envelope) */}
            <line
              x1="210"
              y1="214"
              x2="210"
              y2="284"
              stroke="#5B6674"
              strokeWidth="2.5"
            />
            <circle cx="210" cy="214" r="3.5" fill="#082B55" />
            <line
              x1="550"
              y1="214"
              x2="550"
              y2="284"
              stroke="#5B6674"
              strokeWidth="2.5"
            />
            <circle cx="550" cy="214" r="3.5" fill="#082B55" />

            {/* Subtle Human Scale Silhouettes (Standing Commuters & Wheelchair Clearance) */}
            <g fill="#082B55" opacity="0.18">
              <circle cx="318" cy="198" r="10" />
              <rect x="307" y="211" width="22" height="44" rx="5" />
              <rect x="310" y="255" width="7" height="29" />
              <rect x="319" y="255" width="7" height="29" />

              <circle cx="438" cy="202" r="9.5" />
              <rect x="428" y="214" width="20" height="42" rx="5" />
              <rect x="430" y="256" width="6.5" height="28" />
              <rect x="439" y="256" width="6.5" height="28" />
            </g>

            {/* Composite Pedestrian Deck Slab */}
            <rect
              x="170"
              y="284"
              width="420"
              height="18"
              fill="#DCE4EC"
              stroke="#082B55"
              strokeWidth="1.8"
            />
            {/* Anti-Skid + Tactile Surface Line */}
            <line
              x1="210"
              y1="284"
              x2="550"
              y2="284"
              stroke="#1E6B52"
              strokeWidth="3"
            />

            {/* Primary Longitudinal Box Girders */}
            <rect
              x="176"
              y="302"
              width="38"
              height="38"
              fill="#082B55"
              stroke="#051D3B"
              strokeWidth="1.4"
            />
            <rect
              x="546"
              y="302"
              width="38"
              height="38"
              fill="#082B55"
              stroke="#051D3B"
              strokeWidth="1.4"
            />
            {/* Transverse Cross Girder */}
            <rect
              x="214"
              y="306"
              width="332"
              height="22"
              fill="#334E6F"
              stroke="#082B55"
              strokeWidth="1.3"
            />

            {/* Elastomeric Bearings */}
            <rect
              x="312"
              y="328"
              width="34"
              height="12"
              fill="#1E6B52"
              stroke="#051D3B"
              strokeWidth="1.2"
            />
            <rect
              x="414"
              y="328"
              width="34"
              height="12"
              fill="#1E6B52"
              stroke="#051D3B"
              strokeWidth="1.2"
            />

            {/* Pier Cap & Structural Column */}
            <polygon
              points="296,340 464,340 442,366 318,366"
              fill="#94A3B8"
              stroke="#082B55"
              strokeWidth="1.6"
            />
            <rect
              x="348"
              y="366"
              width="64"
              height="56"
              fill="#CBD5E1"
              stroke="#082B55"
              strokeWidth="1.6"
            />

            {/* DIMENSION LINES (Exact CAD Annotations) */}
            {/* 1. Proposed Clear Internal Width (~4.0 m) */}
            <g stroke="#082B55" strokeWidth="1.2">
              <line x1="190" y1="36" x2="190" y2="110" strokeDasharray="3 3" stroke="#94A3B8" />
              <line x1="570" y1="36" x2="570" y2="110" strokeDasharray="3 3" stroke="#94A3B8" />
              <line
                x1="190"
                y1="42"
                x2="570"
                y2="42"
                markerStart="url(#dim-tick)"
                markerEnd="url(#dim-tick)"
              />
            </g>
            <rect x="285" y="29" width="190" height="24" fill="#F9FBFC" />
            <text
              x="380"
              y="45"
              textAnchor="middle"
              fontSize="11.5"
              fontFamily="var(--font-mono), monospace"
              fontWeight="600"
              fill="#082B55"
            >
              ~4.0 m INTERNAL WIDTH
            </text>

            {/* 2. Typical Clear Pedestrian Width (3.5 m) */}
            <g stroke="#1E6B52" strokeWidth="1.3">
              <line x1="210" y1="244" x2="210" y2="278" strokeDasharray="2 2" />
              <line x1="550" y1="244" x2="550" y2="278" strokeDasharray="2 2" />
              <line x1="210" y1="262" x2="550" y2="262" />
              <line x1="210" y1="256" x2="210" y2="268" />
              <line x1="550" y1="256" x2="550" y2="268" />
            </g>
            <rect x="278" y="250" width="204" height="22" fill="#FFFFFF" stroke="#1E6B52" strokeWidth="0.9" />
            <text
              x="380"
              y="265"
              textAnchor="middle"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
              fontWeight="600"
              fill="#1E6B52"
            >
              3.5 m CLEAR PEDESTRIAN WIDTH
            </text>

            {/* 3. Preliminary Clear Headroom Target (2.75 m min) */}
            <g stroke="#0879B9" strokeWidth="1.3">
              <line x1="248" y1="114" x2="248" y2="284" />
              <line x1="242" y1="114" x2="254" y2="114" />
              <line x1="242" y1="284" x2="254" y2="284" />
            </g>
            <rect x="195" y="168" width="110" height="32" fill="#FFFFFF" stroke="#0879B9" strokeWidth="0.9" />
            <text
              x="250"
              y="181"
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
              fontWeight="600"
              fill="#0879B9"
            >
              2.75 m MIN.
            </text>
            <text
              x="250"
              y="194"
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono), monospace"
              fill="#454B54"
            >
              HEADROOM TARGET
            </text>

            {/* Technical Callout Annotations */}
            <g fontSize="10" fontFamily="var(--font-mono), monospace" fill="#454B54">
              <text x="16" y="126" fill="#082B55" fontWeight="600">
                RAINWATER GUTTER
              </text>
              <line x1="126" y1="123" x2="146" y2="123" stroke="#94A3B8" strokeWidth="1" />

              <text x="16" y="148" fill="#1E6B52" fontWeight="600">
                NATURAL AIRFLOW
              </text>

              <text x="16" y="218" fill="#082B55" fontWeight="600">
                PERFORATED SCREEN
              </text>
              <line x1="138" y1="215" x2="165" y2="215" stroke="#94A3B8" strokeWidth="1" />

              <text x="612" y="218" fill="#0879B9" fontWeight="600">
                SELECTIVE GLAZING
              </text>
              <line x1="594" y1="215" x2="609" y2="215" stroke="#94A3B8" strokeWidth="1" />

              <text x="612" y="324" fill="#082B55" fontWeight="600">
                PRIMARY GIRDERS
              </text>
              <line x1="586" y1="321" x2="609" y2="321" stroke="#94A3B8" strokeWidth="1" />

              <text x="488" y="388" fill="#1E6B52" fontWeight="600">
                ELASTOMERIC BEARINGS
              </text>
              <line x1="448" y1="336" x2="484" y2="384" stroke="#94A3B8" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Right: Preliminary Reference Parameters Table & Mandatory Qualification */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-infra-blue font-semibold">
                Preliminary Reference Parameters
              </p>
              <h3 className="mt-2 font-heading text-[22px] font-bold text-navy leading-snug">
                Modular Envelope Baseline
              </h3>
            </div>

            <dl className="divide-y divide-border-grey border-y border-border-grey">
              {PRELIMINARY_PARAMETERS.map((param) => (
                <div
                  key={param.label}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[13.5px] text-graphite">{param.label}</dt>
                  <dd className="font-mono text-[13.5px] font-semibold text-navy shrink-0">
                    {param.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-light-grey border-l-3 border-navy p-4 text-[12.5px] leading-relaxed text-graphite">
            <strong className="text-navy">Preliminary concept parameters:</strong>{" "}
            Dimensions shown represent an indicative reference crossing and are
            not certified or universally applicable specifications. Final spans,
            widths, headroom, vertical road clearances, and structural sizing
            remain subject to site survey, licensed engineering design, and
            authority requirements.
          </div>
        </div>
      </div>
    </div>
  );
}

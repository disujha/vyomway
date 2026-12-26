export function MetroToTownshipDiagram() {
  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-border-grey">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Schematic 01
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[21px] font-bold text-navy">
            Metro Station to Township Integrated Connectivity Profile
          </h3>
        </div>
        <span className="text-[12px] text-graphite font-medium">
          Illustrative Elevation Diagram
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1120 380"
          role="img"
          aria-labelledby="metro-township-title metro-township-desc"
          className="w-full min-w-[760px] h-auto"
        >
          <title id="metro-township-title">
            Metro Station to Residential Township Elevated Connection Schematic
          </title>
          <desc id="metro-township-desc">
            Four-part architectural schematic showing a metro station concourse connecting across an urban arterial road via an elevated covered walkway to a township access terminal with lifts and escalators leading into a residential community.
          </desc>

          {/* Subtle architectural grid */}
          <defs>
            <pattern id="archGrid01" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E3E8ED" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="1120" height="320" fill="#F4F6F8" />
          <rect x="0" y="0" width="1120" height="320" fill="url(#archGrid01)" />

          {/* Ground datum line */}
          <line x1="20" y1="292" x2="1100" y2="292" stroke="#082B55" strokeWidth="2" />

          {/* Arterial Road Zone */}
          <rect x="285" y="274" width="330" height="18" fill="#454B54" />
          <line
            x1="295"
            y1="283"
            x2="605"
            y2="283"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="12 10"
          />
          <text
            x="450"
            y="312"
            textAnchor="middle"
            fill="#454B54"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            URBAN ARTERIAL ROADWAY &amp; TRAFFIC CORRIDOR
          </text>

          {/* 01: Metro Station */}
          <g>
            {/* Piers */}
            <rect x="78" y="196" width="22" height="96" fill="#082B55" />
            <rect x="196" y="196" width="22" height="96" fill="#082B55" />
            {/* Viaduct Deck */}
            <rect x="44" y="176" width="212" height="22" fill="#082B55" />
            {/* Station Concourse Box */}
            <rect x="52" y="102" width="196" height="74" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            {/* Roof Canopy */}
            <polygon points="40,102 260,102 246,84 54,84" fill="#082B55" />
            {/* Glazing bays */}
            <rect x="70" y="120" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="116" y="120" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="162" y="120" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="208" y="120" width="26" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            {/* Station Badge */}
            <rect x="52" y="42" width="24" height="20" fill="#082B55" />
            <text x="64" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              01
            </text>
            <text x="86" y="56" fill="#082B55" fontSize="13" fontWeight="700">
              METRO STATION
            </text>
            <text x="52" y="72" fill="#454B54" fontSize="11">
              Concourse level integration
            </text>
          </g>

          {/* 02: Elevated Covered Connection */}
          <g>
            {/* Support Piers outside roadway */}
            <path d="M 314 198 L 302 292 L 320 292 L 328 198 Z" fill="#082B55" />
            <path d="M 578 198 L 570 292 L 588 292 L 594 198 Z" fill="#082B55" />

            {/* Steel Bottom Girder */}
            <rect x="248" y="182" width="388" height="16" fill="#082B55" />
            {/* Glazed Covered Walkway Body */}
            <rect x="248" y="132" width="388" height="50" fill="#FFFFFF" stroke="#0879B9" strokeWidth="2" />
            {/* Roof Louver Line */}
            <rect x="248" y="126" width="388" height="7" fill="#0879B9" />
            {/* Truss / Glass Mullions */}
            {[288, 328, 368, 408, 448, 488, 528, 568, 608].map((x) => (
              <line key={x} x1={x} y1="133" x2={x} y2="182" stroke="#0879B9" strokeWidth="1.2" strokeOpacity="0.55" />
            ))}
            {/* Directional Flow Arrow */}
            <line x1="292" y1="157" x2="584" y2="157" stroke="#F58220" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="584,151 598,157 584,163" fill="#F58220" />

            {/* Clearance Indicator */}
            <line x1="450" y1="202" x2="450" y2="270" stroke="#0879B9" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="372" y="227" width="156" height="20" fill="#FFFFFF" stroke="#E3E8ED" strokeWidth="1" />
            <text x="450" y="241" textAnchor="middle" fill="#0879B9" fontSize="10.5" fontWeight="600">
              Grade-separated clearance
            </text>

            {/* Label */}
            <rect x="330" y="42" width="24" height="20" fill="#0879B9" />
            <text x="342" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              02
            </text>
            <text x="364" y="56" fill="#082B55" fontSize="13" fontWeight="700">
              ELEVATED CONNECTION
            </text>
            <text x="330" y="72" fill="#454B54" fontSize="11">
              Weather-protected walkway or guided mobility span
            </text>
          </g>

          {/* 03: Township Access Terminal */}
          <g>
            <rect x="636" y="114" width="160" height="178" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            <rect x="630" y="106" width="172" height="10" fill="#082B55" />
            {/* Lift Core */}
            <rect x="652" y="132" width="44" height="148" fill="#0879B9" fillOpacity="0.14" stroke="#0879B9" strokeWidth="1.5" />
            <line x1="674" y1="132" x2="674" y2="280" stroke="#0879B9" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="662" y="168" width="24" height="30" fill="#082B55" />
            {/* Escalator Diagonal */}
            <line x1="712" y1="176" x2="780" y2="268" stroke="#082B55" strokeWidth="6" />
            <line x1="712" y1="176" x2="780" y2="268" stroke="#F58220" strokeWidth="1.8" />
            <text x="674" y="290" textAnchor="middle" fill="#454B54" fontSize="9.5" fontWeight="600">
              LIFT
            </text>
            <text x="748" y="290" textAnchor="middle" fill="#454B54" fontSize="9.5" fontWeight="600">
              ESCALATOR
            </text>

            {/* Label */}
            <rect x="636" y="42" width="24" height="20" fill="#F58220" />
            <text x="648" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              03
            </text>
            <text x="670" y="56" fill="#082B55" fontSize="13" fontWeight="700">
              ACCESS TERMINAL
            </text>
            <text x="636" y="72" fill="#454B54" fontSize="11">
              Lifts, escalators &amp; sheltered plaza
            </text>
          </g>

          {/* 04: Residential Community */}
          <g>
            {/* Covered Arrival Canopy */}
            <line x1="796" y1="252" x2="862" y2="252" stroke="#0879B9" strokeWidth="3" />
            <line x1="829" y1="252" x2="829" y2="292" stroke="#0879B9" strokeWidth="2" />
            {/* Tower 1 */}
            <rect x="862" y="110" width="84" height="182" fill="#082B55" />
            {[126, 146, 166, 186, 206, 226, 246].map((y) => (
              <g key={y}>
                <rect x="874" y={y} width="24" height="10" fill="#FFFFFF" fillOpacity="0.22" />
                <rect x="910" y={y} width="24" height="10" fill="#FFFFFF" fillOpacity="0.22" />
              </g>
            ))}
            {/* Tower 2 */}
            <rect x="962" y="142" width="96" height="150" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            {[158, 178, 198, 218, 238, 258].map((y) => (
              <g key={y}>
                <rect x="976" y={y} width="28" height="10" fill="#0879B9" fillOpacity="0.22" />
                <rect x="1016" y={y} width="28" height="10" fill="#0879B9" fillOpacity="0.22" />
              </g>
            ))}

            {/* Label */}
            <rect x="862" y="42" width="24" height="20" fill="#082B55" />
            <text x="874" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              04
            </text>
            <text x="896" y="56" fill="#082B55" fontSize="13" fontWeight="700">
              TOWNSHIP COMMUNITY
            </text>
            <text x="862" y="72" fill="#454B54" fontSize="11">
              Direct barrier-free urban destination
            </text>
          </g>

          {/* Bottom Step Flow Bar */}
          <g transform="translate(0, 336)">
            <rect x="20" y="0" width="1080" height="36" fill="#082B55" />
            <text x="150" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Transit Arrival
            </text>
            <text x="290" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="450" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Grade-Separated Corridor
            </text>
            <text x="610" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="720" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Universal Vertical Access
            </text>
            <text x="835" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="965" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Direct Development Entry
            </text>
          </g>
        </svg>
      </div>
    </figure>
  );
}

export function PassengerJourneyDiagram() {
  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-border-grey">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Passenger Journey Analysis
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Fragmented Ground Access vs. Integrated Elevated Connectivity
          </h3>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1000 320"
          role="img"
          aria-labelledby="journey-title journey-desc"
          className="w-full min-w-[680px] h-auto"
        >
          <title id="journey-title">Passenger Journey Comparison Diagram</title>
          <desc id="journey-desc">
            Compares a fragmented street-level journey with weather exposure and road crossings against a continuous, sheltered, accessible elevated connection from station concourse to destination.
          </desc>

          {/* Row 1: Fragmented Route */}
          <rect x="0" y="10" width="1000" height="132" fill="#F4F6F8" stroke="#E3E8ED" />
          <rect x="0" y="10" width="6" height="132" fill="#454B54" />
          <text x="24" y="38" fill="#454B54" fontSize="11.5" fontWeight="700" letterSpacing="0.1em">
            TYPICAL FRAGMENTED LAST-MILE ROUTE
          </text>

          {[
            { x: 24, title: "Station Exit", sub: "Descend to street level" },
            { x: 222, title: "Exposed Footpath", sub: "Heat, rain & narrow paths" },
            { x: 420, title: "Arterial Crossing", sub: "Traffic conflicts & waits" },
            { x: 618, title: "Detour & Grade", sub: "Indirect boundary entry" },
            { x: 816, title: "Development Gate", sub: "Long walk to towers" },
          ].map((node, idx) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y="56"
                width="160"
                height="66"
                fill="#FFFFFF"
                stroke="#C9D2DC"
                strokeWidth="1.2"
              />
              <text x={node.x + 14} y="82" fill="#082B55" fontSize="13" fontWeight="700">
                {node.title}
              </text>
              <text x={node.x + 14} y="102" fill="#454B54" fontSize="11">
                {node.sub}
              </text>
              {idx < 4 && (
                <path
                  d={`M ${node.x + 164} 89 L ${node.x + 194} 89`}
                  stroke="#94A0AD"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
            </g>
          ))}

          {/* Row 2: Integrated Route */}
          <rect x="0" y="172" width="1000" height="138" fill="#082B55" />
          <rect x="0" y="172" width="6" height="138" fill="#F58220" />
          <text x="24" y="200" fill="#79C4EC" fontSize="11.5" fontWeight="700" letterSpacing="0.1em">
            INTEGRATED ELEVATED CONNECTIVITY JOURNEY
          </text>

          {[
            { x: 24, title: "Concourse Link", sub: "Direct level transition" },
            { x: 266, title: "Sheltered Span", sub: "Covered, grade-separated" },
            { x: 508, title: "Access Terminal", sub: "Lifts, escalators & circulation" },
            { x: 750, title: "Destination Arrival", sub: "Accessible entry for all users" },
          ].map((node, idx) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y="218"
                width="210"
                height="70"
                fill="#0C376B"
                stroke="#0879B9"
                strokeWidth="1.5"
              />
              <text x={node.x + 16} y="246" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                {node.title}
              </text>
              <text x={node.x + 16} y="268" fill="#C4DCF0" fontSize="11.5">
                {node.sub}
              </text>
              {idx < 3 && (
                <g>
                  <line
                    x1={node.x + 210}
                    y1="253"
                    x2={node.x + 236}
                    y2="253"
                    stroke="#F58220"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points={`${node.x + 236},248 ${node.x + 244},253 ${node.x + 236},258`}
                    fill="#F58220"
                  />
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}

export function ConnectivityAssessmentDiagram() {
  const factors = [
    "Passenger Demand",
    "Corridor Distance",
    "Land Availability",
    "Elevation & Grade",
    "Surrounding Infrastructure",
    "Universal Accessibility",
    "Capital Cost Profile",
    "Operations & Maintenance",
  ];

  const outputs = [
    "Elevated Pedestrian Walkways",
    "Integrated Access Terminals",
    "Automated Passenger Concepts",
    "Custom Site Infrastructure",
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
          Problem-First Methodology
        </p>
        <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
          Site &amp; Connectivity Assessment Framework
        </h3>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1040 380"
          role="img"
          aria-labelledby="assessment-title assessment-desc"
          className="w-full min-w-[720px] h-auto"
        >
          <title id="assessment-title">Connectivity Assessment Diagram</title>
          <desc id="assessment-desc">
            Diagram showing eight site and passenger evaluation parameters feeding into VYOMWAY technical and commercial feasibility assessment to select the right infrastructure solution.
          </desc>

          {/* Left Column: 8 Parameters */}
          <text x="20" y="24" fill="#082B55" fontSize="11.5" fontWeight="700" letterSpacing="0.12em">
            01. SITE &amp; DEMAND PARAMETERS
          </text>
          {factors.map((label, i) => {
            const y = 42 + i * 41;
            return (
              <g key={label}>
                <rect x="20" y={y} width="260" height="32" fill="#F4F6F8" stroke="#E3E8ED" strokeWidth="1.2" />
                <rect x="20" y={y} width="4" height="32" fill="#0879B9" />
                <text x="36" y={y + 20} fill="#082B55" fontSize="12.5" fontWeight="600">
                  {label}
                </text>
                <path
                  d={`M 280 ${y + 16} C 340 ${y + 16}, 340 190, 396 190`}
                  fill="none"
                  stroke="#0879B9"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
              </g>
            );
          })}

          {/* Center Engine */}
          <rect x="396" y="76" width="248" height="228" fill="#082B55" />
          <rect x="396" y="76" width="248" height="5" fill="#F58220" />
          <text x="520" y="114" textAnchor="middle" fill="#79C4EC" fontSize="11" fontWeight="700" letterSpacing="0.14em">
            02. EVALUATION CORE
          </text>
          <text x="520" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">
            VYOMWAY Assessment
          </text>

          {[
            "Problem Definition",
            "Site & Utility Constraints",
            "Technology-Neutral Review",
            "Engineering & Commercial Fit",
          ].map((item, idx) => (
            <g key={item} transform={`translate(418, ${166 + idx * 30})`}>
              <rect width="204" height="24" fill="#0C376B" stroke="#0879B9" strokeWidth="1" />
              <text x="102" y="16" textAnchor="middle" fill="#E6F1FA" fontSize="11.5" fontWeight="500">
                {item}
              </text>
            </g>
          ))}

          {/* Right Column: Solution Pathways */}
          <text x="748" y="24" fill="#082B55" fontSize="11.5" fontWeight="700" letterSpacing="0.12em">
            03. APPROPRIATE SOLUTION
          </text>
          {outputs.map((label, i) => {
            const y = 72 + i * 68;
            return (
              <g key={label}>
                <path
                  d={`M 644 190 C 696 190, 696 ${y + 24}, 748 ${y + 24}`}
                  fill="none"
                  stroke="#082B55"
                  strokeWidth="1.5"
                />
                <polygon points={`742,${y + 19} 750,${y + 24} 742,${y + 29}`} fill="#F58220" />
                <rect x="750" y={y} width="270" height="48" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.5" />
                <text x="768" y={y + 29} fill="#082B55" fontSize="13" fontWeight="700">
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

export function ProjectDevelopmentDiagram() {
  const stages = [
    { num: "01", title: "Discovery", sub: "Requirement & stakeholder alignment" },
    { num: "02", title: "Site Assessment", sub: "Corridor, grade & utility survey" },
    { num: "03", title: "Solution Feasibility", sub: "Technical & commercial options" },
    { num: "04", title: "Engineering Coordination", sub: "Structural, M&E & systems design" },
    { num: "05", title: "Approvals & Partnerships", sub: "Authorities, consultants & EPC" },
    { num: "06", title: "Project Implementation", sub: "Execution, integration & handover" },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Delivery Lifecycle
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Six-Stage Project Development Framework
          </h3>
        </div>
        <span className="text-[12px] text-graphite">
          Structured progression from concept to commissioning
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1140 220"
          role="img"
          aria-labelledby="lifecycle-title lifecycle-desc"
          className="w-full min-w-[780px] h-auto"
        >
          <title id="lifecycle-title">Six-Stage Project Development Diagram</title>
          <desc id="lifecycle-desc">
            Six sequential stages of infrastructure project development: Discovery, Site Assessment, Solution Feasibility, Engineering Coordination, Approvals and Partnerships, and Project Implementation.
          </desc>

          {/* Horizontal Spine */}
          <line x1="80" y1="64" x2="1060" y2="64" stroke="#E3E8ED" strokeWidth="4" />
          <line x1="80" y1="64" x2="1060" y2="64" stroke="#0879B9" strokeWidth="2" strokeDasharray="8 6" />

          {stages.map((stage, i) => {
            const cx = 95 + i * 190;
            const isHighlight = i === 2 || i === 5;
            return (
              <g key={stage.num}>
                {/* Vertical Drop */}
                <line x1={cx} y1="64" x2={cx} y2="102" stroke="#082B55" strokeWidth="1.5" />
                {/* Milestone Node */}
                <rect
                  x={cx - 22}
                  y="42"
                  width="44"
                  height="44"
                  fill={isHighlight ? "#082B55" : "#FFFFFF"}
                  stroke={isHighlight ? "#082B55" : "#0879B9"}
                  strokeWidth="2"
                />
                {i === 5 && <rect x={cx - 22} y="42" width="44" height="5" fill="#F58220" />}
                <text
                  x={cx}
                  y="69"
                  textAnchor="middle"
                  fill={isHighlight ? "#FFFFFF" : "#082B55"}
                  fontSize="14"
                  fontWeight="800"
                >
                  {stage.num}
                </text>

                {/* Stage Box */}
                <rect
                  x={cx - 84}
                  y="102"
                  width="168"
                  height="96"
                  fill="#F4F6F8"
                  stroke="#E3E8ED"
                  strokeWidth="1.2"
                />
                <text
                  x={cx}
                  y="132"
                  textAnchor="middle"
                  fill="#082B55"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {stage.title}
                </text>
                <foreignObject x={cx - 74} y="142" width="148" height="48">
                  <div
                    style={{
                      fontSize: "11px",
                      lineHeight: "1.4",
                      color: "#454B54",
                      textAlign: "center",
                    }}
                  >
                    {stage.sub}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

export function SolutionComparisonDiagram() {
  const rows = [
    {
      criterion: "Primary Corridor Role",
      pedestrian: "Direct covered walking & assisted vertical/horizontal access",
      automated: "Guided elevated cabin transfer across longer or grade-constrained links",
    },
    {
      criterion: "Key Infrastructure Elements",
      pedestrian: "Steel/concrete bridges, glazing, lifts, escalators, moving walkways",
      automated: "Dedicated elevated guideway, stations, controlled boarding & routing",
    },
    {
      criterion: "Passenger Experience",
      pedestrian: "Continuous self-paced movement with zero waiting intervals",
      automated: "Seated or standing cabin transfer reducing walking effort",
    },
    {
      criterion: "Engineering & Approvals",
      pedestrian: "Established urban structural, civic & accessibility standards",
      automated: "Specialised electromechanical systems & regulatory feasibility review",
    },
    {
      criterion: "VYOMWAY Development Status",
      pedestrian: "Evaluated for site-specific design and EPC partner delivery",
      automated: "Conceptual pathway — strictly subject to feasibility & regulatory assessment",
    },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
          Technology-Neutral Evaluation
        </p>
        <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
          Pedestrian Connectivity vs. Automated Passenger Systems
        </h3>
        <p className="mt-1.5 text-[13.5px] text-graphite">
          Qualitative engineering comparison used during early feasibility to match infrastructure type to corridor requirements.
        </p>
      </div>

      {/* Visual SVG Summary Header */}
      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 960 120"
          role="img"
          aria-labelledby="comparison-title comparison-desc"
          className="w-full min-w-[640px] h-auto"
        >
          <title id="comparison-title">
            Comparison of Pedestrian and Automated Passenger Connectivity Solutions
          </title>
          <desc id="comparison-desc">
            Side-by-side schematic differentiating covered elevated pedestrian walkways from conceptual elevated automated passenger cabin systems.
          </desc>

          {/* Left: Pedestrian */}
          <rect x="0" y="8" width="465" height="104" fill="#F4F6F8" stroke="#082B55" strokeWidth="1.5" />
          <rect x="0" y="8" width="465" height="5" fill="#082B55" />
          {/* Bridge icon schematic */}
          <line x1="28" y1="74" x2="148" y2="74" stroke="#082B55" strokeWidth="4" />
          <rect x="34" y="46" width="108" height="26" fill="#FFFFFF" stroke="#0879B9" strokeWidth="1.5" />
          <line x1="56" y1="76" x2="56" y2="96" stroke="#082B55" strokeWidth="4" />
          <line x1="120" y1="76" x2="120" y2="96" stroke="#082B55" strokeWidth="4" />
          <text x="172" y="48" fill="#082B55" fontSize="14" fontWeight="800">
            PEDESTRIAN INFRASTRUCTURE
          </text>
          <text x="172" y="68" fill="#454B54" fontSize="11.5">
            Walkways, skywalks, lifts, escalators &amp; moving walkways
          </text>
          <text x="172" y="88" fill="#0879B9" fontSize="11" fontWeight="600">
            Immediate civic &amp; developer application
          </text>

          {/* Right: Automated */}
          <rect x="495" y="8" width="465" height="104" fill="#F4F6F8" stroke="#0879B9" strokeWidth="1.5" />
          <rect x="495" y="8" width="465" height="5" fill="#F58220" />
          {/* Guideway & Cabin icon schematic */}
          <line x1="522" y1="76" x2="644" y2="76" stroke="#082B55" strokeWidth="4" />
          <rect x="552" y="44" width="60" height="28" rx="3" fill="#082B55" />
          <rect x="560" y="50" width="44" height="12" fill="#79C4EC" />
          <line x1="552" y1="67" x2="612" y2="67" stroke="#F58220" strokeWidth="2" />
          <line x1="546" y1="78" x2="546" y2="96" stroke="#082B55" strokeWidth="4" />
          <line x1="620" y1="78" x2="620" y2="96" stroke="#082B55" strokeWidth="4" />
          <text x="668" y="48" fill="#082B55" fontSize="14" fontWeight="800">
            AUTOMATED PASSENGER SYSTEMS
          </text>
          <text x="668" y="68" fill="#454B54" fontSize="11.5">
            Guided passenger cabins &amp; elevated mobility guideways
          </text>
          <text x="668" y="88" fill="#F58220" fontSize="11" fontWeight="700">
            Conceptual — Subject to Feasibility &amp; Approvals
          </text>
        </svg>
      </div>

      {/* Structured Comparison Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b-2 border-navy bg-light-grey">
              <th className="py-3.5 px-4 font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-navy w-1/4">
                Assessment Dimension
              </th>
              <th className="py-3.5 px-4 font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-navy w-[37.5%]">
                Pedestrian &amp; Access Systems
              </th>
              <th className="py-3.5 px-4 font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-infra-blue w-[37.5%]">
                Automated Passenger Concepts
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-grey">
            {rows.map((row) => (
              <tr key={row.criterion} className="align-top">
                <td className="py-4 px-4 font-semibold text-navy">{row.criterion}</td>
                <td className="py-4 px-4 text-graphite leading-relaxed">{row.pedestrian}</td>
                <td className="py-4 px-4 text-graphite leading-relaxed">{row.automated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function EngineeringDisciplinesDiagram() {
  const disciplines = [
    { x: 40, y: 40, code: "01", title: "Structural & Civil Engineering", sub: "Foundations, piers, spans & seismic loads" },
    { x: 740, y: 40, code: "02", title: "Architecture & Urban Planning", sub: "Context integration, daylight & wayfinding" },
    { x: 40, y: 158, code: "03", title: "EPC & Bridge Contractors", sub: "Fabrication, erection & civil execution" },
    { x: 740, y: 158, code: "04", title: "M&E & Vertical Access", sub: "Lifts, escalators, moving walkways & power" },
    { x: 40, y: 276, code: "05", title: "Mobility & Automation", sub: "Guided transit, ropeways & control systems" },
    { x: 740, y: 276, code: "06", title: "Safety & Regulatory Advisory", sub: "Codes, fire life-safety & authority review" },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
          Integrated Project Coordination
        </p>
        <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
          Multidisciplinary Engineering &amp; Delivery Architecture
        </h3>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1040 374"
          role="img"
          aria-labelledby="disciplines-title disciplines-desc"
          className="w-full min-w-[720px] h-auto"
        >
          <title id="disciplines-title">Engineering Disciplines Coordination Diagram</title>
          <desc id="disciplines-desc">
            Hub-and-spoke diagram showing VYOMWAY coordinating six specialist engineering and delivery disciplines: Structural Engineering, Architecture and Urban Planning, EPC and Bridge Contractors, Mechanical and Electrical Systems, Mobility and Automation Specialists, and Safety and Regulatory Advisory.
          </desc>

          {/* Connecting lines to center */}
          {[80, 198, 316].map((y) => (
            <g key={y}>
              <line x1="300" y1={y} x2="390" y2="198" stroke="#0879B9" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="740" y1={y} x2="650" y2="198" stroke="#0879B9" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>
          ))}

          {/* Center Integration Core */}
          <rect x="390" y="96" width="260" height="204" fill="#082B55" />
          <rect x="390" y="96" width="260" height="5" fill="#F58220" />
          <text x="520" y="136" textAnchor="middle" fill="#79C4EC" fontSize="11" fontWeight="700" letterSpacing="0.16em">
            INTEGRATION HUB
          </text>
          <text x="520" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" letterSpacing="0.14em">
            VYOMWAY
          </text>
          <line x1="440" y1="184" x2="600" y2="184" stroke="#0879B9" strokeWidth="1.2" />
          <text x="520" y="210" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Solution Development
          </text>
          <text x="520" y="234" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Project Coordination
          </text>
          <text x="520" y="258" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Systems Integration
          </text>
          <text x="520" y="282" textAnchor="middle" fill="#A7CBE4" fontSize="11">
            Developer &amp; Authority Alignment
          </text>

          {/* 6 Discipline Nodes */}
          {disciplines.map((item) => (
            <g key={item.code}>
              <rect
                x={item.x}
                y={item.y}
                width="260"
                height="80"
                fill="#F4F6F8"
                stroke="#E3E8ED"
                strokeWidth="1.4"
              />
              <rect x={item.x} y={item.y} width="4" height="80" fill="#082B55" />
              <text x={item.x + 18} y={item.y + 24} fill="#0879B9" fontSize="11" fontWeight="700" letterSpacing="0.12em">
                DISCIPLINE {item.code}
              </text>
              <text x={item.x + 18} y={item.y + 45} fill="#082B55" fontSize="13.5" fontWeight="700">
                {item.title}
              </text>
              <text x={item.x + 18} y={item.y + 64} fill="#454B54" fontSize="11">
                {item.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}

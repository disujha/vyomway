/**
 * Five original architectural & engineering SVG diagrams built specifically
 * for VYOMWAY using exact brand colours (#082B55, #0879B9, #F58220, #454B54).
 *
 * Diagram 1: MetroToTownshipDiagram
 *   Metro Station -> Elevated Walkway -> Township / Commercial Development
 * Diagram 2: ConnectivityAssessmentFlowDiagram
 *   Site -> Connectivity Gap -> Route Assessment -> Solution Feasibility -> Engineering -> Implementation
 * Diagram 3: StakeholderEcosystemDiagram
 *   Developer / Authority / Landowner / VYOMWAY / Engineering Consultants / Specialist Contractors / EPC
 * Diagram 4: SolutionSelectionDiagram
 *   Site Conditions -> Passenger Requirements -> Technical Feasibility -> Infrastructure Option
 * Diagram 5: EngineeringDisciplinesDiagram
 *   Structural / Civil / Architecture / Transport / Mechanical / Electrical / Automation / Safety
 */

export function MetroToTownshipDiagram() {
  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-border-grey">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Diagram 01
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[21px] font-bold text-navy">
            Metro Station &rarr; Elevated Walkway &rarr; Township / Commercial Development
          </h3>
        </div>
        <span className="text-[12px] text-graphite font-medium">
          Illustrative Elevation Profile
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1120 384"
          role="img"
          aria-labelledby="metro-township-title metro-township-desc"
          className="w-full min-w-[760px] h-auto"
        >
          <title id="metro-township-title">
            Metro Station to Township and Commercial Development Elevated Connection Diagram
          </title>
          <desc id="metro-township-desc">
            Four-part architectural schematic showing a metro station concourse connecting across an urban arterial road via an elevated covered pedestrian walkway to a development access terminal with lifts and escalators leading into a residential township or commercial development.
          </desc>

          <defs>
            <pattern id="archGrid01" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E3E8ED" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="1120" height="324" fill="#F4F6F8" />
          <rect x="0" y="0" width="1120" height="324" fill="url(#archGrid01)" />

          {/* Ground datum */}
          <line x1="20" y1="294" x2="1100" y2="294" stroke="#082B55" strokeWidth="2" />

          {/* Arterial Road Zone */}
          <rect x="285" y="276" width="330" height="18" fill="#454B54" />
          <line
            x1="295"
            y1="285"
            x2="605"
            y2="285"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="12 10"
          />
          <text
            x="450"
            y="314"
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
            <rect x="78" y="198" width="22" height="96" fill="#082B55" />
            <rect x="196" y="198" width="22" height="96" fill="#082B55" />
            <rect x="44" y="178" width="212" height="22" fill="#082B55" />
            <rect x="52" y="104" width="196" height="74" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            <polygon points="40,104 260,104 246,86 54,86" fill="#082B55" />
            <rect x="70" y="122" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="116" y="122" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="162" y="122" width="36" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="208" y="122" width="26" height="40" fill="#0879B9" fillOpacity="0.18" stroke="#0879B9" strokeWidth="1.2" />
            <rect x="52" y="40" width="24" height="20" fill="#082B55" />
            <text x="64" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              01
            </text>
            <text x="86" y="54" fill="#082B55" fontSize="13" fontWeight="700">
              METRO STATION
            </text>
            <text x="52" y="72" fill="#454B54" fontSize="11">
              Concourse level interface
            </text>
          </g>

          {/* 02: Elevated Walkway */}
          <g>
            <path d="M 314 200 L 302 294 L 320 294 L 328 200 Z" fill="#082B55" />
            <path d="M 578 200 L 570 294 L 588 294 L 594 200 Z" fill="#082B55" />
            <rect x="248" y="184" width="388" height="16" fill="#082B55" />
            <rect x="248" y="134" width="388" height="50" fill="#FFFFFF" stroke="#0879B9" strokeWidth="2" />
            <rect x="248" y="128" width="388" height="7" fill="#0879B9" />
            {[288, 328, 368, 408, 448, 488, 528, 568, 608].map((x) => (
              <line key={x} x1={x} y1="135" x2={x} y2="184" stroke="#0879B9" strokeWidth="1.2" strokeOpacity="0.55" />
            ))}
            <line x1="292" y1="159" x2="584" y2="159" stroke="#F58220" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="584,153 598,159 584,165" fill="#F58220" />

            {/* Clearance indicator centered cleanly between piers */}
            <line x1="450" y1="204" x2="450" y2="272" stroke="#0879B9" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="372" y="229" width="156" height="20" fill="#FFFFFF" stroke="#E3E8ED" strokeWidth="1" />
            <text x="450" y="243" textAnchor="middle" fill="#0879B9" fontSize="10.5" fontWeight="600">
              Grade-separated clearance
            </text>

            <rect x="330" y="40" width="24" height="20" fill="#0879B9" />
            <text x="342" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              02
            </text>
            <text x="364" y="54" fill="#082B55" fontSize="13" fontWeight="700">
              ELEVATED WALKWAY
            </text>
            <text x="330" y="72" fill="#454B54" fontSize="11">
              Weather-protected corridor over arterial road
            </text>
          </g>

          {/* 03: Integrated Access Terminal */}
          <g>
            <rect x="636" y="116" width="160" height="178" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            <rect x="630" y="108" width="172" height="10" fill="#082B55" />
            <rect x="652" y="134" width="44" height="148" fill="#0879B9" fillOpacity="0.14" stroke="#0879B9" strokeWidth="1.5" />
            <line x1="674" y1="134" x2="674" y2="282" stroke="#0879B9" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="662" y="170" width="24" height="30" fill="#082B55" />
            <line x1="712" y1="178" x2="780" y2="270" stroke="#082B55" strokeWidth="6" />
            <line x1="712" y1="178" x2="780" y2="270" stroke="#F58220" strokeWidth="1.8" />
            <text x="674" y="291" textAnchor="middle" fill="#454B54" fontSize="9.5" fontWeight="600">
              LIFT
            </text>
            <text x="748" y="291" textAnchor="middle" fill="#454B54" fontSize="9.5" fontWeight="600">
              ESCALATOR
            </text>

            <rect x="636" y="40" width="24" height="20" fill="#F58220" />
            <text x="648" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              03
            </text>
            <text x="670" y="54" fill="#082B55" fontSize="13" fontWeight="700">
              ACCESS TERMINAL
            </text>
            <text x="636" y="72" fill="#454B54" fontSize="11">
              Lifts, escalators &amp; sheltered plaza
            </text>
          </g>

          {/* 04: Township / Commercial Development */}
          <g>
            <line x1="796" y1="254" x2="862" y2="254" stroke="#0879B9" strokeWidth="3" />
            <line x1="829" y1="254" x2="829" y2="294" stroke="#0879B9" strokeWidth="2" />
            <rect x="862" y="112" width="84" height="182" fill="#082B55" />
            {[128, 148, 168, 188, 208, 228, 248].map((y) => (
              <g key={y}>
                <rect x="874" y={y} width="24" height="10" fill="#FFFFFF" fillOpacity="0.22" />
                <rect x="910" y={y} width="24" height="10" fill="#FFFFFF" fillOpacity="0.22" />
              </g>
            ))}
            <rect x="962" y="144" width="96" height="150" fill="#FFFFFF" stroke="#082B55" strokeWidth="2" />
            {[160, 180, 200, 220, 240, 260].map((y) => (
              <g key={y}>
                <rect x="976" y={y} width="28" height="10" fill="#0879B9" fillOpacity="0.22" />
                <rect x="1016" y={y} width="28" height="10" fill="#0879B9" fillOpacity="0.22" />
              </g>
            ))}

            <rect x="844" y="40" width="24" height="20" fill="#082B55" />
            <text x="856" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              04
            </text>
            <text x="878" y="54" fill="#082B55" fontSize="12.5" fontWeight="700">
              TOWNSHIP / COMMERCIAL
            </text>
            <text x="844" y="72" fill="#454B54" fontSize="11">
              Direct barrier-free development entry
            </text>
          </g>

          {/* Bottom Step Bar */}
          <g transform="translate(0, 340)">
            <rect x="20" y="0" width="1080" height="36" fill="#082B55" />
            <text x="150" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Metro Concourse
            </text>
            <text x="290" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="450" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Grade-Separated Span
            </text>
            <text x="610" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="720" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Vertical Access Core
            </text>
            <text x="835" y="22" textAnchor="middle" fill="#F58220" fontSize="13" fontWeight="700">
              &rarr;
            </text>
            <text x="965" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Development Destination
            </text>
          </g>
        </svg>
      </div>
    </figure>
  );
}

export function ConnectivityAssessmentFlowDiagram() {
  const steps = [
    { num: "01", title: "Site", sub: "Development boundaries & transit context" },
    { num: "02", title: "Connectivity Gap", sub: "Barriers, crossings & access friction" },
    { num: "03", title: "Route Assessment", sub: "Alignment, grade & land constraints" },
    { num: "04", title: "Solution Feasibility", sub: "Options, cost & operational fit" },
    { num: "05", title: "Engineering", sub: "Multidisciplinary design & approvals" },
    { num: "06", title: "Implementation", sub: "Qualified EPC & partner delivery" },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Diagram 02
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Connectivity Assessment Pathway
          </h3>
        </div>
        <span className="text-[12px] text-graphite">
          Site &rarr; Connectivity Gap &rarr; Route Assessment &rarr; Solution Feasibility &rarr; Engineering &rarr; Implementation
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1140 220"
          role="img"
          aria-labelledby="flow-title flow-desc"
          className="w-full min-w-[780px] h-auto"
        >
          <title id="flow-title">Connectivity Assessment Pathway Diagram</title>
          <desc id="flow-desc">
            Six-step sequential engineering flow from Site to Connectivity Gap, Route Assessment, Solution Feasibility, Engineering, and Implementation.
          </desc>

          <line x1="90" y1="62" x2="1050" y2="62" stroke="#E3E8ED" strokeWidth="4" />
          <line x1="90" y1="62" x2="1050" y2="62" stroke="#0879B9" strokeWidth="2" strokeDasharray="8 6" />

          {steps.map((step, i) => {
            const cx = 95 + i * 190;
            const isNavy = i === 0 || i === 3 || i === 5;
            return (
              <g key={step.num}>
                <line x1={cx} y1="62" x2={cx} y2="102" stroke="#082B55" strokeWidth="1.5" />
                <rect
                  x={cx - 22}
                  y="40"
                  width="44"
                  height="44"
                  fill={isNavy ? "#082B55" : "#FFFFFF"}
                  stroke={isNavy ? "#082B55" : "#0879B9"}
                  strokeWidth="2"
                />
                {i === 5 && <rect x={cx - 22} y="40" width="44" height="5" fill="#F58220" />}
                <text
                  x={cx}
                  y="67"
                  textAnchor="middle"
                  fill={isNavy ? "#FFFFFF" : "#082B55"}
                  fontSize="14"
                  fontWeight="800"
                >
                  {step.num}
                </text>

                {i < steps.length - 1 && (
                  <polygon
                    points={`${cx + 88},57 ${cx + 98},62 ${cx + 88},67`}
                    fill="#F58220"
                  />
                )}

                <rect
                  x={cx - 84}
                  y="102"
                  width="168"
                  height="98"
                  fill="#F4F6F8"
                  stroke="#E3E8ED"
                  strokeWidth="1.2"
                />
                <text
                  x={cx}
                  y="132"
                  textAnchor="middle"
                  fill="#082B55"
                  fontSize="13"
                  fontWeight="700"
                >
                  {step.title}
                </text>
                <foreignObject x={cx - 74} y="142" width="148" height="48">
                  <div
                    style={{
                      fontSize: "11px",
                      lineHeight: "1.42",
                      color: "#454B54",
                      textAlign: "center",
                    }}
                  >
                    {step.sub}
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

export function StakeholderEcosystemDiagram() {
  const leftNodes = [
    { y: 40, tag: "PROJECT SPONSOR", title: "Real Estate Developer", sub: "Townships, commercial & mixed-use sites" },
    { y: 158, tag: "PUBLIC INTERFACE", title: "Government / Transit Authority", sub: "Metro agencies, municipalities & planners" },
    { y: 276, tag: "RIGHT-OF-WAY", title: "Landowners & Corridor Interfaces", sub: "Site boundaries, utilities & easements" },
  ];

  const rightNodes = [
    { y: 40, tag: "DESIGN & PROOF", title: "Engineering Consultants", sub: "Structural, civil, traffic & safety review" },
    { y: 158, tag: "SPECIALIST SYSTEMS", title: "Specialist Contractors & OEMs", sub: "Lifts, escalators, glazing & mobility systems" },
    { y: 276, tag: "EXECUTION", title: "EPC & Bridge Contractors", sub: "Fabrication, civil erection & commissioning" },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Diagram 03
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Project Stakeholder &amp; Delivery Ecosystem
          </h3>
        </div>
        <span className="text-[12px] text-graphite">
          Coordinating sponsors, authorities, and specialist delivery partners
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1060 374"
          role="img"
          aria-labelledby="ecosystem-title ecosystem-desc"
          className="w-full min-w-[740px] h-auto"
        >
          <title id="ecosystem-title">Project Stakeholder Ecosystem Diagram</title>
          <desc id="ecosystem-desc">
            Shows VYOMWAY coordinating between project sponsors, public authorities, and landowners on one side and engineering consultants, specialist contractors, and EPC contractors on the other.
          </desc>

          {/* Left connectors */}
          {[80, 198, 316].map((y) => (
            <g key={`l-${y}`}>
              <path
                d={`M 304 ${y} C 352 ${y}, 352 198, 400 198`}
                fill="none"
                stroke="#0879B9"
                strokeWidth="1.6"
              />
              <circle cx="304" cy={y} r="3.5" fill="#0879B9" />
            </g>
          ))}

          {/* Right connectors */}
          {[80, 198, 316].map((y) => (
            <g key={`r-${y}`}>
              <path
                d={`M 660 198 C 708 198, 708 ${y}, 756 ${y}`}
                fill="none"
                stroke="#082B55"
                strokeWidth="1.6"
              />
              <polygon
                points={`750,${y - 4.5} 758,${y} 750,${y + 4.5}`}
                fill="#F58220"
              />
            </g>
          ))}

          {/* Left Column */}
          {leftNodes.map((node) => (
            <g key={node.title}>
              <rect
                x="24"
                y={node.y}
                width="280"
                height="80"
                fill="#F4F6F8"
                stroke="#E3E8ED"
                strokeWidth="1.3"
              />
              <rect x="24" y={node.y} width="4" height="80" fill="#0879B9" />
              <text x="42" y={node.y + 23} fill="#0879B9" fontSize="10.5" fontWeight="700" letterSpacing="0.12em">
                {node.tag}
              </text>
              <text x="42" y={node.y + 45} fill="#082B55" fontSize="13.5" fontWeight="700">
                {node.title}
              </text>
              <text x="42" y={node.y + 64} fill="#454B54" fontSize="11">
                {node.sub}
              </text>
            </g>
          ))}

          {/* Center VYOMWAY Integration Core */}
          <rect x="400" y="90" width="260" height="216" fill="#082B55" />
          <rect x="400" y="90" width="260" height="5" fill="#F58220" />
          <text x="530" y="128" textAnchor="middle" fill="#79C4EC" fontSize="10.5" fontWeight="700" letterSpacing="0.16em">
            PROJECT INTEGRATOR
          </text>
          <text x="530" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" letterSpacing="0.14em">
            VYOMWAY
          </text>
          <line x1="448" y1="176" x2="612" y2="176" stroke="#0879B9" strokeWidth="1.2" />
          <text x="530" y="203" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Connectivity Scoping &amp; Feasibility
          </text>
          <text x="530" y="227" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Stakeholder Interface Alignment
          </text>
          <text x="530" y="251" textAnchor="middle" fill="#E6F1FA" fontSize="12" fontWeight="500">
            Multidisciplinary Coordination
          </text>
          <text x="530" y="275" textAnchor="middle" fill="#A7CBE4" fontSize="11">
            Structured Implementation Planning
          </text>

          {/* Right Column */}
          {rightNodes.map((node) => (
            <g key={node.title}>
              <rect
                x="756"
                y={node.y}
                width="280"
                height="80"
                fill="#FFFFFF"
                stroke="#082B55"
                strokeWidth="1.3"
              />
              <rect x="756" y={node.y} width="4" height="80" fill="#082B55" />
              <text x="774" y={node.y + 23} fill="#0879B9" fontSize="10.5" fontWeight="700" letterSpacing="0.12em">
                {node.tag}
              </text>
              <text x="774" y={node.y + 45} fill="#082B55" fontSize="13.5" fontWeight="700">
                {node.title}
              </text>
              <text x="774" y={node.y + 64} fill="#454B54" fontSize="11">
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}

export function SolutionSelectionDiagram() {
  const columns = [
    {
      num: "01",
      title: "Site Conditions",
      accent: "#082B55",
      items: [
        "Corridor distance & alignment",
        "Road, rail or drain barriers",
        "Land & right-of-way space",
        "Existing station geometry",
      ],
    },
    {
      num: "02",
      title: "Passenger Requirements",
      accent: "#0879B9",
      items: [
        "Daily movement patterns",
        "Universal accessibility needs",
        "Weather & shade protection",
        "Level changes & transfer comfort",
      ],
    },
    {
      num: "03",
      title: "Technical Feasibility",
      accent: "#082B55",
      items: [
        "Structural & utility constraints",
        "Statutory & safety framework",
        "Capital & operating cost profile",
        "Long-term maintainability",
      ],
    },
    {
      num: "04",
      title: "Infrastructure Option",
      accent: "#F58220",
      items: [
        "Elevated Pedestrian Walkway",
        "Integrated Access Infrastructure",
        "Automated Passenger Concept*",
        "Custom / Hybrid Infrastructure",
      ],
    },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Diagram 04
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Technology-Neutral Solution Selection Logic
          </h3>
        </div>
        <span className="text-[12px] text-graphite">
          Site Conditions &rarr; Passenger Requirements &rarr; Technical Feasibility &rarr; Infrastructure Option
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1120 270"
          role="img"
          aria-labelledby="selection-title selection-desc"
          className="w-full min-w-[760px] h-auto"
        >
          <title id="selection-title">Solution Selection Logic Diagram</title>
          <desc id="selection-desc">
            Four-stage decision architecture moving from Site Conditions to Passenger Requirements to Technical Feasibility and finally to the appropriate Infrastructure Option.
          </desc>

          {columns.map((col, idx) => {
            const x = 16 + idx * 276;
            const isOutput = idx === 3;
            return (
              <g key={col.num}>
                <rect
                  x={x}
                  y="14"
                  width="244"
                  height="226"
                  fill={isOutput ? "#082B55" : "#F4F6F8"}
                  stroke={isOutput ? "#082B55" : "#E3E8ED"}
                  strokeWidth="1.5"
                />
                <rect x={x} y="14" width="244" height="5" fill={col.accent} />

                <text
                  x={x + 18}
                  y="44"
                  fill={isOutput ? "#79C4EC" : "#0879B9"}
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="0.14em"
                >
                  STEP {col.num}
                </text>
                <text
                  x={x + 18}
                  y="68"
                  fill={isOutput ? "#FFFFFF" : "#082B55"}
                  fontSize="15"
                  fontWeight="800"
                >
                  {col.title}
                </text>
                <line
                  x1={x + 18}
                  y1="82"
                  x2={x + 226}
                  y2="82"
                  stroke={isOutput ? "#1E4B80" : "#D6DFE8"}
                  strokeWidth="1"
                />

                {col.items.map((item, i) => (
                  <g key={item} transform={`translate(${x + 18}, ${98 + i * 33})`}>
                    <rect
                      width="208"
                      height="25"
                      fill={isOutput ? "#0D3A70" : "#FFFFFF"}
                      stroke={isOutput ? "#0879B9" : "#E3E8ED"}
                      strokeWidth="1"
                    />
                    <text
                      x="10"
                      y="16.5"
                      fill={isOutput ? "#FFFFFF" : "#454B54"}
                      fontSize="11.2"
                      fontWeight={isOutput ? "600" : "500"}
                    >
                      {item}
                    </text>
                  </g>
                ))}

                {idx < 3 && (
                  <g>
                    <line
                      x1={x + 244}
                      y1="126"
                      x2={x + 266}
                      y2="126"
                      stroke="#0879B9"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${x + 266},120 ${x + 275},126 ${x + 266},132`}
                      fill="#F58220"
                    />
                  </g>
                )}
              </g>
            );
          })}

          <text x="16" y="260" fill="#454B54" fontSize="11">
            *Automated passenger systems are evaluated strictly as conceptual solutions subject to site feasibility, engineering verification, and regulatory approvals.
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function EngineeringDisciplinesDiagram() {
  const leftDisciplines = [
    { code: "01", title: "Structural Engineering", sub: "Long spans, trusses, seismic & wind loads" },
    { code: "02", title: "Civil Engineering", sub: "Foundations, piers, utilities & drainage" },
    { code: "03", title: "Architecture & Urban Design", sub: "Context, daylighting, shade & wayfinding" },
    { code: "04", title: "Transport Planning", sub: "Pedestrian flow, station interface & demand" },
  ];

  const rightDisciplines = [
    { code: "05", title: "Mechanical Systems", sub: "Lifts, escalators, travellators & ventilation" },
    { code: "06", title: "Electrical & Lighting", sub: "Power distribution, backup & corridor lighting" },
    { code: "07", title: "Automation & Controls", sub: "Access control, BMS & mobility systems" },
    { code: "08", title: "Safety & Compliance", sub: "Fire life-safety, codes & statutory review" },
  ];

  return (
    <figure className="w-full bg-white border border-border-grey p-5 sm:p-8">
      <div className="pb-5 border-b border-border-grey flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            Architectural Diagram 05
          </p>
          <h3 className="mt-1 font-heading text-[18px] sm:text-[20px] font-bold text-navy">
            Eight Integrated Engineering Disciplines
          </h3>
        </div>
        <span className="text-[12px] text-graphite">
          Coordinated through qualified consultants &amp; specialist partners
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 1080 420"
          role="img"
          aria-labelledby="disciplines-title disciplines-desc"
          className="w-full min-w-[740px] h-auto"
        >
          <title id="disciplines-title">Integrated Engineering Disciplines Diagram</title>
          <desc id="disciplines-desc">
            Shows VYOMWAY integrating eight core engineering disciplines: Structural, Civil, Architecture, Transport, Mechanical, Electrical, Automation, and Safety.
          </desc>

          {/* Connecting lines */}
          {[56, 152, 248, 344].map((y) => (
            <g key={y}>
              <line x1="308" y1={y} x2="404" y2="200" stroke="#0879B9" strokeWidth="1.4" strokeDasharray="5 4" />
              <line x1="772" y1={y} x2="676" y2="200" stroke="#0879B9" strokeWidth="1.4" strokeDasharray="5 4" />
            </g>
          ))}

          {/* Left 4 Disciplines */}
          {leftDisciplines.map((d, i) => {
            const y = 20 + i * 96;
            return (
              <g key={d.code}>
                <rect x="20" y={y} width="288" height="74" fill="#F4F6F8" stroke="#E3E8ED" strokeWidth="1.3" />
                <rect x="20" y={y} width="4" height="74" fill="#082B55" />
                <text x="38" y={y + 22} fill="#0879B9" fontSize="10.5" fontWeight="700" letterSpacing="0.12em">
                  DISCIPLINE {d.code}
                </text>
                <text x="38" y={y + 42} fill="#082B55" fontSize="13.5" fontWeight="700">
                  {d.title}
                </text>
                <text x="38" y={y + 60} fill="#454B54" fontSize="11">
                  {d.sub}
                </text>
              </g>
            );
          })}

          {/* Center Hub */}
          <rect x="404" y="102" width="272" height="196" fill="#082B55" />
          <rect x="404" y="102" width="272" height="5" fill="#F58220" />
          <text x="540" y="138" textAnchor="middle" fill="#79C4EC" fontSize="10.5" fontWeight="700" letterSpacing="0.16em">
            INTEGRATED PERSPECTIVE
          </text>
          <text x="540" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" letterSpacing="0.14em">
            VYOMWAY
          </text>
          <line x1="454" y1="186" x2="626" y2="186" stroke="#0879B9" strokeWidth="1.2" />
          <text x="540" y="212" textAnchor="middle" fill="#E6F1FA" fontSize="12">
            Solution Development
          </text>
          <text x="540" y="236" textAnchor="middle" fill="#E6F1FA" fontSize="12">
            Interface &amp; Systems Coordination
          </text>
          <text x="540" y="260" textAnchor="middle" fill="#A7CBE4" fontSize="11.5">
            Specialist Partner Alignment
          </text>

          {/* Right 4 Disciplines */}
          {rightDisciplines.map((d, i) => {
            const y = 20 + i * 96;
            return (
              <g key={d.code}>
                <rect x="772" y={y} width="288" height="74" fill="#F4F6F8" stroke="#E3E8ED" strokeWidth="1.3" />
                <rect x="772" y={y} width="4" height="74" fill="#0879B9" />
                <text x="790" y={y + 22} fill="#0879B9" fontSize="10.5" fontWeight="700" letterSpacing="0.12em">
                  DISCIPLINE {d.code}
                </text>
                <text x="790" y={y + 42} fill="#082B55" fontSize="13.5" fontWeight="700">
                  {d.title}
                </text>
                <text x="790" y={y + 60} fill="#454B54" fontSize="11">
                  {d.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

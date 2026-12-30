"use client";

import { useState, useRef, type PointerEvent } from "react";
import {
  Maximize2,
  Minimize2,
  Printer,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  TECHNICAL_DRAWINGS,
  type TechnicalDrawingSheet,
} from "@/lib/metrolink-v2-data";

function renderSheetSvg(sheetId: string) {
  switch (sheetId) {
    case "ga-plan":
      return (
        <g>
          {/* Reference Crossing Dimension (30 m) */}
          <g stroke="#082B55" strokeWidth="1.2">
            <line x1="120" y1="54" x2="660" y2="54" />
            <line x1="120" y1="44" x2="120" y2="115" strokeDasharray="3 3" stroke="#94A3B8" />
            <line x1="660" y1="44" x2="660" y2="115" strokeDasharray="3 3" stroke="#94A3B8" />
          </g>
          <rect x="290" y="42" width="200" height="22" fill="#F9FBFC" />
          <text x="390" y="57" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            30 m REF. CROSSING (INDICATIVE)
          </text>

          {/* Module Bay Targets (10-15 m) */}
          <line x1="120" y1="86" x2="390" y2="86" stroke="#0879B9" strokeWidth="1.1" />
          <line x1="390" y1="86" x2="660" y2="86" stroke="#0879B9" strokeWidth="1.1" />
          <line x1="390" y1="78" x2="390" y2="132" stroke="#0879B9" strokeDasharray="3 3" />
          <text x="255" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fill="#0879B9">
            10–15 m MODULE TARGET
          </text>
          <text x="525" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fill="#0879B9">
            10–15 m MODULE TARGET
          </text>

          {/* Arterial Road Corridor Vertical Bands */}
          <rect x="190" y="102" width="400" height="288" fill="#E8EEF4" fillOpacity="0.65" />
          <line x1="390" y1="102" x2="390" y2="390" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="8 6" />
          <text x="390" y="378" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fill="#5B6674">
            ARTERIAL CARRIAGEWAY BELOW (INDICATIVE)
          </text>

          {/* Left: Representative Metro Station Concourse Footprint */}
          <rect x="30" y="128" width="90" height="220" fill="#DCE6F2" stroke="#082B55" strokeWidth="1.8" />
          <text x="75" y="232" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            METRO
          </text>
          <text x="75" y="246" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="#454B54">
            CONCOURSE
          </text>

          {/* Main Elevated Corridor Plan */}
          <rect x="120" y="190" width="540" height="96" fill="#FFFFFF" stroke="#082B55" strokeWidth="2.2" />
          {/* Clear Pedestrian Path (3.5 m) */}
          <rect x="120" y="200" width="540" height="76" fill="#E8F3EF" stroke="#1E6B52" strokeWidth="1.2" strokeDasharray="5 3" />
          {/* Structural Bay Grid Lines */}
          {[174, 228, 282, 336, 390, 444, 498, 552, 606].map((x) => (
            <line key={x} x1={x} y1="190" x2={x} y2="286" stroke="#94A3B8" strokeWidth="0.9" />
          ))}

          {/* Width Callouts */}
          <text x="390" y="234" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#1E6B52">
            3.5 m TYPICAL CLEAR PEDESTRIAN WIDTH
          </text>
          <text x="390" y="250" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fill="#082B55">
            ~4.0 m PROPOSED INTERNAL WIDTH
          </text>

          {/* Movement Joint at Station Interface */}
          <rect x="116" y="190" width="8" height="96" fill="#1E6B52" />

          {/* Right: Destination Landing + Lift + Covered Staircase */}
          <rect x="660" y="182" width="74" height="112" fill="#DCE6F2" stroke="#082B55" strokeWidth="1.8" />
          <text x="697" y="242" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            LANDING
          </text>

          {/* Glazed Passenger Lift Box */}
          <rect x="664" y="114" width="66" height="62" fill="#E0F2FE" stroke="#0879B9" strokeWidth="1.6" />
          <line x1="664" y1="114" x2="730" y2="176" stroke="#0879B9" strokeWidth="0.9" />
          <line x1="730" y1="114" x2="664" y2="176" stroke="#0879B9" strokeWidth="0.9" />
          <text x="697" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#0879B9">
            LIFT CORE
          </text>

          {/* Covered Staircase Run */}
          <rect x="596" y="298" width="138" height="54" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.6" />
          {[612, 628, 644, 660, 676, 692, 708].map((x) => (
            <line key={x} x1={x} y1="298" x2={x} y2="352" stroke="#454B54" strokeWidth="0.9" />
          ))}
          <text x="665" y="368" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            COVERED STAIRCASE
          </text>
        </g>
      );

    case "longitudinal-elevation":
      return (
        <g>
          {/* Ground Datum */}
          <line x1="36" y1="352" x2="744" y2="352" stroke="#082B55" strokeWidth="2.2" />
          {/* Curved Canopy Roof Profile */}
          <path d="M 96,120 Q 390,104 684,120 L 684,132 Q 390,116 96,132 Z" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.8" />
          {/* Facade Bays (Perforated + Selective Glazing Rhythm) */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const x = 104 + i * 57;
            const isGlass = i % 2 === 1;
            return (
              <rect
                key={i}
                x={x}
                y="138"
                width="52"
                height="72"
                fill={isGlass ? "#E0F2FE" : "#E2E8F0"}
                stroke="#082B55"
                strokeWidth="1.2"
              />
            );
          })}
          {/* Primary Longitudinal Girder */}
          <rect x="96" y="210" width="588" height="24" fill="#082B55" />
          {/* Splice Joint Markers */}
          <rect x="288" y="210" width="12" height="24" fill="#F58220" />
          <rect x="480" y="210" width="12" height="24" fill="#F58220" />

          {/* Elastomeric Bearings & Piers */}
          {[126, 390, 654].map((px, idx) => (
            <g key={px}>
              <rect x={px - 14} y="234" width="28" height="8" fill="#1E6B52" />
              <rect x={px - 22} y="242" width="44" height="14" fill="#94A3B8" stroke="#082B55" strokeWidth="1.2" />
              <rect x={px - 14} y="256" width="28" height="96" fill="#CBD5E1" stroke="#082B55" strokeWidth="1.4" />
              <rect x={px - 28} y="352" width="56" height="18" fill="#94A3B8" stroke="#082B55" strokeWidth="1.4" />
              {idx === 1 && (
                <text x={px} y="388" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="#1E6B52" fontWeight="600">
                  INTERMEDIATE PIER (OPTION A) / OMITTED IN CLEAR SPAN (OPTION B)
                </text>
              )}
            </g>
          ))}

          {/* Clear Span & Headroom Callouts */}
          <line x1="96" y1="74" x2="684" y2="74" stroke="#082B55" strokeWidth="1.2" />
          <rect x="292" y="62" width="196" height="22" fill="#F9FBFC" />
          <text x="390" y="77" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            30 m REFERENCE CROSSING
          </text>

          {/* Vertical Road Clearance Annotation */}
          <line x1="255" y1="234" x2="255" y2="352" stroke="#0879B9" strokeWidth="1.2" strokeDasharray="4 3" />
          <rect x="172" y="280" width="166" height="32" fill="#FFFFFF" stroke="#0879B9" strokeWidth="0.9" />
          <text x="255" y="294" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#0879B9">
            ROAD CLEARANCE ENVELOPE
          </text>
          <text x="255" y="306" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono), monospace" fill="#454B54">
            PER ROAD AUTHORITY NORMS
          </text>

          <text x="530" y="292" fontSize="9.5" fontFamily="var(--font-mono), monospace" fill="#082B55" fontWeight="600">
            2.75 m MIN. CLEAR HEADROOM TARGET
          </text>
        </g>
      );

    case "transverse-section":
      return (
        <g>
          <line x1="390" y1="26" x2="390" y2="392" stroke="#94A3B8" strokeWidth="1" strokeDasharray="8 4 2 4" />
          {/* Curved Roof Canopy */}
          <path d="M 164,116 Q 390,46 616,116 L 610,128 Q 390,62 170,128 Z" fill="#FFFFFF" stroke="#082B55" strokeWidth="2.2" />
          <path d="M 184,126 Q 390,68 596,126" fill="none" stroke="#082B55" strokeWidth="5.5" />
          {/* Gutters */}
          <rect x="164" y="116" width="14" height="12" fill="#0879B9" stroke="#082B55" />
          <rect x="602" y="116" width="14" height="12" fill="#0879B9" stroke="#082B55" />
          {/* Vertical Posts & Facades */}
          <rect x="190" y="126" width="14" height="146" fill="#082B55" />
          <rect x="576" y="126" width="14" height="146" fill="#082B55" />
          <rect x="180" y="150" width="10" height="114" fill="#CBD5E1" stroke="#082B55" />
          <rect x="590" y="150" width="10" height="114" fill="#BAE6FD" stroke="#0879B9" />
          {/* Deck & Girders */}
          <rect x="184" y="272" width="412" height="18" fill="#DCE4EC" stroke="#082B55" strokeWidth="1.8" />
          <rect x="190" y="290" width="36" height="34" fill="#082B55" />
          <rect x="554" y="290" width="36" height="34" fill="#082B55" />
          <rect x="226" y="294" width="328" height="20" fill="#334E6F" />
          {/* Bearings & Column */}
          <rect x="322" y="314" width="32" height="12" fill="#1E6B52" />
          <rect x="426" y="314" width="32" height="12" fill="#1E6B52" />
          <polygon points="306,326 474,326 452,350 328,350" fill="#94A3B8" stroke="#082B55" strokeWidth="1.5" />
          <rect x="358" y="350" width="64" height="42" fill="#CBD5E1" stroke="#082B55" strokeWidth="1.5" />

          {/* Exact CAD Dimension Lines */}
          <line x1="204" y1="42" x2="576" y2="42" stroke="#082B55" strokeWidth="1.3" />
          <rect x="296" y="30" width="188" height="22" fill="#F9FBFC" />
          <text x="390" y="45" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            ~4.0 m INTERNAL WIDTH
          </text>

          <line x1="222" y1="248" x2="558" y2="248" stroke="#1E6B52" strokeWidth="1.4" />
          <rect x="292" y="236" width="196" height="22" fill="#FFFFFF" stroke="#1E6B52" strokeWidth="0.9" />
          <text x="390" y="251" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#1E6B52">
            3.5 m CLEAR PEDESTRIAN WIDTH
          </text>

          <line x1="256" y1="112" x2="256" y2="272" stroke="#0879B9" strokeWidth="1.3" />
          <rect x="206" y="164" width="104" height="30" fill="#FFFFFF" stroke="#0879B9" strokeWidth="0.9" />
          <text x="258" y="177" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#0879B9">
            2.75 m MIN.
          </text>
          <text x="258" y="189" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono), monospace" fill="#454B54">
            HEADROOM TARGET
          </text>
        </g>
      );

    case "exploded-assembly":
      return (
        <g>
          {/* Vertical Assembly Alignment Guides */}
          <g stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 4">
            <line x1="180" y1="70" x2="180" y2="352" />
            <line x1="480" y1="40" x2="480" y2="322" />
          </g>
          {/* 1. Curved Canopy */}
          <path d="M 164,86 Q 214,56 264,114 L 544,68 Q 494,10 444,40 Z" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.8" />
          {/* 2. Roof Frames */}
          {[0, 1, 2, 3, 4].map((i) => {
            const bx = 172 + i * 70;
            const by = 138 - i * 11;
            return (
              <path key={i} d={`M ${bx},${by} Q ${bx + 44},${by - 20} ${bx + 88},${by + 24}`} fill="none" stroke="#082B55" strokeWidth="3" />
            );
          })}
          {/* 3. Facade Panels */}
          <polygon points="262,204 542,158 542,126 262,172" fill="#E0F2FE" fillOpacity="0.7" stroke="#0879B9" strokeWidth="1.4" />
          {/* 4. Longitudinal Girders + Cross Members */}
          <polygon points="172,238 452,192 542,222 262,268" fill="#DCE4EC" stroke="#082B55" strokeWidth="1.6" />
          <polygon points="262,268 542,222 542,236 262,282" fill="#082B55" />
          {/* 5. Bearings & Columns */}
          <rect x="234" y="294" width="28" height="9" fill="#1E6B52" />
          <rect x="236" y="303" width="24" height="54" fill="#64748B" stroke="#082B55" />
          <rect x="454" y="258" width="28" height="9" fill="#1E6B52" />
          <rect x="456" y="267" width="24" height="54" fill="#64748B" stroke="#082B55" />
          {/* 6. RCC Foundations */}
          <rect x="218" y="357" width="60" height="18" fill="#1E6B52" fillOpacity="0.25" stroke="#1E6B52" strokeWidth="1.5" />
          <rect x="438" y="321" width="60" height="18" fill="#1E6B52" fillOpacity="0.25" stroke="#1E6B52" strokeWidth="1.5" />

          {/* Clean Right-Hand CAD Annotations */}
          {[
            { y: 66, code: "01", text: "CURVED ROOF CANOPY (FACTORY)" },
            { y: 112, code: "02", text: "ROOF SUPPORT FRAMES (FACTORY)" },
            { y: 158, code: "03", text: "PERFORATED FACADE & GLAZING" },
            { y: 214, code: "04", text: "PRIMARY GIRDERS & COMPOSITE DECK" },
            { y: 278, code: "05", text: "BEARINGS & STRUCTURAL COLUMNS" },
            { y: 334, code: "06", text: "SITE-CAST RCC FOUNDATIONS" },
          ].map((l) => (
            <g key={l.code}>
              <line x1="552" y1={l.y} x2="574" y2={l.y} stroke="#94A3B8" strokeWidth="1" />
              <text x="580" y={l.y + 4} fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill={l.code === "06" ? "#1E6B52" : "#082B55"}>
                {l.code} · {l.text}
              </text>
            </g>
          ))}
        </g>
      );

    case "station-interface":
      return (
        <g>
          {/* Station Box */}
          <rect x="34" y="64" width="320" height="214" fill="#E8EEF4" stroke="#082B55" strokeWidth="1.8" />
          <line x1="168" y1="108" x2="168" y2="262" stroke="#F58220" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="102" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#454B54">
            PAID CONCOURSE
          </text>
          <text x="260" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#1E6B52">
            UNPAID AREA (WHERE APPLICABLE)
          </text>
          <rect x="34" y="262" width="340" height="18" fill="#64748B" stroke="#082B55" />
          <rect x="92" y="280" width="48" height="90" fill="#94A3B8" stroke="#082B55" />

          {/* Security Shutter Housing */}
          <rect x="344" y="132" width="20" height="32" fill="#F58220" stroke="#082B55" />
          <line x1="354" y1="164" x2="354" y2="262" stroke="#F58220" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Flush Movement Joint & Floor Transition */}
          <rect x="374" y="262" width="30" height="16" fill="#1E6B52" />

          {/* MetroLink Span Entering */}
          <path d="M 366,126 Q 550,114 736,126 L 736,138 Q 550,126 366,138 Z" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.6" />
          <rect x="404" y="146" width="328" height="116" fill="#E0F2FE" fillOpacity="0.45" stroke="#082B55" strokeWidth="1.4" />
          <rect x="404" y="262" width="332" height="24" fill="#082B55" />
          {/* Independent Landing Column */}
          <rect x="430" y="286" width="34" height="10" fill="#1E6B52" />
          <rect x="428" y="296" width="38" height="74" fill="#CBD5E1" stroke="#082B55" strokeWidth="1.5" />

          {/* Annotations */}
          <text x="168" y="316" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#F58220">
            FARE-GATE BOUNDARY
          </text>
          <text x="560" y="328" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#1E6B52">
            MOVEMENT JOINT &amp; INDEPENDENT BRIDGE LANDING PIER
          </text>
          <text x="560" y="346" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="#454B54">
            ILLUSTRATIVE INTERFACE — SUBJECT TO OPERATOR DESIGN &amp; APPROVAL
          </text>
        </g>
      );

    case "building-interface":
      return (
        <g>
          {/* MetroLink Approaching from Left */}
          <path d="M 32,126 Q 210,114 396,126 L 396,138 Q 210,126 32,138 Z" fill="#FFFFFF" stroke="#082B55" strokeWidth="1.6" />
          <rect x="34" y="146" width="338" height="116" fill="#E0F2FE" fillOpacity="0.45" stroke="#082B55" strokeWidth="1.4" />
          <rect x="34" y="262" width="338" height="24" fill="#082B55" />
          {/* Independent Bridge Landing Pier */}
          <rect x="314" y="286" width="34" height="10" fill="#1E6B52" />
          <rect x="312" y="296" width="38" height="74" fill="#CBD5E1" stroke="#082B55" strokeWidth="1.5" />

          {/* Seismic & Thermal Isolation Joint */}
          <rect x="372" y="262" width="26" height="16" fill="#1E6B52" />
          <rect x="382" y="122" width="16" height="22" fill="#0879B9" />

          {/* Commercial Building Podium Structure (Right) */}
          <rect x="398" y="48" width="334" height="322" fill="#E8EEF4" stroke="#082B55" strokeWidth="1.8" />
          <rect x="412" y="114" width="306" height="148" fill="#FFFFFF" stroke="#0879B9" strokeWidth="1.3" />
          <rect x="398" y="262" width="334" height="18" fill="#64748B" stroke="#082B55" />
          <rect x="556" y="218" width="14" height="44" fill="#F58220" />
          <text x="564" y="156" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#082B55">
            BUILDING PODIUM ARRIVAL LOBBY
          </text>
          <text x="564" y="174" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="#454B54">
            SECURITY TURNSTILES &amp; VERTICAL CORE ACCESS
          </text>
          <text x="200" y="344" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700" fill="#1E6B52">
            INDEPENDENT PIER · ZERO LATERAL LOAD INTO TOWER
          </text>
        </g>
      );

    case "support-foundation":
    default:
      return (
        <g>
          {/* Superstructure Box Girder Cut */}
          <rect x="240" y="46" width="300" height="32" fill="#082B55" />
          {/* Twin Elastomeric Bearings */}
          <rect x="310" y="78" width="44" height="16" fill="#1E6B52" stroke="#051D3B" />
          <rect x="426" y="78" width="44" height="16" fill="#1E6B52" stroke="#051D3B" />
          {/* Hammerhead Pier Cap */}
          <polygon points="274,94 506,94 476,128 304,128" fill="#94A3B8" stroke="#082B55" strokeWidth="1.8" />
          {/* Structural Column Shaft */}
          <rect x="352" y="128" width="76" height="132" fill="#CBD5E1" stroke="#082B55" strokeWidth="1.8" />
          {/* Concealed Rainwater Downpipe Riser */}
          <rect x="428" y="128" width="12" height="132" fill="#0879B9" />
          {/* Street Level Datum & Protective Plinth */}
          <line x1="60" y1="260" x2="720" y2="260" stroke="#082B55" strokeWidth="2.2" />
          <rect x="330" y="236" width="120" height="24" fill="#64748B" stroke="#082B55" />
          {/* Sub-Grade RCC Pile Cap */}
          <rect x="256" y="268" width="268" height="44" fill="#DCE6F2" stroke="#082B55" strokeWidth="1.8" />
          {/* Conceptual Bored Piles (Subject to Geotech) */}
          <rect x="282" y="312" width="40" height="72" fill="#94A3B8" stroke="#082B55" strokeDasharray="4 3" />
          <rect x="458" y="312" width="40" height="72" fill="#94A3B8" stroke="#082B55" strokeDasharray="4 3" />

          {/* Engineering Annotations */}
          <g fontSize="9.5" fontFamily="var(--font-mono), monospace" fontWeight="700">
            <text x="518" y="90" fill="#1E6B52">ELASTOMERIC BEARING SEAT</text>
            <line x1="470" y1="86" x2="512" y2="86" stroke="#94A3B8" />
            <text x="518" y="168" fill="#0879B9">CONCEALED DOWNPIPE CHASE</text>
            <line x1="440" y1="164" x2="512" y2="164" stroke="#94A3B8" />
            <text x="518" y="248" fill="#082B55">IMPACT PROTECTION PLINTH</text>
            <line x1="450" y1="244" x2="512" y2="244" stroke="#94A3B8" />
            <text x="536" y="294" fill="#082B55">SITE-CAST RCC PILE CAP</text>
            <text x="536" y="346" fill="#454B54" fontWeight="500">FOUNDATION DEPTH &amp; PILES</text>
            <text x="536" y="360" fill="#454B54" fontWeight="500">SUBJECT TO GEOTECHNICAL SURVEY</text>
          </g>
        </g>
      );
  }
}

export function TechnicalDrawingsViewer() {
  const [activeId, setActiveId] = useState<string>(TECHNICAL_DRAWINGS[0].id);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);

  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ dragging: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  const sheet: TechnicalDrawingSheet =
    TECHNICAL_DRAWINGS.find((d) => d.id === activeId) ?? TECHNICAL_DRAWINGS[0];

  const resetTransform = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleSelectSheet = (id: string) => {
    setActiveId(id);
    resetTransform();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    setPan({
      x: dragRef.current.originX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.originY + (e.clientY - dragRef.current.startY),
    });
  };

  const onPointerUp = () => {
    dragRef.current.dragging = false;
  };

  const handlePrintSheet = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const canvasBlock = (
    <div
      className={`bg-white border border-border-grey flex flex-col ${
        fullscreen ? "fixed inset-4 z-[90] shadow-2xl" : ""
      }`}
    >
      {/* Top Drawing Toolbar */}
      <div className="px-4 sm:px-5 py-3 border-b border-border-grey bg-light-grey/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-navy px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
            {sheet.drawingNumber}
          </span>
          <span className="font-heading text-[16px] font-bold text-navy">
            {sheet.title}
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-urban-green">
            {sheet.status}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.25).toFixed(2))))}
            aria-label="Zoom out drawing"
            className="p-2 border border-border-grey bg-white text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="px-2 font-mono text-[11px] font-semibold text-navy min-w-[46px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.25).toFixed(2))))}
            aria-label="Zoom in drawing"
            className="p-2 border border-border-grey bg-white text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={resetTransform}
            aria-label="Reset zoom and pan"
            className="p-2 border border-border-grey bg-white text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handlePrintSheet}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 border border-border-grey bg-white font-mono text-[10.5px] uppercase tracking-[0.1em] text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? "Exit full-screen drawing" : "Full-screen drawing"}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-navy bg-navy font-mono text-[10.5px] uppercase tracking-[0.1em] text-white hover:bg-infra-blue hover:border-infra-blue transition-colors cursor-pointer"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Close
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Full Screen
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Zoomable / Pannable CAD Viewport */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`relative overflow-hidden bg-[#F9FBFC] cursor-grab active:cursor-grabbing select-none touch-none ${
          fullscreen ? "flex-1" : "h-[380px] sm:h-[460px]"
        }`}
      >
        <div
          className="w-full h-full flex items-center justify-center p-4 transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          <svg
            viewBox="0 0 780 410"
            role="img"
            aria-label={`${sheet.drawingNumber} — ${sheet.title}: ${sheet.summary}`}
            className="w-full max-w-[920px] h-auto"
          >
            <defs>
              <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E3E8ED" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="780" height="410" fill="url(#cad-grid)" stroke="#CBD5E1" strokeWidth="1" />
            {renderSheetSvg(sheet.id)}
          </svg>
        </div>

        <span className="pointer-events-none absolute bottom-3 left-4 bg-white/90 border border-border-grey px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-steel-grey">
          Drag to pan &middot; Use zoom controls to inspect CAD details
        </span>
      </div>

      {/* Architectural Engineering Title Block */}
      <div className="border-t border-navy/25 bg-white grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 divide-x divide-y lg:divide-y-0 divide-border-grey font-mono text-[11px]">
        <div className="p-3 col-span-2">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-steel-grey">
            Drawing Title
          </span>
          <span className="font-semibold text-navy">{sheet.title}</span>
        </div>
        <div className="p-3">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-steel-grey">
            Drawing No.
          </span>
          <span className="font-semibold text-navy">{sheet.drawingNumber}</span>
        </div>
        <div className="p-3">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-steel-grey">
            Revision / Date
          </span>
          <span className="font-semibold text-navy">
            {sheet.revision} &middot; {sheet.date}
          </span>
        </div>
        <div className="p-3">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-steel-grey">
            Scale
          </span>
          <span className="font-semibold text-navy">{sheet.scale}</span>
        </div>
        <div className="p-3">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-steel-grey">
            Units
          </span>
          <span className="font-semibold text-navy">{sheet.units}</span>
        </div>
        <div className="p-3">
          <span className="block text-[9.5px] uppercase tracking-[0.12em] text-urban-green">
            Status
          </span>
          <span className="font-semibold text-urban-green">Concept Ref.</span>
        </div>
      </div>

      {/* Engineering Basis Notes */}
      <div className="px-5 py-3.5 bg-light-grey/70 border-t border-border-grey flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-graphite">
        <p>{sheet.summary}</p>
        <p className="font-mono text-[10.5px] text-steel-grey shrink-0">
          {sheet.notes[0]}
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* 7-Sheet Drawing Selector Strip */}
      <div
        role="tablist"
        aria-label="Technical drawing sheets"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2"
      >
        {TECHNICAL_DRAWINGS.map((d) => {
          const active = d.id === sheet.id;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectSheet(d.id)}
              className={`text-left p-3.5 border transition-colors cursor-pointer ${
                active
                  ? "border-navy bg-navy text-white"
                  : "border-border-grey bg-white text-navy hover:border-infra-blue hover:bg-light-grey/60"
              }`}
            >
              <span
                className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  active ? "text-[#8CD9BE]" : "text-infra-blue"
                }`}
              >
                {d.drawingNumber}
              </span>
              <span className="mt-1 block font-heading text-[13.5px] font-bold leading-snug">
                {d.title}
              </span>
            </button>
          );
        })}
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-[85] bg-navy-dark/80 backdrop-blur-xs"
          onClick={() => setFullscreen(false)}
          aria-hidden="true"
        />
      )}

      {canvasBlock}
    </div>
  );
}

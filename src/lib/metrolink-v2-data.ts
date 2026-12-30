export type AssemblyGroup =
  | "STRUCTURE"
  | "DECK"
  | "ROOF"
  | "FACADE"
  | "ACCESS"
  | "LIGHTING";

export type ViewerMode =
  | "exterior"
  | "walkthrough"
  | "structure"
  | "exploded"
  | "section"
  | "station"
  | "materials";

export type StructureOption = "intermediate" | "clear-span";
export type EnclosureOption = "open" | "semi-enclosed" | "selectively-glazed";
export type AccessOption = "stairs" | "stairs-lift" | "stairs-lift-escalator";
export type FinishOption =
  | "natural-aluminium"
  | "coated-aluminium"
  | "selective-glazing";

export interface DesignConfig {
  structure: StructureOption;
  enclosure: EnclosureOption;
  access: AccessOption;
  finish: FinishOption;
}

export interface MetroLinkComponentSpec {
  id: string;
  nodeName: string;
  assembly: AssemblyGroup;
  name: string;
  function: string;
  proposedMaterial: string;
  connectionMethod: string;
  finish: string;
  maintenanceConsiderations: string;
  engineeringStatus: string;
  explodeVector: [number, number, number];
}

export const ML01_MODEL_INFO = {
  modelCode: "VYOMWAY MetroLink ML-01",
  modelStatus: "Conceptual Architectural & Preliminary Engineering Reference",
  glbAssetPath: "/models/metrolink-ml01.glb",
  referenceCrossingMetres: 30,
  clearPedestrianWidthMetres: 3.5,
  approxInternalWidthMetres: 4.0,
  preliminaryHeadroomMinMetres: 2.75,
  typicalModuleTargetMetres: "10–15",
  disclaimer:
    "Conceptual architectural and preliminary engineering representation only. Geometry, dimensions, and component arrangements are not structurally certified or approved for construction.",
} as const;

export const ASSEMBLY_LABELS: Record<AssemblyGroup, string> = {
  STRUCTURE: "Primary Steel Structure",
  DECK: "Pedestrian Deck & Guardrails",
  ROOF: "Curved Roof & Drainage",
  FACADE: "Climate-Responsive Facade",
  ACCESS: "Vertical Pedestrian Access",
  LIGHTING: "Architectural Lighting",
};

export const METROLINK_COMPONENTS: MetroLinkComponentSpec[] = [
  // STRUCTURE
  {
    id: "PRIMARY_GIRDER_LEFT",
    nodeName: "METROLINK / STRUCTURE / PRIMARY_GIRDER_LEFT",
    assembly: "STRUCTURE",
    name: "Primary Longitudinal Girder (Left)",
    function:
      "Transfers composite deck dead loads and pedestrian live loads longitudinally to pier bearings and end supports.",
    proposedMaterial: "Structural steel, grade subject to detailed design.",
    connectionMethod:
      "Engineered high-strength bolted splice plates or shop-welded modular segments.",
    finish:
      "Project-specific multi-coat marine/coastal corrosion protection system.",
    maintenanceConsiderations:
      "Periodic inspection of bolted splices, bearing zones, drainage proximity, and protective coating integrity.",
    engineeringStatus: "Conceptual reference — sizing subject to structural analysis.",
    explodeVector: [0, -1.6, -2.2],
  },
  {
    id: "PRIMARY_GIRDER_RIGHT",
    nodeName: "METROLINK / STRUCTURE / PRIMARY_GIRDER_RIGHT",
    assembly: "STRUCTURE",
    name: "Primary Longitudinal Girder (Right)",
    function:
      "Paired main longitudinal structural beam supporting the pedestrian deck, facade framing, and curved roof ribs.",
    proposedMaterial: "Structural steel, grade subject to detailed design.",
    connectionMethod:
      "Engineered bolted field splices designed for modular crane erection.",
    finish:
      "Project-specific multi-coat marine/coastal corrosion protection system.",
    maintenanceConsiderations:
      "Visual coating inspection, fastener torque checks where specified, and moisture trap monitoring.",
    engineeringStatus: "Conceptual reference — sizing subject to structural analysis.",
    explodeVector: [0, -1.6, 2.2],
  },
  {
    id: "CROSS_GIRDERS",
    nodeName: "METROLINK / STRUCTURE / CROSS_GIRDERS",
    assembly: "STRUCTURE",
    name: "Transverse Cross Members",
    function:
      "Links the paired longitudinal girders transversely, resisting lateral torsion and supporting the composite deck slab.",
    proposedMaterial: "Structural steel sections, grade subject to design.",
    connectionMethod:
      "Shop-welded or bolted end-plate shear connections to primary girder webs.",
    finish: "Hot-dip galvanized or compatible coastal protective coating.",
    maintenanceConsiderations:
      "Inspect underside deck junctions, utility conduit brackets, and corrosion protection.",
    engineeringStatus: "Conceptual reference — spacing subject to final engineering.",
    explodeVector: [0, -2.4, 0],
  },
  {
    id: "PORTAL_FRAMES",
    nodeName: "METROLINK / STRUCTURE / PORTAL_FRAMES",
    assembly: "STRUCTURE",
    name: "Modular Portal Frames",
    function:
      "Vertical and curved frame posts spaced at repeatable module intervals to carry roof loads and lateral wind forces.",
    proposedMaterial: "Fabricated hollow or welded structural steel sections.",
    connectionMethod:
      "Bolted base flanges to primary girders with welded crown brackets.",
    finish: "Architectural matte dark-navy protective coating system.",
    maintenanceConsiderations:
      "Inspect facade bracket seals, coating durability, and rainwater downpipe chases.",
    engineeringStatus: "Conceptual reference — member profiles subject to design.",
    explodeVector: [0, 1.4, 0],
  },
  {
    id: "SUPPORT_COLUMNS",
    nodeName: "METROLINK / STRUCTURE / SUPPORT_COLUMNS",
    assembly: "STRUCTURE",
    name: "Support Columns & Foundations Concept",
    function:
      "Transfers superstructure loads down to independent foundations while maintaining required road and footpath clearances.",
    proposedMaterial:
      "Structural steel or composite piers over site-cast RCC foundations (subject to geotechnical design).",
    connectionMethod:
      "Engineered anchor-bolt baseplates or cast-in reinforced concrete pier caps.",
    finish:
      "Coastal protective coating with impact-resistant plinth treatment at street level.",
    maintenanceConsiderations:
      "Check pier base drainage, accidental vehicle impact protection, and foundation settlement markers.",
    engineeringStatus:
      "Conceptual reference — dependent on geotechnical survey and road right-of-way.",
    explodeVector: [0, -4.4, 0],
  },
  {
    id: "BEARINGS",
    nodeName: "METROLINK / STRUCTURE / BEARINGS",
    assembly: "STRUCTURE",
    name: "Elastomeric Bearings & Movement Joints",
    function:
      "Accommodates thermal expansion, rotation, and seismic movement while isolating bridge loads from adjacent stations or buildings.",
    proposedMaterial:
      "Laminated elastomeric bearings and modular expansion joint assemblies (specification subject to design).",
    connectionMethod:
      "Precision levelled grout pads and bolted restraint assemblies at pier caps and abutments.",
    finish: "Weather-resistant elastomer with galvanized/stainless bearing plates.",
    maintenanceConsiderations:
      "Accessible jacking/inspection points required for periodic bearing condition and joint seal checks.",
    engineeringStatus:
      "Conceptual reference — rated loads and displacements subject to structural design.",
    explodeVector: [0, -3.3, 0],
  },
  {
    id: "CONNECTIONS",
    nodeName: "METROLINK / STRUCTURE / CONNECTIONS",
    assembly: "STRUCTURE",
    name: "Modular Splice Connections",
    function:
      "Joins factory-fabricated 10–15 m structural bridge modules cleanly on site during permitted installation windows.",
    proposedMaterial:
      "Structural splice plates with corrosion-resistant high-strength fasteners.",
    connectionMethod:
      "Pre-drilled bolted field connections engineered for controlled assembly.",
    finish: "Hot-dip galvanized plates with stainless or suitably coated structural bolts.",
    maintenanceConsiderations:
      "Inspect fastener tightness, splice sealants, and touch-up coating zones during routine audits.",
    engineeringStatus: "Conceptual reference — connection detailing subject to structural engineer.",
    explodeVector: [0, -1.0, 2.8],
  },

  // DECK
  {
    id: "DECK_STRUCTURE",
    nodeName: "METROLINK / DECK / DECK_STRUCTURE",
    assembly: "DECK",
    name: "Composite Pedestrian Deck Structure",
    function:
      "Provides a stiff, low-vibration continuous structural floor slab across the elevated walking corridor.",
    proposedMaterial:
      "Profiled steel decking with composite concrete or engineered structural deck panel (subject to design).",
    connectionMethod:
      "Shear connectors bonded to transverse cross members and longitudinal beams.",
    finish: "Sealed structural soffit with concealed cable and drainage routing.",
    maintenanceConsiderations:
      "Inspect waterproofing membrane continuity, movement joint interfaces, and soffit drainage.",
    engineeringStatus: "Conceptual reference — vibration and load checks subject to detailed design.",
    explodeVector: [0, -0.4, 0],
  },
  {
    id: "DECK_FINISH",
    nodeName: "METROLINK / DECK / DECK_FINISH",
    assembly: "DECK",
    name: "Anti-Skid Walking Surface & Tactile Path",
    function:
      "Delivers safe wet-weather slip resistance during monsoon conditions alongside continuous tactile guidance for visually impaired commuters.",
    proposedMaterial:
      "Slip-resistant architectural surfacing with contrasting tactile indicator strips.",
    connectionMethod: "Bonded wear layer with cross-fall toward perimeter drainage channels.",
    finish: "Matte textured stone-grey wear finish engineered for high daily footfall.",
    maintenanceConsiderations:
      "Regular mechanical cleaning, slip-resistance monitoring, and modular tile/strip replacement.",
    engineeringStatus: "Conceptual reference — slip rating and tactile layout subject to project norms.",
    explodeVector: [0, 0.3, 0],
  },
  {
    id: "HANDRAILS",
    nodeName: "METROLINK / DECK / HANDRAILS",
    assembly: "DECK",
    name: "Pedestrian Guardrails & Dual Handrails",
    function:
      "Provides safe continuous physical containment and ergonomic dual-height hand support along the 3.5 m clear walking path.",
    proposedMaterial: "Brushed stainless steel rails and engineered balustrade posts.",
    connectionMethod: "Mechanically anchored base plates isolated from deck waterproofing.",
    finish: "Coastal-grade brushed stainless steel.",
    maintenanceConsiderations:
      "Routine cleaning against coastal salt deposits and anchor integrity verification.",
    engineeringStatus: "Conceptual reference — heights and barrier loads subject to statutory code.",
    explodeVector: [0, 0.9, 1.5],
  },

  // ROOF
  {
    id: "ROOF_FRAMES",
    nodeName: "METROLINK / ROOF / ROOF_FRAMES",
    assembly: "ROOF",
    name: "Curved Roof Support Frames",
    function:
      "Shapes the lightweight curved architectural canopy while supporting roof cladding, lighting channels, and wind uplift.",
    proposedMaterial: "Curved structural steel arch ribs and longitudinal purlins.",
    connectionMethod: "Bolted haunch joints to modular portal frames.",
    finish: "Factory-applied protective coating matched to primary steelwork.",
    maintenanceConsiderations:
      "Inspect fastener seals, soffit lighting brackets, and condensation points.",
    engineeringStatus: "Conceptual reference — wind-load analysis required per site.",
    explodeVector: [0, 2.8, 0],
  },
  {
    id: "ROOF_PANELS",
    nodeName: "METROLINK / ROOF / ROOF_PANELS",
    assembly: "ROOF",
    name: "Lightweight Curved Roof Canopy",
    function:
      "Provides continuous overhead shelter from intense tropical sun and heavy monsoon rainfall with a central daylighting strip.",
    proposedMaterial:
      "Standing-seam aluminium roof sheets with selective UV-stabilised translucent daylight panels.",
    connectionMethod:
      "Concealed standing-seam clips allowing thermal movement without exposed roof penetrations.",
    finish: "Reflective matte architectural aluminium finish.",
    maintenanceConsiderations:
      "Periodic debris removal, seam-clip check, and translucent panel cleaning.",
    engineeringStatus: "Conceptual reference — acoustic and uplift specs subject to design.",
    explodeVector: [0, 4.1, 0],
  },
  {
    id: "GUTTERS",
    nodeName: "METROLINK / ROOF / GUTTERS",
    assembly: "ROOF",
    name: "Integrated Perimeter Rainwater Gutters",
    function:
      "Captures heavy monsoon sheet flow along both canopy edges to prevent uncontrolled runoff onto arterial traffic or footpaths below.",
    proposedMaterial: "Marine-grade coated aluminium or stainless-steel box gutters.",
    connectionMethod: "Continuously bracketed inside the curved canopy eave profile.",
    finish: "Smooth internal corrosion-resistant lining with leaf guards.",
    maintenanceConsiderations:
      "Pre-monsoon flushing and optional high-water drainage sensor integration.",
    engineeringStatus: "Conceptual reference — hydraulic sizing subject to local rainfall intensity.",
    explodeVector: [0, 3.4, 2.4],
  },
  {
    id: "DRAINAGE",
    nodeName: "METROLINK / ROOF / DRAINAGE",
    assembly: "ROOF",
    name: "Concealed Downpipes & Runoff Routing",
    function:
      "Channels collected roof rainwater discreetly down support piers into municipal stormwater drains.",
    proposedMaterial: "UV-stabilised HDPE or coated metallic rainwater downpipes.",
    connectionMethod: "Modular clamped risers integrated alongside structural column zones.",
    finish: "Colour-matched architectural shrouding.",
    maintenanceConsiderations:
      "Cleanout access doors at pier bases for routine monsoon maintenance.",
    engineeringStatus: "Conceptual reference — stormwater tie-in subject to municipal NOC.",
    explodeVector: [0, -0.8, -3.1],
  },

  // FACADE
  {
    id: "PERFORATED_PANELS",
    nodeName: "METROLINK / FACADE / PERFORATED_PANELS",
    assembly: "FACADE",
    name: "Perforated Aluminium Facade Panels",
    function:
      "Filters direct solar glare and deflects wind-driven monsoon rain while allowing natural cross-ventilation throughout the corridor.",
    proposedMaterial: "Anodized or architectural powder-coated perforated aluminium sheets.",
    connectionMethod:
      "Modular cassette frames mechanically fixed with replaceable stainless-steel fasteners.",
    finish: "Natural anodized or architectural coated aluminium (configurable).",
    maintenanceConsiderations:
      "Individual cassettes can be unbolted for cleaning or replacement without disturbing primary steelwork.",
    engineeringStatus: "Conceptual reference — open-area ratio and wind drag subject to engineering.",
    explodeVector: [0, 0.8, 3.4],
  },
  {
    id: "GLAZING",
    nodeName: "METROLINK / FACADE / GLAZING",
    assembly: "FACADE",
    name: "Selective Laminated Glazing Bays",
    function:
      "Provides clear visual sightlines to the city, Metro station, and street below for passenger orientation and passive safety.",
    proposedMaterial: "Toughened laminated safety glass (thickness subject to structural design).",
    connectionMethod: "Engineered point-fixed or framed architectural aluminium mullions.",
    finish: "Low-glare clear or subtly tinted safety glazing.",
    maintenanceConsiderations:
      "Accessible exterior cleaning strategy and replaceable modular glass panes.",
    engineeringStatus: "Conceptual reference — glass thickness and wind pressure subject to design.",
    explodeVector: [0, 0.8, -3.4],
  },
  {
    id: "SIDE_SCREENS",
    nodeName: "METROLINK / FACADE / SIDE_SCREENS",
    assembly: "FACADE",
    name: "Ventilated Eave Screens & Mullions",
    function:
      "Forms the upper ventilated gap beneath the curved canopy eaves, reducing heat build-up while maintaining weather protection.",
    proposedMaterial: "Extruded aluminium louvre profiles and dark steel secondary mullions.",
    connectionMethod: "Bolted bracket assemblies between portal frame posts.",
    finish: "Factory-coated architectural finish.",
    maintenanceConsiderations:
      "Periodic fastener and sealant checks during façade inspections.",
    engineeringStatus: "Conceptual reference — site wind-driven rain detailing subject to design.",
    explodeVector: [0, 1.8, -2.6],
  },

  // ACCESS
  {
    id: "STAIRCASE",
    nodeName: "METROLINK / ACCESS / STAIRCASE",
    assembly: "ACCESS",
    name: "Covered Architectural Staircase",
    function:
      "Provides durable high-capacity vertical pedestrian circulation between street-level footpaths and the elevated walkway deck.",
    proposedMaterial:
      "Structural steel stringers, anti-skid treads, and matching curved protective canopy.",
    connectionMethod:
      "Independent landing support columns isolated from main bridge span where feasible.",
    finish: "Matched dark steel frame with brushed stainless-steel handrails.",
    maintenanceConsiderations:
      "Non-slip nosing wear inspection, tread cleaning, and landing drainage checks.",
    engineeringStatus: "Conceptual reference — riser/tread geometry subject to local building norms.",
    explodeVector: [-3.4, -1.2, 2.2],
  },
  {
    id: "LIFT",
    nodeName: "METROLINK / ACCESS / LIFT",
    assembly: "ACCESS",
    name: "Panoramic Accessible Passenger Lift",
    function:
      "Enables step-free universal vertical movement for wheelchair users, senior citizens, families, and luggage-carrying commuters.",
    proposedMaterial:
      "Steel-framed glazed lift shaft housing a weather-rated public passenger elevator.",
    connectionMethod:
      "Dedicated independent lift pit foundation and flexible seismic tie to bridge landing.",
    finish: "Transparent safety glass shaft for natural surveillance and architectural lightness.",
    maintenanceConsiderations:
      "Dedicated OEM preventive maintenance contract (AMC) and optional status telemetry integration.",
    engineeringStatus: "Conceptual reference — shaft dimensions and statutory lift clearance project-specific.",
    explodeVector: [-2.8, -0.8, -2.8],
  },
  {
    id: "OPTIONAL_ESCALATOR",
    nodeName: "METROLINK / ACCESS / OPTIONAL_ESCALATOR",
    assembly: "ACCESS",
    name: "Optional Weather-Protected Escalator",
    function:
      "High-throughput mechanised vertical access evaluated selectively where commuter demand and lifecycle O&M justify installation.",
    proposedMaterial:
      "Public-transit heavy-duty outdoor-rated escalator enclosed beneath a protective canopy.",
    connectionMethod:
      "Structural truss seated on dedicated upper landing beam and lower pit foundation.",
    finish: "Brushed stainless steel deckings with safety glass balustrades.",
    maintenanceConsiderations:
      "Requires dedicated power supply, monsoon oil-water separator pit, and ongoing OEM maintenance.",
    engineeringStatus: "Optional conceptual module — subject to pedestrian demand study and site footprint.",
    explodeVector: [3.4, -1.2, 2.4],
  },

  // LIGHTING
  {
    id: "LED_FIXTURES",
    nodeName: "METROLINK / LIGHTING / LED_FIXTURES",
    assembly: "LIGHTING",
    name: "Integrated Architectural LED Lighting",
    function:
      "Provides uniform glare-free pedestrian visibility, CCTV clarity, emergency egress lighting, and an understated evening civic identity.",
    proposedMaterial:
      "IP66 weatherproof linear LED luminaires recessed into curved roof support channels.",
    connectionMethod:
      "Modular plug-and-play fixture brackets with concealed armoured conduit runs.",
    finish: "Warm architectural neutral-white optical diffusers.",
    maintenanceConsiderations:
      "Accessible driver compartments, dusk-to-dawn dimming controls, and circuit fault monitoring.",
    engineeringStatus: "Conceptual reference — lux levels and emergency backup subject to MEP design.",
    explodeVector: [0, 2.1, 0],
  },
];

export interface TechnicalDrawingSheet {
  id: string;
  drawingNumber: string;
  title: string;
  revision: string;
  date: string;
  scale: string;
  units: string;
  status: string;
  summary: string;
  notes: string[];
}

export const TECHNICAL_DRAWINGS: TechnicalDrawingSheet[] = [
  {
    id: "ga-plan",
    drawingNumber: "ML01-GA-001",
    title: "General Arrangement Plan",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Conceptual Reference Design",
    summary:
      "Plan view illustrating the 30 m indicative reference crossing between a representative Metro station concourse and destination landing, with vertical access modules.",
    notes: [
      "Overall crossing length (30 m) and 10–15 m modular bay targets are illustrative only.",
      "Actual alignment, skew angle, and landing footprint require topographic survey and utility scanning.",
    ],
  },
  {
    id: "longitudinal-elevation",
    drawingNumber: "ML01-EL-002",
    title: "Longitudinal Elevation",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Conceptual Reference Design",
    summary:
      "Side elevation showing curved canopy rhythm, alternating perforated aluminium and glazed bays, support pier concept, and carriageway clearance envelope.",
    notes: [
      "Vertical road clearance must satisfy the governing road-owning agency (municipal / PWD / highway norms).",
      "Intermediate pier vs. clear-span configuration is determined by road geometry and structural engineering.",
    ],
  },
  {
    id: "transverse-section",
    drawingNumber: "ML01-CS-003",
    title: "Transverse Cross-Section",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Conceptual Reference Design",
    summary:
      "Cross-sectional envelope showing ~4.0 m proposed internal width, 3.5 m typical clear pedestrian width, 2.75 m minimum headroom target, gutters, and box girders.",
    notes: [
      "Dimensions represent preliminary architectural targets and are not certified construction dimensions.",
      "Girder depth, deck thickness, and handrail geometry are subject to licensed structural design.",
    ],
  },
  {
    id: "exploded-assembly",
    drawingNumber: "ML01-EX-004",
    title: "Exploded Structural Assembly",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Conceptual Reference Design",
    summary:
      "Isometric breakdown separating factory-fabricated superstructure modules (canopy, ribs, facade, girders, cross members) from site-assembled bearings and foundations.",
    notes: [
      "Modular splice locations depend on trailer transport envelopes and crane positioning constraints.",
      "Independent proof checking is required prior to shop drawing release.",
    ],
  },
  {
    id: "station-interface",
    drawingNumber: "ML01-SI-005",
    title: "Station Interface Detail",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Illustrative — Operator Specific",
    summary:
      "Cutaway interface detail showing unpaid concourse arrival, fare-gate boundary separation, overhead security shutter, seismic movement joint, and flush floor transition.",
    notes: [
      "Bridge loads are isolated from existing station structures wherever required by the metro operator.",
      "All station portals require formal metro authority technical review and direct-connectivity approval.",
    ],
  },
  {
    id: "building-interface",
    drawingNumber: "ML01-BI-006",
    title: "Building Interface Detail",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Illustrative — Site Specific",
    summary:
      "Interface detail connecting MetroLink into a commercial development podium terrace with independent pier support, canopy weather flashing, and access-control vestibule.",
    notes: [
      "Differential settlement and seismic separation must be engineered between bridge and tower.",
      "Fire-tender clearance and municipal setback norms apply to all private-plot landings.",
    ],
  },
  {
    id: "support-foundation",
    drawingNumber: "ML01-FD-007",
    title: "Typical Support & Foundation Concept",
    revision: "Rev 0.1",
    date: "Dec 2026",
    scale: "NOT TO SCALE",
    units: "Metres (m)",
    status: "Conceptual Reference — Geotechnical Dependent",
    summary:
      "Conceptual arrangement of structural column, pier cap, elastomeric bearing seats, rainwater downpipe shroud, protective plinth, and site-cast RCC pile cap.",
    notes: [
      "Foundation type (open footing vs. bored piles) is governed strictly by site geotechnical boreholes.",
      "Underground utility mapping (power, water, telecom, sewer) is mandatory before pier placement.",
    ],
  },
];

export interface StructuralAlternative {
  id: StructureOption;
  optionCode: string;
  title: string;
  tagline: string;
  spanConcept: string;
  supportLayout: string;
  advantages: string[];
  limitations: string[];
  costDrivers: string[];
  erectionConstraints: string[];
}

export const STRUCTURAL_ALTERNATIVES: StructuralAlternative[] = [
  {
    id: "intermediate",
    optionCode: "OPTION A",
    title: "Intermediate Supported Spans",
    tagline: "Multiple shorter structural spans utilising median or footpath piers where site geometry permits.",
    spanConcept: "e.g., 2 × 15 m or 3 × 10 m modular spans for a 30 m crossing",
    supportLayout: "End abutments / landing piers plus intermediate column(s) in road median or setback.",
    advantages: [
      "Potentially lower primary longitudinal girder depth and slimmer elevation profile.",
      "Shorter modular bays simplify highway trailer transport and smaller crane capacities.",
      "Reduced single-span deflection sensitivity under crowd pedestrian loading.",
    ],
    limitations: [
      "Requires viable median width or unobstructed ground footprint for intermediate pier foundations.",
      "Introduces underground utility relocation and vehicle-impact protection requirements at median piers.",
      "Requires additional road-owning authority scrutiny for piers within active carriageways.",
    ],
    costDrivers: [
      "Additional intermediate pile caps, piers, elastomeric bearings, and median utility shifting.",
      "Potentially moderated primary superstructure steel tonnage compared to long clear spans.",
      "Traffic diversion scope during median foundation excavation.",
    ],
    erectionConstraints: [
      "Median excavation requires phased lane barricading and traffic-police NOC.",
      "Individual 10–15 m modules allow shorter night-time crane hoisting windows.",
    ],
  },
  {
    id: "clear-span",
    optionCode: "OPTION B",
    title: "Clear Span",
    tagline: "Unobstructed single span bridging the full arterial carriageway with zero intermediate road columns.",
    spanConcept: "Single 30 m clear span (assembled from bolted factory-fabricated 10–15 m segments)",
    supportLayout: "Supports concentrated exclusively at the two outer landings / property edges.",
    advantages: [
      "Zero intermediate columns within the road carriageway or central median.",
      "Eliminates median utility conflicts and preserves future arterial lane reconfiguration.",
      "Clean, unobstructed sightlines along the urban road corridor below.",
    ],
    limitations: [
      "Requires deeper primary structural girders or truss depth to control stiffness and vibration.",
      "Concentrates higher vertical and seismic reactions at the two outer landing foundations.",
      "Higher sensitivity to pedestrian-induced vertical vibration requiring tuned structural detailing.",
    ],
    costDrivers: [
      "Potentially greater primary structural steel tonnage and deeper girder fabrication.",
      "Heavier end foundations and higher-capacity mobile crane mobilisation.",
      "Temporary falsework or ground pre-assembly yard requirements near the site.",
    ],
    erectionConstraints: [
      "Requires larger crane outrigger footprint and full-carriageway night-block windows for heavy lift.",
      "Alternatively requires staged bolted splicing over temporary trestles where permitted.",
    ],
  },
];

export interface MaterialScheduleRow {
  component: string;
  material: string;
  preliminarySpec: string;
  surfaceProtection: string;
  purpose: string;
  maintenance: string;
  status: string;
}

export const PRELIMINARY_MATERIAL_SCHEDULE: MaterialScheduleRow[] = [
  {
    component: "Primary & Secondary Structural Steel",
    material: "Structural Steel",
    preliminarySpec:
      "Rolled / welded box & I-sections; grade and section thickness subject to licensed structural design.",
    surfaceProtection:
      "Blast cleaning with coastal multi-coat epoxy/polyurethane system or hot-dip galvanizing where appropriate.",
    purpose:
      "Primary load-bearing longitudinal girders, cross members, portal frames, and structural piers.",
    maintenance:
      "Periodic visual coating audits, touch-up repainting cycles, and joint inspection.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Curved Roof Canopy",
    material: "Architectural Aluminium Sheet",
    preliminarySpec:
      "Standing-seam lightweight curved aluminium cladding with concealed clip fixings and selective daylight strip.",
    surfaceProtection:
      "Factory PVDF architectural coating or mill-specified coastal anodized finish.",
    purpose:
      "Continuous solar shading and monsoon rain shelter with minimal dead-load penalty.",
    maintenance:
      "Pre-monsoon debris clearing, clip inspection, and occasional panel washing.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Perforated Facade Screens",
    material: "Perforated Aluminium Panels",
    preliminarySpec:
      "CNC-perforated modular cassette panels; sheet thickness and perforation pattern subject to wind-load design.",
    surfaceProtection:
      "Coastal-grade anodizing or architectural polyester/PVDF powder coating.",
    purpose:
      "Natural cross-ventilation, solar glare control, rain-spray deflection, and architectural identity.",
    maintenance:
      "Modular bolt-on panels designed for isolated cleaning or individual replacement.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Pedestrian Deck & Surfacing",
    material: "Composite Deck with Anti-Skid Finish",
    preliminarySpec:
      "Profiled steel-concrete composite slab or engineered modular deck with tactile guidance strips.",
    surfaceProtection:
      "Waterproof deck membrane with slip-resistant wet-weather wear topping.",
    purpose:
      "Stiff, comfortable walking surface rated for high daily commuter footfall in monsoon conditions.",
    maintenance:
      "Routine sweeping, slip-rating verification, and local surface renewal.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Guardrails & Handrails",
    material: "Stainless Steel & Selective Safety Glass",
    preliminarySpec:
      "Dual-height brushed stainless steel handrails with engineered pedestrian barrier infill.",
    surfaceProtection:
      "Coastal-grade brushed stainless finish (marine alloy selected per exposure class).",
    purpose:
      "Safe edge containment, ergonomic grip for senior citizens, and unobstructed city sightlines.",
    maintenance:
      "Periodic wiping to prevent coastal tea-staining and anchor bolt checks.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Structural & Facade Fasteners",
    material: "Stainless Steel & Coated High-Strength Bolts",
    preliminarySpec:
      "Structural bolted splices and non-structural architectural fixings specified per exposure zone.",
    surfaceProtection:
      "Marine-grade stainless steel for cladding/handrails; hot-dip galvanized or equivalent for structural bolts.",
    purpose:
      "Reliable modular factory-to-site assembly and long-term coastal corrosion resistance.",
    maintenance:
      "Check galvanic isolation washers (steel-to-aluminium) and inspect splice zones.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Rainwater Drainage System",
    material: "Coated Aluminium / Stainless Gutters & HDPE Downpipes",
    preliminarySpec:
      "Concealed perimeter box gutters sized for coastal peak rainfall intensity with leaf guards.",
    surfaceProtection:
      "Corrosion-resistant internal lining and UV-stabilised downpipe shrouding.",
    purpose:
      "Controlled roof runoff routed cleanly into municipal stormwater infrastructure.",
    maintenance:
      "Scheduled pre-monsoon flushing and accessible base cleanout ports.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
  {
    component: "Architectural & Safety Lighting",
    material: "IP66 Linear LED Luminaires & Emergency Backup",
    preliminarySpec:
      "Recessed warm-neutral linear LED fixtures with uniform walkway illumination and battery backup.",
    surfaceProtection:
      "Corrosion-resistant extruded aluminium housings with polycarbonate diffusers.",
    purpose:
      "Evening pedestrian visibility, CCTV legibility, and safe emergency egress.",
    maintenance:
      "Accessible driver compartments and automated circuit health alerting.",
    status: "Preliminary Concept — Subject to Final Engineering",
  },
];

export interface EngineeringDocumentItem {
  id: string;
  category: string;
  docNumber: string;
  version: string;
  issueDate: string;
  status: "Concept Brief Published" | "In Engineering Preparation";
  assumptions: string;
  summary: string;
  sections?: { heading: string; body: string }[];
}

export const ENGINEERING_DOCUMENTS: EngineeringDocumentItem[] = [
  {
    id: "doc-concept-report",
    category: "Concept Design Report",
    docNumber: "VW-ML01-CDR-001",
    version: "v0.1 (Concept)",
    issueDate: "Dec 2026",
    status: "Concept Brief Published",
    assumptions:
      "30 m indicative arterial crossing; contemporary Mumbai coastal exposure; non-certified concept basis.",
    summary:
      "Architectural intent, pedestrian circulation envelope, climate strategy, and modular system principles for MetroLink ML-01.",
    sections: [
      {
        heading: "1. Design Purpose & Scope",
        body: "VYOMWAY MetroLink ML-01 establishes a repeatable architectural and preliminary structural concept for elevated pedestrian connectivity where site conditions justify grade separation over at-grade alternatives.",
      },
      {
        heading: "2. Preliminary Envelope Basis",
        body: "Reference crossing of 30 m composed of 10–15 m structural module targets, ~4.0 m proposed internal width, 3.5 m typical clear pedestrian path, and 2.75 m minimum preliminary clear headroom target. All values remain subject to site survey and statutory clearance.",
      },
      {
        heading: "3. Climate & Coastal Philosophy",
        body: "Continuous curved canopy shelter, concealed perimeter rainwater drainage, open-sided perforated aluminium sun-shading screens, selective clear glazing, and coastal protective steel coatings.",
      },
    ],
  },
  {
    id: "doc-ga-drawings",
    category: "General Arrangement Drawings",
    docNumber: "VW-ML01-GAD-002",
    version: "v0.1 (Reference)",
    issueDate: "Dec 2026",
    status: "Concept Brief Published",
    assumptions:
      "NOT TO SCALE schematic drawings; illustrative alignment without site-specific topographic or utility survey.",
    summary:
      "Index of the seven preliminary schematic drawing sheets (ML01-GA-001 through ML01-FD-007) available interactively on this page.",
    sections: [
      {
        heading: "Drawing Register Included",
        body: "ML01-GA-001 General Arrangement Plan, ML01-EL-002 Longitudinal Elevation, ML01-CS-003 Transverse Cross-Section, ML01-EX-004 Exploded Structural Assembly, ML01-SI-005 Station Interface Detail, ML01-BI-006 Building Interface Detail, and ML01-FD-007 Typical Support & Foundation Concept.",
      },
      {
        heading: "Status & Limitation",
        body: "Drawings are issued exclusively for preliminary technical discussions and site-feasibility scoping. Not valid for tender or construction without licensed engineering design and proof checking.",
      },
    ],
  },
  {
    id: "doc-structural-system",
    category: "Structural System",
    docNumber: "VW-ML01-STR-003",
    version: "v0.1 (Draft)",
    issueDate: "Pending Site Basis",
    status: "In Engineering Preparation",
    assumptions:
      "Requires project-specific geotechnical data, wind/seismic zone parameters, and appointed structural consultant analysis.",
    summary:
      "Structural framing philosophy comparing intermediate-supported vs. clear-span steel girders, vibration criteria, and elastomeric bearing isolation.",
  },
  {
    id: "doc-material-schedule",
    category: "Material Schedule",
    docNumber: "VW-ML01-MAT-004",
    version: "v0.1 (Preliminary)",
    issueDate: "Dec 2026",
    status: "Concept Brief Published",
    assumptions:
      "High-humidity coastal urban environment; final material grades and paint DFT values subject to detailed specification.",
    summary:
      "Preliminary material schedule covering structural steel, roof cladding, perforated aluminium panels, composite deck, guardrails, fasteners, drainage, and lighting.",
    sections: [
      {
        heading: "Material Selection Principles",
        body: "Prioritises coastal corrosion durability, repeatable off-site fabrication, replaceable external façade cassettes, wet-weather slip safety, and maintainable drainage/MEP components.",
      },
      {
        heading: "Engineering Qualification",
        body: "No structural steel grades, bolted shear capacities, or vendor warranties are implied at concept stage. Detailed material specifications are authored by the appointed structural and architectural consultants.",
      },
    ],
  },
  {
    id: "doc-station-interface",
    category: "Station Interface",
    docNumber: "VW-ML01-STI-005",
    version: "v0.1 (Draft)",
    issueDate: "Operator Dependent",
    status: "In Engineering Preparation",
    assumptions:
      "Subject to individual Metro rail operator direct-connectivity policy, concourse geometry, and security protocols.",
    summary:
      "Interface framework detailing unpaid concourse transitions, fare-gate separation, seismic joints, overhead security shutters, and CCTV integration.",
  },
  {
    id: "doc-construction-method",
    category: "Construction Methodology",
    docNumber: "VW-ML01-CMT-006",
    version: "v0.1 (Draft)",
    issueDate: "Site Dependent",
    status: "In Engineering Preparation",
    assumptions:
      "Subject to arterial traffic-block permissions, crane outrigger capacity, and appointed EPC contractor erection plan.",
    summary:
      "Modular off-site fabrication workflow, trailer logistics, trial shop assembly, and night-window crane-assisted span erection methodology.",
  },
  {
    id: "doc-inspection-maint",
    category: "Inspection and Maintenance",
    docNumber: "VW-ML01-OAM-007",
    version: "v0.1 (Concept)",
    issueDate: "Dec 2026",
    status: "Concept Brief Published",
    assumptions:
      "Preliminary lifecycle framework aligned with a 50+ year structural design-life aspiration subject to design, inspection, and maintenance.",
    summary:
      "Preventive inspection schedule covering bearings, coatings, drainage flushing, lift AMC, and optional VYOMWAY INSIGHT condition monitoring.",
    sections: [
      {
        heading: "Statutory vs. Digital Monitoring",
        body: "Scheduled physical inspections by qualified structural engineers remain mandatory throughout asset life. Proposed digital telemetry (VYOMWAY INSIGHT) serves solely as a preventive operational aid and never replaces statutory audits.",
      },
      {
        heading: "Key Inspection Zones",
        body: "Elastomeric bearing pads and expansion joints, bolted structural splices, protective steel coatings in coastal air, pre-monsoon gutter/downpipe lines, deck slip-resistance, and passenger lift safety interlocks.",
      },
    ],
  },
  {
    id: "doc-approval-matrix",
    category: "Approval and Compliance Matrix",
    docNumber: "VW-ML01-ACM-008",
    version: "v0.1 (Reference)",
    issueDate: "Dec 2026",
    status: "Concept Brief Published",
    assumptions:
      "Indicative Mumbai / MMR regulatory mapping; exact NOCs vary by jurisdiction, road owner, and metro corridor.",
    summary:
      "Structured overview of Metro rail operator, municipal corporation, road-owning agency, traffic police, fire, and accessibility clearance dependencies.",
    sections: [
      {
        heading: "Primary Institutional Touchpoints",
        body: "1) Metro Rail Authority / Operator (concourse interface & direct connectivity policy); 2) Municipal Corporation & Road-Owning Agency (right-of-way, road clearance, stormwater & tree NOCs); 3) Traffic Police (construction staging & night crane blocks); 4) Fire & Accessibility review (egress, fire-tender height, barrier-free compliance).",
      },
      {
        heading: "Independence Statement",
        body: "VYOMWAY does not hold pre-approval, certification, or endorsement from MMRDA, MMMOCL, MMRC, BMC, or any public authority. All statutory submissions are prepared and filed on a project-specific basis.",
      },
    ],
  },
];

export interface WorkflowStep {
  code: string;
  title: string;
  vyomwayRole: string;
  externalRole: string;
  activities: string[];
  inputs: string[];
  deliverables: string[];
  dependencies: string[];
}

export const IMPLEMENTATION_WORKFLOW: WorkflowStep[] = [
  {
    code: "01",
    title: "Site Survey",
    vyomwayRole: "Coordinates scope, site walkthrough, and pedestrian observation.",
    externalRole: "Licensed land surveyors, GPR utility mappers, and geotechnical labs.",
    activities: [
      "Topographic & Total Station survey of road, footpath, and podium levels",
      "Underground utility detection (power, water, sewer, telecom)",
      "Preliminary geotechnical soil & borehole investigation",
    ],
    inputs: [
      "Property boundary / DP remarks and existing building drawings",
      "Station concourse datum and public right-of-way limits",
    ],
    deliverables: [
      "Verified topographic survey & utility corridor map",
      "Site constraints register and preliminary borehole log",
    ],
    dependencies: [
      "Site access permissions from property owner and road authorities",
    ],
  },
  {
    code: "02",
    title: "Connectivity Feasibility",
    vyomwayRole: "Leads alternatives assessment and owner-side feasibility framing.",
    externalRole: "Traffic planners and property development teams.",
    activities: [
      "Compare at-grade upgrades, covered links, and elevated MetroLink options objectively",
      "Assess pedestrian catchment, crossing barriers, and vertical access demand",
      "Establish high-level capital, O&M, and approval-pathway realism",
    ],
    inputs: [
      "Site survey outputs and observed pedestrian flow patterns",
      "Development occupancy profile and nearest Metro station layout",
    ],
    deliverables: [
      "Connectivity Alternatives & Feasibility Report",
      "Go / No-Go recommendation before committing detailed design spend",
    ],
    dependencies: [
      "Developer / stakeholder alignment on functional scope and funding model",
    ],
  },
  {
    code: "03",
    title: "Concept Engineering",
    vyomwayRole: "Coordinates architectural concept, ML-01 adaptation, and design brief.",
    externalRole: "Appointed architects and licensed structural engineering consultants.",
    activities: [
      "Adapt ML-01 alignment, span arrangement (Option A vs. B), and vertical access cores",
      "Develop General Arrangement drawings, station/podium interface concepts, and preliminary material schedule",
      "Prepare technical presentation pack for preliminary agency consultations",
    ],
    inputs: [
      "Approved feasibility direction and exact site datum geometry",
      "Applicable Metro operator direct-connectivity guidelines",
    ],
    deliverables: [
      "Site-specific Concept Design Report & General Arrangement drawings",
      "Preliminary engineering brief for statutory consultation",
    ],
    dependencies: [
      "Clearance of major geometric and utility clashes from Stage 01",
    ],
  },
  {
    code: "04",
    title: "Authority Coordination",
    vyomwayRole: "Supports submission structuring, technical coordination, and tracking.",
    externalRole: "Metro rail authority, municipal corporation (e.g. BMC), road agency, traffic police, and licensed liaison architects.",
    activities: [
      "Submit conceptual alignment and interface drawings for in-principle review",
      "Coordinate structural isolation, security shutter, and fare-gate boundary conditions",
      "Address comments on vertical road clearance, tree protection, and right-of-way terms",
    ],
    inputs: [
      "Concept GA drawings, land/easement records, and formal developer application",
    ],
    deliverables: [
      "In-principle technical observations and statutory NOC roadmap",
      "Agreed station and right-of-way interface conditions",
    ],
    dependencies: [
      "Formal review timelines and policy terms of governing public authorities",
    ],
  },
  {
    code: "05",
    title: "Detailed Design",
    vyomwayRole: "Owner-side design coordination and constructability / lifecycle review.",
    externalRole: "Licensed structural engineers, independent proof-checking consultant, MEP & facade specialists.",
    activities: [
      "Full structural analysis (dead, live, wind, seismic, pedestrian vibration) to applicable IRC/IS codes",
      "Foundation design, connection detailing, drainage hydraulics, lift/MEP, and lighting engineering",
      "Independent third-party proof checking and Good-for-Construction (GFC) drawing sign-off",
    ],
    inputs: [
      "Final geotechnical report and authority NOC conditions",
    ],
    deliverables: [
      "Proof-checked GFC structural, architectural, and MEP drawings",
      "Verified Bill of Quantities (BoQ) and Technical Specifications",
    ],
    dependencies: [
      "Appointment of licensed structural consultant and independent proof checker",
    ],
  },
  {
    code: "06",
    title: "Procurement and Fabrication",
    vyomwayRole: "Assists tender structuring, technical bid evaluation, and shop QA coordination.",
    externalRole: "Appointed civil/bridge EPC contractor, certified steel fabricator, and third-party QA/NDT agencies.",
    activities: [
      "EPC tender preparation, contractor qualification, and shop-drawing approval",
      "Off-site fabrication of modular steel spans, curved roof frames, and facade cassettes",
      "Weld NDT inspection, coating DFT checks, and factory trial fit-up",
    ],
    inputs: [
      "GFC drawings, technical specifications, and executed EPC contract",
    ],
    deliverables: [
      "QA-cleared prefabricated structural modules ready for dispatch",
      "Mill test certificates, NDT reports, and coating inspection logs",
    ],
    dependencies: [
      "Release of fabrication shop drawings and material procurement lead times",
    ],
  },
  {
    code: "07",
    title: "Site Installation",
    vyomwayRole: "Coordinates project-side schedule alignment and stakeholder interface.",
    externalRole: "Appointed EPC contractor, crane/rigging specialists, site safety engineer, and traffic police.",
    activities: [
      "Execute site-cast RCC foundations, pier columns, and elastomeric bearing seats",
      "Transport prefabricated modules and conduct bolted crane-assisted erection in permitted windows",
      "Install composite deck finish, perforated facade, glazing, lift/stair cores, lighting, and station tie-in",
    ],
    inputs: [
      "Traffic-police night-block permissions and approved lifting/rigging plan",
    ],
    deliverables: [
      "Erected bridge superstructure, vertical access cores, and finished interfaces",
      "Site safety and erection QA sign-off records",
    ],
    dependencies: [
      "Completed foundation curing and statutory traffic-block clearances",
    ],
  },
  {
    code: "08",
    title: "Testing and Handover",
    vyomwayRole: "Coordinates handover dossier, O&M framework, and optional monitoring onboarding.",
    externalRole: "Independent safety auditor, licensed structural engineer, lift inspector, and facility operator.",
    activities: [
      "Structural inspection / load verification as specified by the structural engineer",
      "Statutory lift inspection, electrical safety testing, CCTV, and emergency lighting commissioning",
      "Handover of as-built drawings, O&M manual, and periodic inspection schedule",
    ],
    inputs: [
      "Completed installation snag closure and statutory commissioning certificates",
    ],
    deliverables: [
      "As-Built Engineering Dossier and Lifecycle Inspection & Maintenance Manual",
      "Formal completion / opening clearances from relevant authorities",
    ],
    dependencies: [
      "Final statutory inspections and designated O&M operator readiness",
    ],
  },
];

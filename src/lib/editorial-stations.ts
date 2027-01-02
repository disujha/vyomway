import type {
  PublicStation,
  PublicStationStatus,
  SourceAttribution,
} from "@/lib/public-api/schemas";

/**
 * A. Station Status (verified public transit status — NEVER mixed with assessment status)
 */
export type AtlasStationStatus =
  | "Operational"
  | "Under construction"
  | "Planned / approved";

/**
 * B. Connectivity Assessment Status (VyomWay screening stage — NEVER implies government approval)
 */
export type ConnectivityAssessmentStatus =
  | "Desktop screening"
  | "Field observation"
  | "Preliminary assessment"
  | "Authority reviewed"
  | "Approved / delivered";

/**
 * Backwards-compatible alias
 */
export type PublicAssessmentStatus = ConnectivityAssessmentStatus;

/**
 * Explicit evidence classification label differentiating verified public
 * transport data, desktop observations, field observations, assumptions,
 * and preliminary concepts.
 */
export type EvidenceClass =
  | "Verified public transport data"
  | "Desktop observation"
  | "Field observation"
  | "Assumption"
  | "Preliminary concept";

export interface StationObservation {
  title: string;
  detail: string;
  evidenceClass: EvidenceClass;
}

export interface ConceptualIntervention {
  title: string;
  detail: string;
  evidenceClass: "Preliminary concept";
}

/**
 * Structured schema for recording station-specific urban impact & feeder-access
 * observations as site studies progress. Numeric estimates remain `null` until
 * supported by observed field data — never invented.
 */
export interface StationUrbanImpactAssessment {
  existingFeederVehiclePatterns: string;
  pedestrianDemand: string;
  peakHourAccessConditions: string;
  estimatedShortVehicleTripsShifted: string | null;
  observedTrafficAndPedestrianData: string;
  assumptionsAndConfidenceLevel: string;
  confidenceTier: "Unassessed" | "Preliminary observation" | "Survey-backed";
}

export interface EditorialStationRecord {
  /** Founder publication switch: set false to withhold from public website */
  published: boolean;
  /** Display order in the Atlas and Homepage Showcase */
  showcaseOrder: number;
  /** Traceability link to internal VyomWay_UCI corridor ID */
  uciCorridorId: string;
  slug: string;
  /** Display name (may match official name or corridor pairing) */
  stationName: string;
  /** Official metro authority station designation(s) */
  officialStationName: string;
  shortName: string;
  metroLine: string;
  lineBadge: string;
  lineAccent: string;
  locality: string;
  regionId: string;
  regionName: string;
  transitOperator: string;
  mode: "metro" | "interchange";
  /** Verified transit operational status (PublicStation contract) */
  operationalStatus: PublicStationStatus;
  /** Explicit Station Status classification */
  stationStatus: AtlasStationStatus;
  /** Explicit VyomWay Connectivity Assessment Status — strictly separate from Station Status */
  connectivityAssessmentStatus: ConnectivityAssessmentStatus;
  /** Legacy alias kept in sync */
  publicAssessmentStatus: ConnectivityAssessmentStatus;
  coordinates: { lat: number; lng: number };
  /** Relevant surrounding development clusters (residential, commercial, institutional) */
  surroundingDevelopmentClusters: string[];
  /** Explicit checklist of items pending on-site field verification */
  itemsPendingFieldVerification: string[];
  /** Short editorial observation shown on station cards (strictly non-fabricated) */
  cardObservation: string;
  /** Structured station-card intelligence (strictly evidence-grounded) */
  currentAccessSituation: string;
  connectivityIssueAssessed: string;
  whoCouldBenefit: string;
  interventionWorthExploring: string;
  /** Concise locality introduction grounded in verified corridor context */
  localityIntro: string;
  /** Verified transit operational status evidence */
  statusEvidence: string;
  /** Verified existing access summary — never marks unverified connections as verified */
  existingAccessSummary: string;
  existingAccessEvidence: EvidenceClass;
  /** Clearly labelled connectivity observations */
  observations: StationObservation[];
  /** Named arterial / geographic context */
  arterialContext: string[];
  /** Preliminary conceptual intervention families — never presented as approved */
  possibleInterventions: ConceptualIntervention[];
  /** Potential outcomes strictly framed as unverified until station-specific assessment */
  potentialConnectionBenefits: string[];
  /** Structured assessment readiness record for feeder-vehicle & pedestrian studies */
  urbanImpactAssessment: StationUrbanImpactAssessment;
  /** Curated illustrative/editorial visual path (labelled clearly in UI) */
  editorialVisualSrc: string;
  editorialVisualCaption: string;
  editorialVisualIsConceptual: boolean;
  lastReviewedAt: string;
  sources: SourceAttribution[];
  disclaimer: string;
}

export function normalizeAtlasStationStatus(
  status: PublicStationStatus
): AtlasStationStatus {
  if (status === "Operational") return "Operational";
  if (status === "Under construction") return "Under construction";
  return "Planned / approved";
}

const STANDARD_SOURCES: SourceAttribution[] = [
  {
    title: "Mumbai Metropolitan Region Metro Corridor & Station Status References",
    publisher: "MMRDA / MMMOCL / MMRC / MMOPL Public Transit Notices",
    date: "2027-01",
  },
  {
    title: "OpenStreetMap Geospatial Base Layer",
    publisher: "OpenStreetMap Contributors",
    licence: "ODbL 1.0",
    url: "https://www.openstreetmap.org/copyright",
  },
];

const STANDARD_DISCLAIMER =
  "Station profile compiled from verified public transport references and VyomWay preliminary screening. Station operational status is tracked separately from VyomWay's connectivity assessment stage. Inclusion in the Connectivity Atlas does not imply technical feasibility, commercial viability, landowner consent, or government authority approval. Existing connections are not marked as verified unless supported by appropriate evidence.";

const DEFAULT_POTENTIAL_BENEFITS = [
  "More direct pedestrian access between station entries and surrounding developments or housing societies.",
  "Less dependence on short feeder-vehicle trips where safe walking routes are practical.",
  "Reduced walking detours across multi-lane arterial corridors.",
  "Improved pedestrian safety, monsoon weather protection, and step-free station approaches.",
  "Better integration between surrounding developments, communities, and the Metro network.",
];

/**
 * Founder-Controlled Editorial Station Catalog
 * ============================================
 * Station names, metro lines, operators, and operational status verified against
 * official Mumbai Metropolitan Region transit references as of January 2027.
 */
export const EDITORIAL_MUMBAI_STATIONS: EditorialStationRecord[] = [
  {
    published: true,
    showcaseOrder: 1,
    uciCorridorId: "corr-kashigaon-metro",
    slug: "kashigaon-metro",
    stationName: "Kashigaon Metro",
    officialStationName: "Kashigaon (Mumbai Metro Line 9)",
    shortName: "Kashigaon",
    metroLine: "Mumbai Metro Line 9 (Red Line Extension)",
    lineBadge: "Metro Line 9",
    lineAccent: "#C83E37",
    locality: "Kashigaon, Mira Road – Bhayandar",
    regionId: "mmr-mira-bhayandar",
    regionName: "Mira Road – Bhayandar",
    transitOperator: "MMRDA / Maha Mumbai Metro (MMMOCL)",
    mode: "metro",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.27767, lng: 72.88024 },
    surroundingDevelopmentClusters: [
      "High-density residential housing societies bordering Kashigaon and Mira-Bhayandar Road",
      "Multi-tower residential townships along the Western Express Highway approach",
      "Local neighbourhood retail frontages and arterial feeder bus/auto corridors",
    ],
    itemsPendingFieldVerification: [
      "Exact entry/exit gate footprints, stair/lift operational positions, and footpath continuity",
      "Peak-hour arterial crossing volumes and signal timing along Mira-Bhayandar Road",
      "Right-of-way setbacks, utility corridors, and candidate landing footprints on adjacent plots",
      "Direct society committee and neighbouring developer interest verification",
    ],
    cardObservation:
      "Desktop screening of pedestrian connections between the operational Line 9 station precinct and surrounding residential clusters along Mira-Bhayandar Road.",
    currentAccessSituation:
      "Operational Line 9 station along an arterial corridor with road-side feeder access; entry gate footpaths await field verification.",
    connectivityIssueAssessed:
      "Arterial crossing friction and walking continuity between surrounding housing societies and station gates.",
    whoCouldBenefit:
      "Surrounding residential societies, neighbouring developments, and daily Line 9 / Line 7 commuters.",
    interventionWorthExploring:
      "Upgraded footpaths and signalised crossings; covered walkway or grade-separated FOB subject to site feasibility.",
    localityIntro:
      "Located on Mumbai Metro Line 9 (through-running with Metro Line 7 toward Andheri East), Kashigaon serves dense residential neighbourhoods bordering Western Express Highway and Mira-Bhayandar Road.",
    statusEvidence:
      "MMRDA Line 9 Phase 1 (Dahisar East to Kashigaon, 4 stations) operational since April 2026; through-running with Metro Line 7.",
    existingAccessSummary:
      "Station operational status and alignment are verified from public transit references. Exact entry/exit gate footprints, footpath continuity, and crossing geometry have not yet been field-audited and are not marked as verified connections.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Arterial corridor interface",
        detail:
          "Desktop geospatial review indicates the elevated station sits along a busy arterial spine dividing residential neighbourhoods on both sides of the corridor.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "Last-mile footpath and crossing continuity",
        detail:
          "Pedestrian access routes from surrounding housing societies to station entries are assumed to experience crossing friction and weather exposure until confirmed by on-ground audit.",
        evidenceClass: "Assumption",
      },
    ],
    arterialContext: ["Mira-Bhayandar Road", "Western Express Highway approach"],
    possibleInterventions: [
      {
        title: "At-grade footpath and crossing improvements",
        detail:
          "Continuous shaded walkways, tactile paving, and safer signalised pedestrian crossings linking residential side streets to station entries.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Shared covered walkway or grade-separated FOB",
        detail:
          "Weather-protected elevated or covered pedestrian connection evaluated only where arterial traffic volumes, beneficiary participation, and site geometry justify structural intervention.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Desktop screening notes road-side auto-rickshaw and private drop-off activity along Mira-Bhayandar Road approaches; structured field counts pending.",
      pedestrianDemand:
        "Growing daily commuter demand following Line 9 Phase 1 opening; formal peak pedestrian counts required.",
      peakHourAccessConditions:
        "Morning and evening peak access along arterial carriageways requires on-site observation.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Baseline field survey not yet conducted. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — no site-verified mode-shift estimates.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/hero-mumbai-metro.webp",
    editorialVisualCaption:
      "Illustrative Mumbai Metro neighbourhood context — not a site photograph of a completed VyomWay project.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 2,
    uciCorridorId: "corr-andheri-chakala-seepz",
    slug: "andheri-east-chakala-seepz",
    stationName: "Chakala (J.B. Nagar) / SEEPZ",
    officialStationName: "Chakala (J.B. Nagar) [Line 1] & SEEPZ [Line 3]",
    shortName: "Chakala / SEEPZ",
    metroLine: "Mumbai Metro Line 1 (Blue Line) & Line 3 (Aqua Line)",
    lineBadge: "Line 1 · Line 3",
    lineAccent: "#0879B9",
    locality: "Andheri East / MIDC – SEEPZ",
    regionId: "mmr-andheri-jogeshwari-vikhroli",
    regionName: "Andheri East – Marol – SEEPZ",
    transitOperator: "MMOPL (Line 1) & MMRC (Line 3)",
    mode: "interchange",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.1188, lng: 72.871 },
    surroundingDevelopmentClusters: [
      "SEEPZ Special Economic Zone and adjoining IT/office campuses",
      "MIDC Andheri East commercial towers and business parks",
      "J.B. Nagar and Chakala residential societies and commercial frontages",
    ],
    itemsPendingFieldVerification: [
      "Peak-hour weekday pedestrian counts between station exits and MIDC/SEEPZ gates",
      "Footpath clear widths, kerbside drop-off bottlenecks, and monsoon waterlogging points",
      "Property boundary interface options with adjacent commercial building owners",
      "Underground utility mapping and municipal/metro right-of-way constraints",
    ],
    cardObservation:
      "Desktop screening of workplace-to-station pedestrian routes across the high-density Andheri East, MIDC, and SEEPZ employment district.",
    currentAccessSituation:
      "Operational Line 1 and Line 3 stations serving dense MIDC / SEEPZ office blocks via busy mixed-traffic streets.",
    connectivityIssueAssessed:
      "Peak-hour footpath capacity, kerbside drop-off friction, and sun/monsoon exposure between exits and offices.",
    whoCouldBenefit:
      "Office employees, commercial building owners, business-park occupiers, and local residents.",
    interventionWorthExploring:
      "Covered walkways, upgraded streetscape routes, or direct building-integrated commercial links where feasible.",
    localityIntro:
      "One of Mumbai's densest commercial and industrial employment corridors, served by operational elevated Metro Line 1 and underground Metro Line 3 (Aqua Line), generating concentrated weekday office footfall.",
    statusEvidence:
      "Metro Line 1 operational since June 2014 (MMOPL); Metro Line 3 (Aqua Line, full 33.5 km corridor including SEEPZ) operational since October 8, 2025 (MMRC).",
    existingAccessSummary:
      "Both Line 1 and Line 3 stations are operational with public road and bus feeder access along Andheri-Kurla Road and MIDC roads. Building-to-exit walking continuity has not been field-verified.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Commercial precinct dispersal pressure",
        detail:
          "Desktop corridor analysis indicates concentrated weekday commuter volumes dispersing from Metro exits into surrounding MIDC and SEEPZ office campuses across mixed-traffic streets.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "All-weather commuter route continuity",
        detail:
          "Shaded streetscapes, covered walkways, or direct building interfaces are assumed to address heat and monsoon exposure, pending field audit and owner engagement.",
        evidenceClass: "Assumption",
      },
    ],
    arterialContext: [
      "Western Express Highway",
      "Andheri-Kurla Road",
      "MIDC Central Road",
    ],
    possibleInterventions: [
      {
        title: "Covered pedestrian walkways to commercial lobbies",
        detail:
          "Continuous weather-sheltered footpaths connecting station exits to adjacent commercial campuses.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Direct development-to-station interface",
        detail:
          "Shared or direct pedestrian links evaluated with participating commercial property owners subject to structural and statutory feasibility.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Heavy weekday auto-rickshaw, cab, and office-shuttle drop-off circulation around station gates; field counts pending.",
      pedestrianDemand:
        "Concentrated weekday office arrival and departure peaks across MIDC and SEEPZ.",
      peakHourAccessConditions:
        "Mixed pedestrian and kerbside drop-off pressure during morning/evening office peaks; field timing required.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Formal station-gate pedestrian and kerbside counts not yet recorded. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — field audit required before quantifying shift potential.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/connectivity-possibilities.webp",
    editorialVisualCaption:
      "Conceptual architectural visualisation of a Metro-to-development connection — subject to site survey and approvals.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 3,
    uciCorridorId: "corr-powai-jvlr",
    slug: "powai-lake-iit-powai",
    stationName: "IIT Powai / Powai Lake",
    officialStationName: "IIT Powai & Powai Lake (Mumbai Metro Line 6)",
    shortName: "Powai / JVLR",
    metroLine: "Mumbai Metro Line 6 (Pink Line)",
    lineBadge: "Metro Line 6",
    lineAccent: "#C24A82",
    locality: "Powai / JVLR",
    regionId: "mmr-powai-kanjurmarg-vikhroli",
    regionName: "Powai – Kanjurmarg – Vikhroli",
    transitOperator: "MMRDA (Mumbai Metro Line 6)",
    mode: "metro",
    operationalStatus: "Under construction",
    stationStatus: "Under construction",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.120008, lng: 72.905969 },
    surroundingDevelopmentClusters: [
      "IIT Bombay institutional campus along the northern flank of JVLR",
      "Powai residential townships and high-rise housing clusters south of JVLR",
      "Hiranandani / Powai commercial office parks and institutional developments",
    ],
    itemsPendingFieldVerification: [
      "Finalised station entry/exit stair, lift, and concourse tie-in levels once civil works complete",
      "Post-construction JVLR carriageway geometry, pedestrian signal spacing, and median availability",
      "Campus and residential township boundary access points along Adi Shankaracharya Marg",
      "MMRDA Line 6 station interface norms and right-of-way clearances",
    ],
    cardObservation:
      "Pre-commissioning desktop screening along Jogeshwari–Vikhroli Link Road (JVLR) ahead of Metro Line 6 commissioning near residential and institutional precincts.",
    currentAccessSituation:
      "Elevated Line 6 viaduct under construction along high-speed Jogeshwari–Vikhroli Link Road (JVLR).",
    connectivityIssueAssessed:
      "Highway severance separating institutional, residential, and office catchments on opposite sides of JVLR.",
    whoCouldBenefit:
      "Powai residential communities, institutional campus commuters, and adjacent office districts.",
    interventionWorthExploring:
      "Pre-commissioning FOB / grade-separated crossings and coordinated safe street-level feeder access.",
    localityIntro:
      "Elevated Metro Line 6 runs along Jogeshwari–Vikhroli Link Road (JVLR), bordering dense residential townships, institutional campuses, and commercial office districts across Powai.",
    statusEvidence:
      "MMRDA Mumbai Metro Line 6 (Swami Samarth Nagar – Vikhroli) civil viaduct works advanced; under construction with phased commissioning targeted in 2027–2028 (not yet operational).",
    existingAccessSummary:
      "Station structures along JVLR are currently under construction. Pedestrian access planning ahead of commissioning supports early dialogue with neighbouring stakeholders; no pedestrian links are verified yet.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "High-speed arterial road separation",
        detail:
          "Desktop corridor analysis shows Jogeshwari–Vikhroli Link Road (JVLR) acts as a major vehicular divider between institutional and residential catchments on opposite sides of the elevated viaduct.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "Pre-commissioning integration opportunity",
        detail:
          "Early coordination before station opening is assumed to reduce retrofit complexity for shared pedestrian crossings and streetscape landings, subject to MMRDA engineering review.",
        evidenceClass: "Assumption",
      },
    ],
    arterialContext: [
      "Jogeshwari–Vikhroli Link Road (JVLR)",
      "Adi Shankaracharya Marg",
      "Saki Vihar Road",
    ],
    possibleInterventions: [
      {
        title: "Grade-separated pedestrian crossing or FOB integration",
        detail:
          "Safe crossing infrastructure integrated with station concourse levels where JVLR traffic prevents safe at-grade movement.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Accessible streetscape and feeder interchange",
        detail:
          "Shaded footpaths, safe bus-bay transfers, and barrier-free curb transitions along Adi Shankaracharya Marg.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Station not yet operational; heavy east–west arterial vehicle traffic along JVLR currently dominates corridor movement.",
      pedestrianDemand:
        "Projected post-commissioning demand across residential, institutional, and office catchments; formal modelling pending.",
      peakHourAccessConditions:
        "Construction-stage lane restrictions currently active; post-opening crossing safety requires early design review.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Pre-commissioning corridor; baseline pedestrian survey pending construction reinstatement.",
      assumptionsAndConfidenceLevel:
        "Pre-opening desktop screening only — requires post-reinstatement field survey.",
      confidenceTier: "Unassessed",
    },
    editorialVisualSrc: "/images/redesign/solution-direct-metro-link.webp",
    editorialVisualCaption:
      "Conceptual architectural visualisation of elevated arterial pedestrian connectivity — not an approved project.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 4,
    uciCorridorId: "corr-kapurbawdi-majiwada",
    slug: "kapurbawdi-majiwada-metro",
    stationName: "Kapurbawdi / Majiwada",
    officialStationName: "Kapurbawdi & Majiwada (Mumbai Metro Line 4)",
    shortName: "Kapurbawdi",
    metroLine: "Mumbai Metro Line 4 (Green Line) & Planned Line 5 Interchange",
    lineBadge: "Metro Line 4",
    lineAccent: "#1F7A53",
    locality: "Kapurbawdi – Majiwada, Thane",
    regionId: "mmr-thane-ghodbunder",
    regionName: "Thane – Majiwada – Kapurbawdi",
    transitOperator: "MMRDA (Metro Line 4 / Line 5 Interchange)",
    mode: "metro",
    operationalStatus: "Under construction",
    stationStatus: "Under construction",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.2205, lng: 72.9768 },
    surroundingDevelopmentClusters: [
      "Large multi-tower residential townships along Ghodbunder Road and Balkum",
      "Majiwada and Kapurbawdi mixed-use residential societies and retail malls",
      "Commercial office complexes along Eastern Express Highway approaches",
    ],
    itemsPendingFieldVerification: [
      "Post-trial station entry/exit gate reinstatement and pedestrian landing spaces",
      "Safe pedestrian crossing paths around multi-arm Majiwada / Kapurbawdi flyover ramps",
      "Adjacent township and retail frontage tie-in alignment and utility checks",
      "Post-launch commuter desire-line observation once CMRS-cleared passenger service opens",
    ],
    cardObservation:
      "Desktop screening of interchange pedestrian circulation where Ghodbunder Road meets major residential and retail clusters in Thane.",
    currentAccessSituation:
      "Line 4 northern priority stretch in advanced trial runs / awaiting final safety clearances; framed by multi-arm flyover junctions on Ghodbunder Road.",
    connectivityIssueAssessed:
      "Fragmented surface walking routes across complex flyover ramps separating dense townships from station exits.",
    whoCouldBenefit:
      "Ghodbunder Road housing societies, retail visitors, neighbouring developments, and future Line 4 / 5 interchange commuters.",
    interventionWorthExploring:
      "Coordinated covered walkways and grade-separated junction crossings subject to site audit.",
    localityIntro:
      "Positioned at a pivotal Thane junction linking Ghodbunder Road and the Eastern Express Highway corridor, Kapurbawdi is planned as a major interchange node between Metro Line 4 and Metro Line 5.",
    statusEvidence:
      "MMRDA Metro Line 4 northern Thane stretch has undergone trial runs and awaits final CMRS safety clearances for phased launch in 2027 (not yet open for passenger operations).",
    existingAccessSummary:
      "Station construction, trial preparations, and road-level reinstatement are in progress along the Kapurbawdi–Majiwada corridor. Pedestrian desire lines and exit points require post-reinstatement field verification.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Complex multi-arm arterial junction",
        detail:
          "Desktop geospatial review shows multi-arm flyover ramps and arterial carriageways around Majiwada and Kapurbawdi create discontinuous surface walking paths.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "High-density multi-quadrant township catchment",
        detail:
          "Multiple large residential townships and commercial centres surround the junction, suggesting shared-corridor potential subject to field audit and developer alignment.",
        evidenceClass: "Desktop observation",
      },
    ],
    arterialContext: [
      "Ghodbunder Road",
      "Eastern Express Highway",
      "Majiwada Junction approach",
    ],
    possibleInterventions: [
      {
        title: "Integrated covered walkway network",
        detail:
          "Coordinated weather-protected pedestrian routes linking future station exits to surrounding residential streets.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Grade-separated junction crossing",
        detail:
          "Elevated pedestrian links evaluated where multi-lane flyover junctions restrict safe surface crossings.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "High private-car and auto-rickshaw dependence across Ghodbunder Road junction today; post-Metro baseline pending.",
      pedestrianDemand:
        "Substantial multi-quadrant township catchment expected upon Line 4 launch; formal counts pending.",
      peakHourAccessConditions:
        "Heavy arterial congestion at Majiwada / Kapurbawdi flyover junction during peak hours.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Awaiting station opening and road-level reinstatement for baseline field measurement.",
      assumptionsAndConfidenceLevel:
        "Pre-opening desktop screening only — no numeric traffic-shift claims made.",
      confidenceTier: "Unassessed",
    },
    editorialVisualSrc: "/images/redesign/solution-covered-walkway.webp",
    editorialVisualCaption:
      "Conceptual architectural visualisation of a covered urban walkway — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 5,
    uciCorridorId: "corr-gundavali-weh-metro",
    slug: "gundavali-weh-metro",
    stationName: "Gundavali / Western Express Highway",
    officialStationName: "Gundavali [Line 7] & Western Express Highway [Line 1]",
    shortName: "Gundavali / WEH",
    metroLine: "Mumbai Metro Line 7 (Red Line) & Line 1 (Blue Line)",
    lineBadge: "Line 7 · Line 1",
    lineAccent: "#C83E37",
    locality: "Andheri East / Western Express Highway",
    regionId: "mmr-andheri-jogeshwari-vikhroli",
    regionName: "Andheri East – WEH Corridor",
    transitOperator: "MMMOCL (Line 7) & MMOPL (Line 1)",
    mode: "interchange",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.1157, lng: 72.8565 },
    surroundingDevelopmentClusters: [
      "Grade-A corporate office towers flanking Western Express Highway service roads",
      "Andheri East commercial estates and hospitality frontages",
      "Adjacent residential lanes east and west of Western Express Highway",
    ],
    itemsPendingFieldVerification: [
      "Peak-hour interchange dispersal counts exiting onto WEH service roads",
      "Footpath encroachments, kerbside auto/cab conflict zones, and crossing delays",
      "Adjacent commercial podium elevation alignment and setback widths",
      "MMOPL / MMMOCL station interface boundaries outside the existing Line 1–7 FOB",
    ],
    cardObservation:
      "Desktop screening of pedestrian dispersal from Mumbai's East–West and North–South Metro interchange into adjacent office blocks along Western Express Highway.",
    currentAccessSituation:
      "Operational elevated interchange between Line 7 and Line 1 flanking Western Express Highway service roads.",
    connectivityIssueAssessed:
      "Peak commuter dispersal beyond station gates and East–West severance across Western Express Highway.",
    whoCouldBenefit:
      "Interchange commuters and surrounding Andheri East commercial office developments.",
    interventionWorthExploring:
      "Service-road footpath upgrades and direct commercial podium links where alignment permits.",
    localityIntro:
      "Gundavali is the southern terminus of Metro Line 7 linked via an operational elevated interchange footbridge to Metro Line 1's Western Express Highway station, anchoring a major Andheri East corporate district.",
    statusEvidence:
      "Operational Metro Line 7 terminal (MMMOCL) and Metro Line 1 station (MMOPL) with existing elevated inter-line transfer bridge.",
    existingAccessSummary:
      "An operational elevated interchange connects Gundavali (Line 7) and Western Express Highway (Line 1) per public transit records. Pedestrian conditions radiating beyond station gates into surrounding office blocks require field verification.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "High-volume interchange dispersal",
        detail:
          "Desktop analysis indicates combined East–West and North–South Metro transfers generate concentrated peak-hour pedestrian flows onto Western Express Highway service roads.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "East–West highway barrier",
        detail:
          "Western Express Highway divides surrounding commercial and residential plots along the corridor, creating access detours that require field measurement.",
        evidenceClass: "Desktop observation",
      },
    ],
    arterialContext: ["Western Express Highway", "Andheri-Kurla Road"],
    possibleInterventions: [
      {
        title: "Service-road footpath widening and crossing upgrades",
        detail:
          "Clear, accessible at-grade sidewalks and protected crossings connecting station exits to nearby commercial entrances.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Direct commercial podium integration",
        detail:
          "Preliminary feasibility exploration with adjoining commercial properties where geometric alignment permits.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Intense kerbside auto-rickshaw and ride-hailing pick-up/drop-off along WEH service roads; quantitative counts pending.",
      pedestrianDemand:
        "High-volume daily interchange dispersal between Line 1 and Line 7; formal gate counts required.",
      peakHourAccessConditions:
        "Concentrated weekday peak pedestrian spillover onto service-road carriageways.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Formal kerbside and pedestrian survey not yet conducted. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — field audit required prior to modelling.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/pedestrian-journey-mumbai.webp",
    editorialVisualCaption:
      "Illustrative documentary view of pedestrian movement toward an elevated Mumbai Metro corridor.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 6,
    uciCorridorId: "corr-malad-mindspace-metro",
    slug: "malad-west-bangur-nagar",
    stationName: "Bangur Nagar (Malad West)",
    officialStationName: "Bangur Nagar (Mumbai Metro Line 2A)",
    shortName: "Bangur Nagar",
    metroLine: "Mumbai Metro Line 2A (Yellow Line)",
    lineBadge: "Metro Line 2A",
    lineAccent: "#D49B1A",
    locality: "Bangur Nagar / New Link Road, Malad West",
    regionId: "mmr-goregaon-malad",
    regionName: "Goregaon – Malad West",
    transitOperator: "MMMOCL (Mumbai Metro Line 2A)",
    mode: "metro",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.1802, lng: 72.8364 },
    surroundingDevelopmentClusters: [
      "Mindspace Malad IT parks and Grade-A commercial office campuses",
      "Inorbit / Link Road retail destinations and mixed-use towers",
      "Bangur Nagar residential housing societies east of New Link Road",
    ],
    itemsPendingFieldVerification: [
      "Peak weekday office-commuter and weekend retail pedestrian crossing counts on New Link Road",
      "Existing footpath surface condition, shading, and drainage along Chincholi Bunder Road",
      "Campus entry gates and potential shared frontage alignment with commercial parks",
      "Station concourse exit capacity and lift availability observations",
    ],
    cardObservation:
      "Desktop screening of peak-hour pedestrian routes between Metro Line 2A along New Link Road and surrounding corporate, retail, and residential zones.",
    currentAccessSituation:
      "Operational elevated Line 2A corridor bordering major IT parks, retail centres, and residential lanes along New Link Road.",
    connectivityIssueAssessed:
      "Crossing friction along New Link Road and exposed walking routes between station exits and corporate campuses.",
    whoCouldBenefit:
      "IT-park employees, retail visitors, and nearby Malad West housing societies.",
    interventionWorthExploring:
      "Shaded footpaths, safer Link Road crossings, and covered or shared campus walkways.",
    localityIntro:
      "Running along New Link Road in Malad West, the operational Line 2A corridor sits beside a major concentration of IT parks, retail destinations, and residential neighbourhoods.",
    statusEvidence:
      "Operational Mumbai Metro Line 2A (Yellow Line, Dahisar East – Andheri West) managed by MMMOCL.",
    existingAccessSummary:
      "Operational elevated station infrastructure along New Link Road per public transit references. Site-level pedestrian crossing volumes, kerbside congestion, and sheltered walkway continuity await field verification.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Dual office and retail peak commuter flow",
        detail:
          "Desktop corridor review notes weekday IT-park footfall and weekend retail footfall share New Link Road frontages with heavy arterial traffic.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "Sheltered last-mile corridor potential",
        detail:
          "Continuous shaded walkways or structured links are assumed to improve station-to-campus comfort, subject to on-site audit and owner participation.",
        evidenceClass: "Assumption",
      },
    ],
    arterialContext: ["New Link Road", "Chincholi Bunder Road"],
    possibleInterventions: [
      {
        title: "Better pedestrian streets and crossings",
        detail:
          "Widened, obstacle-free footpaths, shaded trees, and safer pedestrian signals along Link Road approaches.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Covered walkways or elevated commercial tie-ins",
        detail:
          "Evaluated on a site-by-site basis with participating commercial campuses and statutory agencies.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Frequent short auto-rickshaw and shuttle trips between Link Road stations and adjacent business/retail entries; counts pending.",
      pedestrianDemand:
        "Dual weekday corporate and weekend retail demand along New Link Road.",
      peakHourAccessConditions:
        "Kerbside pick-up queues and signalised junction delays during office dispersal hours.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Baseline pedestrian and kerbside counts pending field assessment.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — further site assessment required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/solution-better-streets.webp",
    editorialVisualCaption:
      "Conceptual architectural illustration of an upgraded shaded urban pedestrian street.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 7,
    uciCorridorId: "corr-bkc-kurla",
    slug: "bkc-metro",
    stationName: "BKC Metro",
    officialStationName: "BKC (Mumbai Metro Line 3) & Planned Line 2B Interface",
    shortName: "BKC",
    metroLine: "Mumbai Metro Line 3 (Aqua Line) & Line 2B (Under Construction)",
    lineBadge: "Metro Line 3",
    lineAccent: "#0879B9",
    locality: "Bandra Kurla Complex",
    regionId: "mmr-bkc-bandra-kurla",
    regionName: "BKC – Bandra – Kurla",
    transitOperator: "MMRC (Line 3) & MMRDA (Line 2B)",
    mode: "interchange",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.0653, lng: 72.8715 },
    surroundingDevelopmentClusters: [
      "BKC G-Block and E-Block financial headquarters and corporate towers",
      "Exhibition, cultural, and hospitality institutions within BKC",
      "Adjacent Kurla and Bandra East residential/commercial fringes across Mithi River",
    ],
    itemsPendingFieldVerification: [
      "Block-by-block walking time and solar/monsoon exposure mapping from each Line 3 exit",
      "Internal BKC drop-off bay conflicts and pedestrian signal wait times",
      "Setback frontage availability for continuous shaded canopies across corporate plots",
      "Future interchange geometry with under-construction Metro Line 2B",
    ],
    cardObservation:
      "Desktop screening of shaded pedestrian connections between operational Aqua Line exits and major commercial blocks across Bandra Kurla Complex.",
    currentAccessSituation:
      "Operational underground Aqua Line exits surrounded by large corporate blocks and wide internal avenues.",
    connectivityIssueAssessed:
      "Long sun- and monsoon-exposed walks across wide commercial plots and reliance on short internal auto/cab rides.",
    whoCouldBenefit:
      "Financial-district employees, corporate visitors, and commercial building owners.",
    interventionWorthExploring:
      "Continuous shaded pedestrian promenades, covered frontages, and direct block access links.",
    localityIntro:
      "Bandra Kurla Complex anchors Mumbai's premier financial and corporate district, served by operational underground Metro Line 3 and adjacent to under-construction Metro Line 2B.",
    statusEvidence:
      "MMRC Metro Line 3 BKC station operational since October 2024 (full Aqua Line operational since October 8, 2025); MMRDA Metro Line 2B under construction.",
    existingAccessSummary:
      "Underground Line 3 station entries are operational within BKC per MMRC public records. Walking continuity and weather protection across wide commercial blocks require block-level field verification.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Wide commercial block geometry",
        detail:
          "Desktop layout analysis shows large corporate plots and wide internal avenues produce long, sun-exposed walks between underground Metro exits and building lobbies.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "Inter-precinct barriers",
        detail:
          "The Mithi River and arterial approaches separate BKC from adjacent Kurla and Bandra East neighbourhoods; precinct-edge links require field verification.",
        evidenceClass: "Desktop observation",
      },
    ],
    arterialContext: ["BKC Main Avenue", "Mithi River corridor", "LBS Marg approach"],
    possibleInterventions: [
      {
        title: "Continuous shaded pedestrian promenades",
        detail:
          "Canopy-covered at-grade walkways and improved street crossings linking Metro exits across commercial blocks.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Direct commercial development access links",
        detail:
          "Site-specific pedestrian connections coordinated with commercial owners and planning authorities.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "High reliance on internal shared autos, taxis, and private drop-offs for short station-to-office transfers; counts pending.",
      pedestrianDemand:
        "High weekday corporate commuter volume across BKC commercial blocks.",
      peakHourAccessConditions:
        "Heavy peak drop-off pressure along BKC avenues and exposed daytime walking conditions.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Block-level walking and drop-off audit not yet conducted. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — site-specific study required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/connectivity-possibilities.webp",
    editorialVisualCaption:
      "Conceptual architectural visualisation of Metro-to-commercial pedestrian integration — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 8,
    uciCorridorId: "corr-worli-metro",
    slug: "worli-metro",
    stationName: "Worli Metro",
    officialStationName: "Worli (Mumbai Metro Line 3 — Aqua Line)",
    shortName: "Worli",
    metroLine: "Mumbai Metro Line 3 (Aqua Line)",
    lineBadge: "Metro Line 3",
    lineAccent: "#0879B9",
    locality: "Worli / Dr. Annie Besant Road",
    regionId: "mmr-lower-parel-worli-prabhadevi",
    regionName: "Lower Parel – Worli – Prabhadevi",
    transitOperator: "MMRC (Mumbai Metro Line 3)",
    mode: "metro",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.0085, lng: 72.818 },
    surroundingDevelopmentClusters: [
      "High-rise residential towers along Dr. Annie Besant Road and Worli Naka",
      "Commercial office complexes extending toward Lower Parel and Prabhadevi",
      "Civic, retail, and institutional frontages along arterial approaches",
    ],
    itemsPendingFieldVerification: [
      "Street-level footpath widths, kerb ramps, and surface crossing safety at each exit plaza",
      "Peak pedestrian movement patterns toward Lower Parel and Worli Naka office clusters",
      "Tree canopy, utility boxes, and setback feasibility for shaded streetscape improvements",
      "Interest from surrounding residential societies and commercial building managements",
    ],
    cardObservation:
      "Desktop screening of street-level pedestrian continuity between operational underground Aqua Line exits and high-rise residential and office towers along Dr. Annie Besant Road.",
    currentAccessSituation:
      "Operational underground Aqua Line exits along Dr. Annie Besant Road near high-rise residential and commercial towers.",
    connectivityIssueAssessed:
      "Street-level footpath continuity, safe surface crossings, and accessible walking links to adjacent towers.",
    whoCouldBenefit:
      "Worli residents, office commuters, and nearby Lower Parel visitors.",
    interventionWorthExploring:
      "Accessible streetscape upgrades, level crossings, and covered frontage walkways.",
    localityIntro:
      "An operational underground Metro Line 3 station positioned along Dr. Annie Besant Road, serving dense high-rise residential towers, corporate offices, and nearby Lower Parel commercial precincts.",
    statusEvidence:
      "MMRC Metro Line 3 (Worli station operational since May 2025; full Aqua Line corridor operational since October 8, 2025).",
    existingAccessSummary:
      "Underground station entries are operational along Dr. Annie Besant Road per MMRC public records. Detailed street-level accessibility, footpath width, and crossing audits around adjacent residential and office blocks are pending field verification.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "Mixed residential and commercial towers",
        detail:
          "Desktop mapping shows high-density residential and office towers within short radial distance of station exits across busy arterial carriageways.",
        evidenceClass: "Desktop observation",
      },
      {
        title: "Street-first improvement priority",
        detail:
          "Underground station contexts are assumed to benefit first from safer surface crossings, barrier-free footpaths, and shaded streetscapes, subject to field verification.",
        evidenceClass: "Assumption",
      },
    ],
    arterialContext: ["Dr. Annie Besant Road", "Worli Naka approach"],
    possibleInterventions: [
      {
        title: "At-grade street and crossing upgrades",
        detail:
          "Barrier-free sidewalks, level pedestrian crossings, and clear wayfinding from underground exit plazas.",
        evidenceClass: "Preliminary concept",
      },
      {
        title: "Covered neighbourhood walkways",
        detail:
          "Weather-protected ground-level corridors integrated cleanly with private frontage setbacks where feasible.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Frequent short taxi and private-car drop-offs along Dr. Annie Besant Road; baseline survey pending.",
      pedestrianDemand:
        "Growing residential and commercial footfall since Line 3 full opening.",
      peakHourAccessConditions:
        "Busy arterial crossing conditions along Annie Besant Road during weekday peaks.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Detailed street-level pedestrian audit pending. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Desktop screening only — site assessment required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/solution-better-streets.webp",
    editorialVisualCaption:
      "Conceptual architectural illustration of accessible street-level Metro access — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: false,
    showcaseOrder: 9,
    uciCorridorId: "corr-magathane-metro",
    slug: "magathane-metro",
    stationName: "Magathane Metro",
    officialStationName: "Magathane (Mumbai Metro Line 7)",
    shortName: "Magathane",
    metroLine: "Mumbai Metro Line 7 (Red Line)",
    lineBadge: "Metro Line 7",
    lineAccent: "#C83E37",
    locality: "Borivali East / WEH",
    regionId: "mmr-borivali-kandivali",
    regionName: "Borivali – Kandivali",
    transitOperator: "MMMOCL (Mumbai Metro Line 7)",
    mode: "metro",
    operationalStatus: "Operational",
    stationStatus: "Operational",
    connectivityAssessmentStatus: "Desktop screening",
    publicAssessmentStatus: "Desktop screening",
    coordinates: { lat: 19.2156, lng: 72.8669 },
    surroundingDevelopmentClusters: [
      "Magathane bus depot interchange zone",
      "Borivali East residential housing societies and commercial developments",
    ],
    itemsPendingFieldVerification: [
      "Bus-to-Metro pedestrian interchange audit",
      "WEH service-road footpath and crossing verification",
    ],
    cardObservation:
      "Desktop screening of pedestrian access context between the elevated WEH station and adjoining Borivali East residential and retail clusters.",
    currentAccessSituation:
      "Operational elevated Line 7 station along Western Express Highway adjacent to Magathane bus depot.",
    connectivityIssueAssessed:
      "Bus-to-Metro interchange legibility and highway-edge footpath safety.",
    whoCouldBenefit:
      "Borivali East residents and bus-to-Metro commuters.",
    interventionWorthExploring:
      "Multimodal pedestrian links and improved footpath safety.",
    localityIntro:
      "Elevated Line 7 station on Western Express Highway adjoining Magathane bus depot and dense Borivali East residential developments.",
    statusEvidence:
      "Operational Mumbai Metro Line 7 station on Western Express Highway (MMMOCL).",
    existingAccessSummary:
      "Station is operational along Western Express Highway. On-site pedestrian audit pending. Further site assessment required.",
    existingAccessEvidence: "Verified public transport data",
    observations: [
      {
        title: "WEH arterial corridor interface",
        detail:
          "Elevated station sits along Western Express Highway with bus depot and residential developments nearby. Further site assessment required.",
        evidenceClass: "Desktop observation",
      },
    ],
    arterialContext: ["Western Express Highway"],
    possibleInterventions: [
      {
        title: "Multimodal bus-to-Metro pedestrian interface",
        detail:
          "Shaded, legible pedestrian links between Metro entries and adjacent bus interchange zones.",
        evidenceClass: "Preliminary concept",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns: "Pending field audit.",
      pedestrianDemand: "Pending field audit.",
      peakHourAccessConditions: "Pending field audit.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData: "Further site assessment required.",
      assumptionsAndConfidenceLevel: "Unassessed.",
      confidenceTier: "Unassessed",
    },
    editorialVisualSrc: "/images/redesign/hero-mumbai-metro.webp",
    editorialVisualCaption:
      "Illustrative Mumbai Metro context — withheld from public showcase until founder enables publication.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2027-01-02",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
];

/**
 * Returns only founder-approved editorial stations (`published === true`),
 * ordered for the editorial showcase.
 */
export function getApprovedEditorialStations(): EditorialStationRecord[] {
  return EDITORIAL_MUMBAI_STATIONS.filter((s) => s.published).sort(
    (a, b) => a.showcaseOrder - b.showcaseOrder
  );
}

/**
 * Converts a founder-approved editorial station record into the strictly
 * public-safe `PublicStation` shape so the Atlas map and station pages share
 * one unified contract with live UCI Public API records.
 */
export function editorialRecordToPublicStation(
  rec: EditorialStationRecord
): PublicStation {
  return {
    entityType: "station",
    slug: rec.slug,
    version: 2,
    publicationStatus: "published",
    publishedAt: `${rec.lastReviewedAt}T00:00:00.000Z`,
    lastReviewedAt: `${rec.lastReviewedAt}T00:00:00.000Z`,
    sourceAttribution: rec.sources,
    disclaimer: rec.disclaimer,
    regionId: rec.regionId,
    regionName: rec.regionName,
    stationName: rec.stationName,
    metroLine: rec.metroLine,
    transitOperator: rec.transitOperator,
    mode: rec.mode,
    operationalStatus: rec.operationalStatus,
    statusVerificationNote: rec.statusEvidence,
    location: rec.coordinates,
    verifiedAccessInfo: rec.existingAccessSummary,
    surroundingContext: rec.localityIntro,
    existingPedestrianConnections: [],
    existingConnectionsNote:
      "Existing pedestrian connections are not marked as verified unless supported by appropriate field or official evidence. Further site assessment required.",
    corridorSlugs: [],
    opportunitySlugs: [],
  };
}

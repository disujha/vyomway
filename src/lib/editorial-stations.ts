import type {
  PublicStation,
  PublicStationStatus,
  SourceAttribution,
} from "@/lib/public-api/schemas";

/**
 * Controlled public assessment statuses shown on vyomway.com.
 * Only promoted beyond "Under assessment" when supported by verified UCI evidence.
 */
export type PublicAssessmentStatus =
  | "Under assessment"
  | "Opportunity identified"
  | "Preliminary concept"
  | "Feasibility in progress"
  | "Approved"
  | "In progress"
  | "Completed";

/**
 * Explicit evidence classification label required on every public observation.
 */
export type EvidenceClass =
  | "Verified"
  | "Observed"
  | "Modelled"
  | "Assumed"
  | "Conceptual";

export interface StationObservation {
  title: string;
  detail: string;
  evidenceClass: EvidenceClass;
}

export interface ConceptualIntervention {
  title: string;
  detail: string;
  evidenceClass: "Conceptual";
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
  /** Display order in the Homepage Horizontal Metro Showcase */
  showcaseOrder: number;
  /** Traceability link to internal VyomWay_UCI corridor ID */
  uciCorridorId: string;
  slug: string;
  stationName: string;
  shortName: string;
  metroLine: string;
  lineBadge: string;
  lineAccent: string;
  locality: string;
  regionId: string;
  regionName: string;
  transitOperator: string;
  mode: "metro" | "interchange";
  operationalStatus: PublicStationStatus;
  publicAssessmentStatus: PublicAssessmentStatus;
  coordinates: { lat: number; lng: number };
  /** Short editorial observation shown on the showcase card (strictly non-fabricated) */
  cardObservation: string;
  /** Structured station-card intelligence (strictly evidence-grounded) */
  currentAccessSituation: string;
  connectivityIssueAssessed: string;
  whoCouldBenefit: string;
  interventionWorthExploring: string;
  /** Concise locality introduction grounded in UCI corridor context */
  localityIntro: string;
  /** Verified status evidence from UCI */
  statusEvidence: string;
  /** Verified existing access summary — never fabricates missing FOBs */
  existingAccessSummary: string;
  existingAccessEvidence: EvidenceClass;
  /** Clearly labelled connectivity observations */
  observations: StationObservation[];
  /** Named arterial / geographic context from UCI corridor records */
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

const STANDARD_SOURCES: SourceAttribution[] = [
  {
    title: "Mumbai Metropolitan Region Transit Corridor Alignment",
    publisher: "MMRDA / MMMOCL / MMRC Public Transit References",
    date: "2026-12",
  },
  {
    title: "OpenStreetMap Geospatial Base Layer",
    publisher: "OpenStreetMap Contributors",
    licence: "ODbL 1.0",
    url: "https://www.openstreetmap.org/copyright",
  },
];

const STANDARD_DISCLAIMER =
  "Station context is compiled from verified public transit references and VYOMWAY corridor screening. Absence of a mapped structure in open geospatial datasets does not imply that no station exit or foot overbridge exists on site. Any potential pedestrian interventions or urban impact outcomes listed are strictly preliminary and require on-site survey, licensed engineering design, and statutory authority approvals.";

const DEFAULT_POTENTIAL_BENEFITS = [
  "More direct pedestrian access between station entries and nearby streets or developments.",
  "Less dependence on short feeder-vehicle trips, where walking becomes practical and safe.",
  "Reduced walking detours across arterial corridors.",
  "Improved pedestrian safety, weather protection, and street-level circulation.",
  "Better integration between surrounding residential or commercial developments and the Metro network.",
];

/**
 * Founder-Controlled Editorial Station Catalog
 * ============================================
 * Sourced strictly from the founder-selected Mumbai / MMR Metro corridors
 * tracked in `VyomWay_UCI` (`station_corridors_bundle.json`).
 *
 * Rules enforced:
 * - Never auto-publishes the full GIS database.
 * - Toggle `published: true | false` to control public visibility.
 * - Live published records from UCI Public API (`/api/public/v1/*`) take
 *   precedence over matching slugs when connected.
 * - Zero fabricated walking distances, missing-FOB claims, developer ownership,
 *   traffic-reduction percentages, approval status, or cost estimates.
 */
export const EDITORIAL_MUMBAI_STATIONS: EditorialStationRecord[] = [
  {
    published: true,
    showcaseOrder: 1,
    uciCorridorId: "corr-kashigaon-metro",
    slug: "kashigaon-metro",
    stationName: "Kashigaon Metro",
    shortName: "Kashigaon",
    metroLine: "Mumbai Metro Line 9 (Red Line Extension)",
    lineBadge: "Metro Line 9",
    lineAccent: "#C83E37",
    locality: "Mira Road – Bhayandar",
    regionId: "mmr-mira-bhayandar",
    regionName: "Mira Road – Bhayandar",
    transitOperator: "MMRDA / Maha Mumbai Metro (MMMOCL)",
    mode: "metro",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.27767, lng: 72.88024 },
    cardObservation:
      "Reviewing pedestrian connections between the newly operational Line 9 station precinct and surrounding residential clusters along Mira-Bhayandar Road.",
    currentAccessSituation:
      "Operational Line 9 station along an arterial corridor with road-side feeder access; entry gate footpaths await field audit.",
    connectivityIssueAssessed:
      "Arterial crossing friction and walking continuity between surrounding housing neighbourhoods and station gates.",
    whoCouldBenefit:
      "Surrounding residential societies and daily Line 9 / Line 7 commuters.",
    interventionWorthExploring:
      "Upgraded footpaths and crossings; covered or elevated links subject to site feasibility.",
    localityIntro:
      "Located on the northern Mumbai Metro Line 9 corridor through-running with Metro Line 7 toward Andheri East, Kashigaon serves dense residential neighbourhoods bordering Western Express Highway and Mira-Bhayandar Road.",
    statusEvidence:
      "MMRDA Line 9 Phase 1 (Dahisar East – Kashigaon) operational since April 2026; through-running with Metro Line 7.",
    existingAccessSummary:
      "Station alignment is verified from public transit and geospatial references. Exact entry/exit gate footprints, footpath continuity, and crossing geometry require on-site audit. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Arterial corridor interface",
        detail:
          "Station sits along a busy arterial spine connecting residential neighbourhoods on both sides of the corridor.",
        evidenceClass: "Observed",
      },
      {
        title: "Last-mile footpath and crossing continuity",
        detail:
          "Pedestrian access routes from surrounding housing societies to station gates are scheduled for structured on-ground evaluation. Further site assessment required.",
        evidenceClass: "Assumed",
      },
    ],
    arterialContext: ["Mira-Bhayandar Road", "Western Express Highway approach"],
    possibleInterventions: [
      {
        title: "At-grade footpath and crossing improvements",
        detail:
          "Continuous shaded walkways, tactile paving, and safer signalised pedestrian crossings linking residential side streets to station entries.",
        evidenceClass: "Conceptual",
      },
      {
        title: "Covered pedestrian walkway or grade-separated link",
        detail:
          "Weather-protected pedestrian connections evaluated only where arterial traffic volumes and site geometry justify structural intervention.",
        evidenceClass: "Conceptual",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Road-side auto-rickshaw and private drop-off activity observed along Mira-Bhayandar Road approaches; structured counts pending.",
      pedestrianDemand:
        "Growing daily commuter demand following Line 9 Phase 1 opening; formal peak pedestrian counts required.",
      peakHourAccessConditions:
        "Morning and evening peak access along arterial carriageways requires on-site observation.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Baseline field survey not yet conducted. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Corridor-level screening only — no site-verified mode-shift estimates yet.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/hero-mumbai-metro.webp",
    editorialVisualCaption:
      "Illustrative Mumbai Metro neighbourhood context — not a site photograph of a completed VYOMWAY project.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 2,
    uciCorridorId: "corr-andheri-chakala-seepz",
    slug: "andheri-east-chakala-seepz",
    stationName: "Chakala / SEEPZ",
    shortName: "Chakala / SEEPZ",
    metroLine: "Metro Line 1 & Metro Line 3 (Aqua Line)",
    lineBadge: "Line 1 · Line 3",
    lineAccent: "#0879B9",
    locality: "Andheri East / MIDC",
    regionId: "mmr-andheri-jogeshwari-vikhroli",
    regionName: "Andheri East – Marol – SEEPZ",
    transitOperator: "MMOPL (Line 1) & MMRC (Line 3)",
    mode: "interchange",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.1188, lng: 72.871 },
    cardObservation:
      "Examining workplace-to-station pedestrian routes across the high-density Andheri East, MIDC, and SEEPZ employment district.",
    currentAccessSituation:
      "Operational Line 1 and Line 3 stations serving dense MIDC / SEEPZ office blocks via busy mixed-traffic streets.",
    connectivityIssueAssessed:
      "Peak-hour footpath capacity, kerbside drop-off friction, and sun/monsoon exposure between exits and offices.",
    whoCouldBenefit:
      "Office employees, commercial building visitors, and business-park occupiers.",
    interventionWorthExploring:
      "Covered walkways, upgraded streetscape routes, or direct commercial links where feasible.",
    localityIntro:
      "One of Mumbai's densest commercial and industrial employment corridors, served by both elevated Metro Line 1 and underground Metro Line 3 (Aqua Line), with heavy daily peak-hour office footfall.",
    statusEvidence:
      "Metro Line 1 operational since 2014; Metro Line 3 (Aqua Line) fully operational since October 2025 (MMRC).",
    existingAccessSummary:
      "Both Line 1 and Line 3 stations are operational with bus feeder connections along Andheri-Kurla Road and MIDC internal roads. Detailed building-to-exit walking audits are pending. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Commercial precinct dispersal",
        detail:
          "High weekday commuter volumes move between Metro exits and surrounding business parks along narrow mixed-traffic streets.",
        evidenceClass: "Observed",
      },
      {
        title: "All-weather commuter comfort",
        detail:
          "Evaluating where shaded streetscapes, covered walkways, or direct building tie-ins can reduce heat and monsoon exposure. Further site assessment required.",
        evidenceClass: "Conceptual",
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
        evidenceClass: "Conceptual",
      },
      {
        title: "Direct development-to-station interface",
        detail:
          "Dedicated pedestrian links assessed with participating commercial property owners subject to structural and statutory feasibility.",
        evidenceClass: "Conceptual",
      },
    ],
    potentialConnectionBenefits: DEFAULT_POTENTIAL_BENEFITS,
    urbanImpactAssessment: {
      existingFeederVehiclePatterns:
        "Heavy weekday auto-rickshaw, cab, and office-shuttle drop-off circulation around station gates; site counts pending.",
      pedestrianDemand:
        "Concentrated weekday office arrival and departure peaks across MIDC and SEEPZ.",
      peakHourAccessConditions:
        "Mixed pedestrian and kerbside drop-off pressure during morning/evening office peaks; field timing required.",
      estimatedShortVehicleTripsShifted: null,
      observedTrafficAndPedestrianData:
        "Formal station-gate pedestrian and kerbside counts not yet recorded. Further site assessment required.",
      assumptionsAndConfidenceLevel:
        "Qualitative corridor observation only — site audit required before quantifying shift potential.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/connectivity-possibilities.webp",
    editorialVisualCaption:
      "Conceptual architectural visualization of a Metro-to-development connection — subject to site survey and approvals.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 3,
    uciCorridorId: "corr-powai-jvlr",
    slug: "powai-lake-iit-powai",
    stationName: "Powai Lake / IIT Powai",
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
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.120008, lng: 72.905969 },
    cardObservation:
      "Early-stage corridor observation ahead of Line 6 commissioning along Jogeshwari–Vikhroli Link Road near residential and institutional precincts.",
    currentAccessSituation:
      "Elevated Line 6 viaduct under construction along high-speed Jogeshwari–Vikhroli Link Road (JVLR).",
    connectivityIssueAssessed:
      "Highway severance separating institutional, residential, and office catchments on opposite sides of JVLR.",
    whoCouldBenefit:
      "Powai residents, campus commuters, and adjacent commercial office districts.",
    interventionWorthExploring:
      "Pre-commissioning FOB / grade-separated crossings and safe street-level feeder access.",
    localityIntro:
      "Elevated Metro Line 6 runs along Jogeshwari–Vikhroli Link Road (JVLR), bordering dense residential townships, institutional campuses, and commercial office districts across Powai.",
    statusEvidence:
      "MMRDA Metro Line 6 under construction; phased commissioning targeted for 2027 (not yet operational).",
    existingAccessSummary:
      "Station structures along JVLR are currently under construction. Pedestrian access planning ahead of commissioning allows early coordination with adjacent developments. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "High-speed arterial road separation",
        detail:
          "Jogeshwari–Vikhroli Link Road (JVLR) separates institutional and residential catchments on opposite sides of the elevated viaduct.",
        evidenceClass: "Observed",
      },
      {
        title: "Pre-commissioning integration window",
        detail:
          "Assessing early-stage pedestrian access and drop-off integration before station opening. Further site assessment required.",
        evidenceClass: "Conceptual",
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
        evidenceClass: "Conceptual",
      },
      {
        title: "Accessible streetscape and feeder interchange",
        detail:
          "Shaded footpaths, safe bus-bay transfers, and barrier-free curb transitions along Adi Shankaracharya Marg.",
        evidenceClass: "Conceptual",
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
        "Pre-opening screening only — requires post-reinstatement site survey and coordination.",
      confidenceTier: "Unassessed",
    },
    editorialVisualSrc: "/images/redesign/solution-direct-metro-link.webp",
    editorialVisualCaption:
      "Conceptual architectural visualization of elevated arterial pedestrian connectivity — not an approved project.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 4,
    uciCorridorId: "corr-kapurbawdi-majiwada",
    slug: "kapurbawdi-majiwada-metro",
    stationName: "Kapurbawdi / Majiwada",
    shortName: "Kapurbawdi",
    metroLine: "Mumbai Metro Line 4 (Green Line)",
    lineBadge: "Metro Line 4",
    lineAccent: "#1F7A53",
    locality: "Thane / Ghodbunder Road",
    regionId: "mmr-thane-ghodbunder",
    regionName: "Thane – Majiwada – Kapurbawdi",
    transitOperator: "MMRDA (Metro Line 4 / Line 5 Interchange)",
    mode: "metro",
    operationalStatus: "Under construction",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.2205, lng: 72.9768 },
    cardObservation:
      "Assessing future interchange pedestrian circulation where Ghodbunder Road meets major residential and commercial developments in Thane.",
    currentAccessSituation:
      "Under-construction Line 4 / Line 5 interchange node framed by multi-arm flyover junctions on Ghodbunder Road.",
    connectivityIssueAssessed:
      "Fragmented surface walking routes across complex flyover ramps separating dense townships from station exits.",
    whoCouldBenefit:
      "Ghodbunder Road residential communities, retail visitors, and future Line 4 / 5 interchange commuters.",
    interventionWorthExploring:
      "Coordinated covered walkways and grade-separated junction crossings subject to site audit.",
    localityIntro:
      "Positioned at a pivotal Thane junction linking Ghodbunder Road and the Eastern Express Highway corridor, Kapurbawdi is planned as a major interchange node between Metro Line 4 and Metro Line 5.",
    statusEvidence:
      "Northern Thane Line 4 priority stretch under inspection (late 2026); passenger launch targeted early 2027 (not yet operational).",
    existingAccessSummary:
      "Station construction and road-level reinstatement are in progress along the Kapurbawdi–Majiwada corridor. Pedestrian desire lines and exit points require post-construction verification. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Complex multi-arm arterial junction",
        detail:
          "Flyover ramps and arterial carriageways near Majiwada and Kapurbawdi create fragmented surface walking paths.",
        evidenceClass: "Observed",
      },
      {
        title: "High-density residential catchment",
        detail:
          "Large residential townships and commercial centres surround the junction on multiple quadrants. Further site assessment required.",
        evidenceClass: "Observed",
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
        evidenceClass: "Conceptual",
      },
      {
        title: "Grade-separated junction crossing",
        detail:
          "Elevated pedestrian links evaluated where multi-lane flyover junctions restrict safe surface crossings.",
        evidenceClass: "Conceptual",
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
        "Pre-opening observation only — no numeric traffic-shift claims made.",
      confidenceTier: "Unassessed",
    },
    editorialVisualSrc: "/images/redesign/solution-covered-walkway.webp",
    editorialVisualCaption:
      "Conceptual architectural visualization of a covered urban walkway — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 5,
    uciCorridorId: "corr-gundavali-weh-metro",
    slug: "gundavali-weh-metro",
    stationName: "Gundavali / WEH",
    shortName: "Gundavali / WEH",
    metroLine: "Metro Line 7 (Red) & Metro Line 1",
    lineBadge: "Line 7 · Line 1",
    lineAccent: "#C83E37",
    locality: "Andheri East / WEH",
    regionId: "mmr-andheri-jogeshwari-vikhroli",
    regionName: "Andheri East – WEH Corridor",
    transitOperator: "MMMOCL (Line 7) & MMOPL (Line 1)",
    mode: "interchange",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.1157, lng: 72.8565 },
    cardObservation:
      "Studying pedestrian dispersal from Mumbai's key East–West and North–South Metro interchange into adjacent office blocks along WEH.",
    currentAccessSituation:
      "Operational elevated interchange between Line 7 and Line 1 flanking Western Express Highway service roads.",
    connectivityIssueAssessed:
      "Peak commuter dispersal beyond station gates and East–West severance across Western Express Highway.",
    whoCouldBenefit:
      "Interchange commuters and surrounding Andheri East commercial office developments.",
    interventionWorthExploring:
      "Service-road footpath upgrades and direct commercial podium links where alignment permits.",
    localityIntro:
      "Gundavali is the southern terminus of Metro Line 7 with an elevated interchange footbridge to Metro Line 1's Western Express Highway station, anchoring a major Andheri East corporate district.",
    statusEvidence:
      "Operational Line 7 terminal with elevated pedestrian interchange to Metro Line 1 (WEH).",
    existingAccessSummary:
      "An operational elevated footbridge connects Gundavali (Line 7) and WEH (Line 1). Pedestrian conditions radiating beyond station gates into surrounding office lanes require detailed site audit. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "High-volume interchange dispersal",
        detail:
          "Combined East–West and North–South Metro transfers generate concentrated peak-hour pedestrian flows onto Western Express Highway service roads.",
        evidenceClass: "Observed",
      },
      {
        title: "East–West highway barrier",
        detail:
          "Western Express Highway divides surrounding commercial and residential plots along the corridor. Further site assessment required.",
        evidenceClass: "Observed",
      },
    ],
    arterialContext: ["Western Express Highway", "Andheri-Kurla Road"],
    possibleInterventions: [
      {
        title: "Service-road footpath widening and crossing upgrades",
        detail:
          "Clear, accessible at-grade sidewalks and protected crossings connecting station exits to nearby commercial entrances.",
        evidenceClass: "Conceptual",
      },
      {
        title: "Direct commercial podium integration",
        detail:
          "Preliminary feasibility exploration with adjoining commercial properties where geometric alignment permits.",
        evidenceClass: "Conceptual",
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
        "Qualitative corridor observation — field audit required prior to modelling.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/pedestrian-journey-mumbai.webp",
    editorialVisualCaption:
      "Illustrative documentary view of pedestrian movement toward an elevated Mumbai Metro corridor.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 6,
    uciCorridorId: "corr-malad-mindspace-metro",
    slug: "malad-west-bangur-nagar",
    stationName: "Bangur Nagar / Malad West",
    shortName: "Malad West",
    metroLine: "Mumbai Metro Line 2A (Yellow Line)",
    lineBadge: "Metro Line 2A",
    lineAccent: "#D49B1A",
    locality: "Malad West / New Link Road",
    regionId: "mmr-goregaon-malad",
    regionName: "Goregaon – Malad West",
    transitOperator: "MMMOCL (Mumbai Metro Line 2A)",
    mode: "metro",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.1802, lng: 72.8364 },
    cardObservation:
      "Reviewing peak-hour pedestrian routes between Metro Line 2A stations along New Link Road and surrounding corporate and retail zones.",
    currentAccessSituation:
      "Operational elevated Line 2A corridor bordering major IT parks, retail centres, and residential lanes along New Link Road.",
    connectivityIssueAssessed:
      "Crossing friction along New Link Road and exposed walking routes between station exits and corporate campuses.",
    whoCouldBenefit:
      "IT-park employees, retail visitors, and nearby Malad West residential neighbourhoods.",
    interventionWorthExploring:
      "Shaded footpaths, safer Link Road crossings, and covered campus walkways.",
    localityIntro:
      "Running along New Link Road in Malad West, the operational Line 2A corridor sits beside a major concentration of IT parks, retail destinations, and residential neighbourhoods.",
    statusEvidence:
      "Operational Mumbai Metro Line 2A (Yellow Line) corridor managed by MMMOCL.",
    existingAccessSummary:
      "Operational elevated station infrastructure along New Link Road. Site-level pedestrian crossing volumes, kerbside congestion, and sheltered walkway continuity require field verification. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Office and retail peak commuter flow",
        detail:
          "Large weekday office and weekend retail footfall shares New Link Road frontages with heavy arterial vehicular traffic.",
        evidenceClass: "Observed",
      },
      {
        title: "Opportunity for sheltered last-mile routes",
        detail:
          "Exploring how continuous shaded walkways or structured links could improve everyday station-to-campus access. Further site assessment required.",
        evidenceClass: "Conceptual",
      },
    ],
    arterialContext: ["New Link Road", "Chincholi Bunder Road"],
    possibleInterventions: [
      {
        title: "Better pedestrian streets and crossings",
        detail:
          "Widened, obstacle-free footpaths, shaded trees, and safer pedestrian signals along Link Road approaches.",
        evidenceClass: "Conceptual",
      },
      {
        title: "Covered walkways or elevated commercial tie-ins",
        detail:
          "Evaluated on a site-by-site basis with participating commercial campuses and statutory agencies.",
        evidenceClass: "Conceptual",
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
        "Corridor-level screening only — further site assessment required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/solution-better-streets.webp",
    editorialVisualCaption:
      "Conceptual architectural illustration of an upgraded shaded urban pedestrian street.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 7,
    uciCorridorId: "corr-bkc-kurla",
    slug: "bkc-metro",
    stationName: "BKC Metro",
    shortName: "BKC",
    metroLine: "Mumbai Metro Line 3 (Aqua Line)",
    lineBadge: "Metro Line 3",
    lineAccent: "#0879B9",
    locality: "Bandra Kurla Complex",
    regionId: "mmr-bkc-bandra-kurla",
    regionName: "BKC – Bandra – Kurla",
    transitOperator: "MMRC (Line 3) & MMRDA (Line 2B under construction)",
    mode: "interchange",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.0653, lng: 72.8715 },
    cardObservation:
      "Exploring safe, shaded pedestrian connections between Aqua Line exits and major commercial blocks across Mumbai's financial district.",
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
      "Metro Line 3 BKC station fully operational (MMRC, October 2025); Metro Line 2B under construction.",
    existingAccessSummary:
      "Underground Line 3 station entries are operational within BKC. Walking distances and weather-protected routes across wide commercial blocks require block-level site assessment. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Wide commercial block geometry",
        detail:
          "Large corporate plots and wide internal avenues create long, sun-exposed walks between Metro exits and building lobbies.",
        evidenceClass: "Observed",
      },
      {
        title: "Inter-precinct barriers",
        detail:
          "The Mithi River and arterial approaches separate BKC from adjacent Kurla and Bandra neighbourhoods. Further site assessment required.",
        evidenceClass: "Observed",
      },
    ],
    arterialContext: ["BKC Main Avenue", "Mithi River corridor", "LBS Marg approach"],
    possibleInterventions: [
      {
        title: "Continuous shaded pedestrian promenades",
        detail:
          "Canopy-covered at-grade walkways and improved street crossings linking Metro exits across commercial blocks.",
        evidenceClass: "Conceptual",
      },
      {
        title: "Direct commercial development access links",
        detail:
          "Site-specific pedestrian connections coordinated with commercial owners and planning authorities.",
        evidenceClass: "Conceptual",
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
        "Preliminary observation only — site-specific study required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/connectivity-possibilities.webp",
    editorialVisualCaption:
      "Conceptual architectural visualization of Metro-to-commercial pedestrian integration — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: true,
    showcaseOrder: 8,
    uciCorridorId: "corr-worli-metro",
    slug: "worli-metro",
    stationName: "Worli Metro",
    shortName: "Worli",
    metroLine: "Mumbai Metro Line 3 (Aqua Line)",
    lineBadge: "Metro Line 3",
    lineAccent: "#0879B9",
    locality: "Worli / Annie Besant Road",
    regionId: "mmr-lower-parel-worli-prabhadevi",
    regionName: "Lower Parel – Worli – Prabhadevi",
    transitOperator: "MMRC (Mumbai Metro Line 3)",
    mode: "metro",
    operationalStatus: "Operational",
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.0085, lng: 72.818 },
    cardObservation:
      "Evaluating street-level pedestrian continuity between underground Aqua Line exits and high-rise residential and office towers along Annie Besant Road.",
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
      "MMRC Metro Line 3 full corridor operational since October 9, 2025.",
    existingAccessSummary:
      "Underground station entries are operational along Dr. Annie Besant Road. Detailed street-level accessibility, footpath width, and crossing audits around adjacent residential and office blocks are pending. Further site assessment required.",
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "Mixed residential and commercial towers",
        detail:
          "High-density residential and office towers sit within short radial distance of station exits along busy arterial lanes.",
        evidenceClass: "Observed",
      },
      {
        title: "Street-first improvement potential",
        detail:
          "Underground station contexts often benefit first from safer surface crossings, barrier-free footpaths, and shaded streetscapes. Further site assessment required.",
        evidenceClass: "Conceptual",
      },
    ],
    arterialContext: ["Dr. Annie Besant Road", "Worli Naka approach"],
    possibleInterventions: [
      {
        title: "At-grade street and crossing upgrades",
        detail:
          "Barrier-free sidewalks, level pedestrian crossings, and clear wayfinding from underground exit plazas.",
        evidenceClass: "Conceptual",
      },
      {
        title: "Covered neighbourhood walkways",
        detail:
          "Weather-protected ground-level corridors integrated cleanly with private frontage setbacks where feasible.",
        evidenceClass: "Conceptual",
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
        "Preliminary observation only — site assessment required.",
      confidenceTier: "Preliminary observation",
    },
    editorialVisualSrc: "/images/redesign/solution-better-streets.webp",
    editorialVisualCaption:
      "Conceptual architectural illustration of accessible street-level Metro access — illustrative only.",
    editorialVisualIsConceptual: true,
    lastReviewedAt: "2026-12-27",
    sources: STANDARD_SOURCES,
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    published: false,
    showcaseOrder: 9,
    uciCorridorId: "corr-magathane-metro",
    slug: "magathane-metro",
    stationName: "Magathane Metro",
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
    publicAssessmentStatus: "Under assessment",
    coordinates: { lat: 19.2156, lng: 72.8669 },
    cardObservation:
      "Tracking pedestrian access context between the elevated WEH station and adjoining Borivali East residential and retail clusters.",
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
    existingAccessEvidence: "Verified",
    observations: [
      {
        title: "WEH arterial corridor interface",
        detail:
          "Elevated station sits along Western Express Highway with bus depot and residential developments nearby. Further site assessment required.",
        evidenceClass: "Observed",
      },
    ],
    arterialContext: ["Western Express Highway"],
    possibleInterventions: [
      {
        title: "Multimodal bus-to-Metro pedestrian interface",
        detail:
          "Shaded, legible pedestrian links between Metro entries and adjacent bus interchange zones.",
        evidenceClass: "Conceptual",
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
    lastReviewedAt: "2026-12-27",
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
    version: 1,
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
      "Absence of mapped links in open datasets does not imply no structure exists on site. Further site assessment required.",
    corridorSlugs: [],
    opportunitySlugs: [],
  };
}

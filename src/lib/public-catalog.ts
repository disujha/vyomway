import { getPublishedAtlasData } from "@/lib/public-api/atlas";
import { getPublishedStationBySlug } from "@/lib/public-api/stations";
import type {
  PublicAtlasBundle,
  PublicCorridor,
  PublicOpportunity,
  PublicStation,
} from "@/lib/public-api/schemas";
import {
  EDITORIAL_MUMBAI_STATIONS,
  editorialRecordToPublicStation,
  getApprovedEditorialStations,
  normalizeAtlasStationStatus,
  type AtlasStationStatus,
  type ConnectivityAssessmentStatus,
  type EditorialStationRecord,
  type PublicAssessmentStatus,
} from "@/lib/editorial-stations";

/**
 * Schematic Mumbai Metro corridor alignments derived exclusively from verified
 * station coordinates — used as geographic context on the Metro Connectivity Atlas.
 */
export interface AtlasCorridorLine {
  id: string;
  name: string;
  lineCode: string;
  color: string;
  status: "Operational" | "Under construction";
  coordinates: Array<{ lat: number; lng: number }>;
}

export const MUMBAI_METRO_CORRIDOR_LINES: AtlasCorridorLine[] = [
  {
    id: "line-9-7",
    name: "Mumbai Metro Line 9 & Line 7 (Red Line)",
    lineCode: "Line 7 / 9",
    color: "#C83E37",
    status: "Operational",
    coordinates: [
      { lat: 19.27767, lng: 72.88024 }, // Kashigaon
      { lat: 19.27101, lng: 72.8807 }, // Miragaon
      { lat: 19.2494, lng: 72.8639 }, // Dahisar East
      { lat: 19.2233, lng: 72.8655 }, // Devipada
      { lat: 19.2156, lng: 72.8669 }, // Magathane
      { lat: 19.1157, lng: 72.8565 }, // Gundavali / WEH
    ],
  },
  {
    id: "line-2a",
    name: "Mumbai Metro Line 2A (Yellow Line)",
    lineCode: "Line 2A",
    color: "#D49B1A",
    status: "Operational",
    coordinates: [
      { lat: 19.2494, lng: 72.8639 }, // Dahisar East
      { lat: 19.22905, lng: 72.85735 }, // Borivali
      { lat: 19.1802, lng: 72.8364 }, // Malad West / Bangur Nagar
      { lat: 19.1618, lng: 72.8384 }, // Goregaon West / Oshiwara
    ],
  },
  {
    id: "line-1",
    name: "Mumbai Metro Line 1 (Blue Line)",
    lineCode: "Line 1",
    color: "#0879B9",
    status: "Operational",
    coordinates: [
      { lat: 19.1157, lng: 72.8565 }, // WEH
      { lat: 19.1188, lng: 72.871 }, // Chakala
      { lat: 19.08652, lng: 72.90822 }, // Ghatkopar
    ],
  },
  {
    id: "line-3",
    name: "Mumbai Metro Line 3 (Aqua Line)",
    lineCode: "Line 3",
    color: "#0A8791",
    status: "Operational",
    coordinates: [
      { lat: 19.1188, lng: 72.871 }, // SEEPZ / MIDC
      { lat: 19.0653, lng: 72.8715 }, // BKC
      { lat: 19.0085, lng: 72.818 }, // Worli
      { lat: 18.9955, lng: 72.828 }, // Science Centre / Lower Parel
    ],
  },
  {
    id: "line-6",
    name: "Mumbai Metro Line 6 (Pink Line)",
    lineCode: "Line 6",
    color: "#C24A82",
    status: "Under construction",
    coordinates: [
      { lat: 19.1618, lng: 72.8384 }, // Western approach
      { lat: 19.120008, lng: 72.905969 }, // Powai Lake / IIT Powai
      { lat: 19.11104, lng: 72.92784 }, // Vikhroli EEH approach
    ],
  },
  {
    id: "line-4",
    name: "Mumbai Metro Line 4 (Green Line — Thane Priority Stretch)",
    lineCode: "Line 4",
    color: "#1F7A53",
    status: "Under construction",
    coordinates: [
      { lat: 19.2662, lng: 72.9688 }, // Kasarvadavali
      { lat: 19.2205, lng: 72.9768 }, // Kapurbawdi / Majiwada
      { lat: 19.2082, lng: 72.9718 }, // Cadbury Junction
    ],
  },
];

export interface ShowcaseStationItem {
  slug: string;
  stationName: string;
  officialStationName: string;
  metroLine: string;
  transitOperator: string;
  lineBadge: string;
  lineAccent: string;
  locality: string;
  operationalStatus: PublicStation["operationalStatus"];
  /** Explicit Station Status classification */
  stationStatus: AtlasStationStatus;
  /** Explicit VyomWay Connectivity Assessment Status — separate from Station Status */
  connectivityAssessmentStatus: ConnectivityAssessmentStatus;
  /** Legacy alias kept in sync */
  publicAssessmentStatus: PublicAssessmentStatus;
  observation: string;
  currentAccessSituation: string;
  connectivityIssueAssessed: string;
  whoCouldBenefit: string;
  interventionWorthExploring: string;
  lastReviewedAt: string;
  coordinates: { lat: number; lng: number };
  imageSrc: string;
  imageCaption: string;
  imageIsConceptual: boolean;
  sourceKind: "uci_live" | "editorial_curated";
  opportunitySlug?: string;
}

export interface UnifiedAtlasData {
  sourceStatus: "uci_live" | "editorial_curated";
  stations: PublicStation[];
  corridors: PublicCorridor[];
  opportunities: PublicOpportunity[];
  showcaseStations: ShowcaseStationItem[];
}

function mapProjectStatusToAssessmentStatus(
  projectStatus: PublicOpportunity["projectStatus"]
): ConnectivityAssessmentStatus {
  switch (projectStatus) {
    case "Preliminary proposal":
      return "Preliminary assessment";
    case "Under technical assessment":
      return "Preliminary assessment";
    case "In stakeholder consultation":
      return "Field observation";
    case "Formal approvals in progress":
      return "Authority reviewed";
    case "Approved for implementation":
    case "Under implementation":
    case "Completed":
      return "Approved / delivered";
  }
}

/**
 * Loads the unified public catalog for the Homepage and Connectivity Atlas:
 * - Always attempts the live UCI Public Publication API (`/api/public/v1/atlas`) first.
 * - Merges live UCI-published stations (highest precedence) with founder-approved
 *   editorial station records.
 * - Separates Station Status strictly from Connectivity Assessment Status.
 */
export async function getUnifiedPublicAtlasData(): Promise<UnifiedAtlasData> {
  const uciRes = await getPublishedAtlasData();
  const liveBundle: PublicAtlasBundle | null =
    uciRes.status === "ok" ? uciRes.data : null;

  const approvedEditorial = getApprovedEditorialStations();
  const editorialBySlug = new Map(approvedEditorial.map((s) => [s.slug, s]));

  const liveStations = liveBundle?.stations ?? [];
  const liveOpportunities = liveBundle?.opportunities ?? [];
  const liveCorridors = liveBundle?.corridors ?? [];

  const oppByStationSlug = new Map<string, PublicOpportunity>();
  for (const opp of liveOpportunities) {
    if (opp.stationSlug && !oppByStationSlug.has(opp.stationSlug)) {
      oppByStationSlug.set(opp.stationSlug, opp);
    }
  }

  const mergedStationsMap = new Map<string, PublicStation>();
  for (const st of liveStations) {
    mergedStationsMap.set(st.slug, st);
  }
  for (const ed of approvedEditorial) {
    if (!mergedStationsMap.has(ed.slug)) {
      mergedStationsMap.set(ed.slug, editorialRecordToPublicStation(ed));
    }
  }

  const showcaseStations: ShowcaseStationItem[] = [];
  const seenShowcaseSlugs = new Set<string>();

  for (const st of liveStations) {
    const ed = editorialBySlug.get(st.slug);
    const linkedOpp = oppByStationSlug.get(st.slug);
    const assessmentStatus: ConnectivityAssessmentStatus = linkedOpp
      ? mapProjectStatusToAssessmentStatus(linkedOpp.projectStatus)
      : ed?.connectivityAssessmentStatus ?? "Desktop screening";

    showcaseStations.push({
      slug: st.slug,
      stationName: st.stationName,
      officialStationName: ed?.officialStationName ?? st.stationName,
      metroLine: st.metroLine,
      transitOperator: st.transitOperator,
      lineBadge: ed?.lineBadge ?? st.metroLine.split("(")[0].trim(),
      lineAccent: ed?.lineAccent ?? "#0879B9",
      locality: ed?.locality ?? st.regionName,
      operationalStatus: st.operationalStatus,
      stationStatus: normalizeAtlasStationStatus(st.operationalStatus),
      connectivityAssessmentStatus: assessmentStatus,
      publicAssessmentStatus: assessmentStatus,
      observation:
        linkedOpp?.connectivityProblem ??
        ed?.cardObservation ??
        st.surroundingContext,
      currentAccessSituation:
        ed?.currentAccessSituation ?? st.verifiedAccessInfo,
      connectivityIssueAssessed:
        linkedOpp?.connectivityProblem ??
        ed?.connectivityIssueAssessed ??
        "Pedestrian access continuity under screening.",
      whoCouldBenefit:
        linkedOpp?.beneficiaryCategories?.slice(0, 2).join(", ") ||
        ed?.whoCouldBenefit ||
        "Surrounding commuters and local developments.",
      interventionWorthExploring:
        linkedOpp?.proposedPreliminarySolution?.solutionType ??
        ed?.interventionWorthExploring ??
        "Site-appropriate pedestrian improvements.",
      lastReviewedAt: st.lastReviewedAt.slice(0, 10),
      coordinates: st.location,
      imageSrc: ed?.editorialVisualSrc ?? "/images/redesign/hero-mumbai-metro.webp",
      imageCaption:
        ed?.editorialVisualCaption ??
        "Illustrative Mumbai Metro corridor context.",
      imageIsConceptual: ed?.editorialVisualIsConceptual ?? true,
      sourceKind: "uci_live",
      opportunitySlug: linkedOpp?.slug,
    });
    seenShowcaseSlugs.add(st.slug);
  }

  for (const ed of approvedEditorial) {
    if (seenShowcaseSlugs.has(ed.slug)) continue;
    const linkedOpp = oppByStationSlug.get(ed.slug);
    const assessmentStatus: ConnectivityAssessmentStatus = linkedOpp
      ? mapProjectStatusToAssessmentStatus(linkedOpp.projectStatus)
      : ed.connectivityAssessmentStatus;

    showcaseStations.push({
      slug: ed.slug,
      stationName: ed.stationName,
      officialStationName: ed.officialStationName,
      metroLine: ed.metroLine,
      transitOperator: ed.transitOperator,
      lineBadge: ed.lineBadge,
      lineAccent: ed.lineAccent,
      locality: ed.locality,
      operationalStatus: ed.operationalStatus,
      stationStatus: ed.stationStatus,
      connectivityAssessmentStatus: assessmentStatus,
      publicAssessmentStatus: assessmentStatus,
      observation: linkedOpp?.connectivityProblem ?? ed.cardObservation,
      currentAccessSituation: ed.currentAccessSituation,
      connectivityIssueAssessed:
        linkedOpp?.connectivityProblem ?? ed.connectivityIssueAssessed,
      whoCouldBenefit:
        linkedOpp?.beneficiaryCategories?.slice(0, 2).join(", ") ||
        ed.whoCouldBenefit,
      interventionWorthExploring:
        linkedOpp?.proposedPreliminarySolution?.solutionType ??
        ed.interventionWorthExploring,
      lastReviewedAt: ed.lastReviewedAt,
      coordinates: ed.coordinates,
      imageSrc: ed.editorialVisualSrc,
      imageCaption: ed.editorialVisualCaption,
      imageIsConceptual: ed.editorialVisualIsConceptual,
      sourceKind: "editorial_curated",
      opportunitySlug: linkedOpp?.slug,
    });
    seenShowcaseSlugs.add(ed.slug);
  }

  return {
    sourceStatus:
      liveStations.length > 0 || liveOpportunities.length > 0
        ? "uci_live"
        : "editorial_curated",
    stations: Array.from(mergedStationsMap.values()),
    corridors: liveCorridors,
    opportunities: liveOpportunities,
    showcaseStations,
  };
}

export interface ResolvedStationCaseStudy {
  sourceKind: "uci_live" | "editorial_curated";
  station: PublicStation;
  editorial?: EditorialStationRecord;
  relatedOpportunities: PublicOpportunity[];
  relatedCorridors: PublicCorridor[];
}

export async function getStationCaseStudyBySlug(
  slug: string
): Promise<ResolvedStationCaseStudy | null> {
  const editorial = EDITORIAL_MUMBAI_STATIONS.find(
    (s) => s.slug === slug && s.published
  );

  const [uciStationRes, uciAtlasRes] = await Promise.all([
    getPublishedStationBySlug(slug),
    getPublishedAtlasData(),
  ]);

  const relatedOpportunities =
    uciAtlasRes.status === "ok"
      ? uciAtlasRes.data.opportunities.filter(
          (o) =>
            o.stationSlug === slug ||
            (uciStationRes.status === "ok" &&
              uciStationRes.data.opportunitySlugs.includes(o.slug))
        )
      : [];

  const relatedCorridors =
    uciAtlasRes.status === "ok"
      ? uciAtlasRes.data.corridors.filter(
          (c) =>
            c.stationSlug === slug ||
            (uciStationRes.status === "ok" &&
              uciStationRes.data.corridorSlugs.includes(c.slug))
        )
      : [];

  if (uciStationRes.status === "ok") {
    return {
      sourceKind: "uci_live",
      station: uciStationRes.data,
      editorial,
      relatedOpportunities,
      relatedCorridors,
    };
  }

  if (editorial) {
    return {
      sourceKind: "editorial_curated",
      station: editorialRecordToPublicStation(editorial),
      editorial,
      relatedOpportunities,
      relatedCorridors,
    };
  }

  return null;
}

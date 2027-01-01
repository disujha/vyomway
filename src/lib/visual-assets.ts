export interface VisualAssetEntry {
  id: string;
  filename: string;
  src: string;
  page: string;
  section: string;
  description: string;
  aspectRatio: string;
  alt: string;
  caption: string;
  status: "generated" | "retained-existing" | "existing-fallback-queued";
  conceptual: boolean;
}

export const VISUAL_ASSET_MANIFEST: VisualAssetEntry[] = [
  {
    id: "home-hero",
    filename: "vw-home-metro-access-hero.webp",
    src: "/images/vw-home-metro-access-hero.webp",
    page: "Home",
    section: "Hero",
    description:
      "Photorealistic morning-daylight architectural visualisation of a modern Indian urban metro station integrated with surrounding residential and commercial high-rises through elevated covered pedestrian walkways over an urban arterial road.",
    aspectRatio: "16:9",
    alt: "Conceptual architectural visualisation of a modern Indian urban metro station integrated with surrounding high-rise residential and commercial developments via an elevated covered pedestrian walkway",
    caption:
      "Illustrative architectural rendering — conceptual representation of integrated building-to-metro pedestrian access.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "home-connectivity-problem",
    filename: "vw-home-urban-connectivity.webp",
    src: "/images/vw-home-urban-connectivity.webp",
    page: "Home",
    section: "The Connectivity Problem",
    description:
      "Panoramic Indian metropolitan street scene showing an elevated metro station separated from surrounding office and residential buildings by a busy multi-lane arterial road with pedestrians navigating narrow conventional footpaths.",
    aspectRatio: "16:9",
    alt: "Illustrative Indian metropolitan street scene showing commuters navigating conventional footpaths and a wide multi-lane road separating surrounding buildings from a nearby elevated metro station",
    caption:
      "Illustrative urban context — typical pedestrian gap between an operational metro station and adjacent residential and commercial buildings.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "shared-infrastructure-isometric",
    filename: "vw-shared-infrastructure-model.webp",
    src: "/images/vw-shared-infrastructure-model.webp",
    page: "Home, For Developers",
    section: "Shared Infrastructure Opportunity",
    description:
      "Clean 3D isometric architectural studio visualisation showing three neighbouring residential and commercial developments linked via branch spurs into one shared elevated covered pedestrian walkway connecting to a metro station.",
    aspectRatio: "16:9",
    alt: "Conceptual 3D isometric architectural visualisation showing three neighbouring urban developments sharing a single elevated covered pedestrian connection to a metro station across an urban boulevard",
    caption:
      "Concept visualisation — shared pedestrian access infrastructure serving multiple neighbouring developments from a single metro station interface.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "process-identify",
    filename: "vw-process-identify.webp",
    src: "/images/vw-process-identify.webp",
    page: "Home, For Developers",
    section: "VYOMWAY Process — 01 Identify",
    description:
      "Elevated aerial urban view of a contemporary Indian metro station surrounded by residential towers and commercial business parks separated by wide arterial avenues, highlighting spatial connection opportunities.",
    aspectRatio: "16:9",
    alt: "Elevated aerial view of an urban metro corridor surrounded by residential societies, commercial towers, and arterial avenues illustrating connectivity opportunity assessment",
    caption: "Illustrative urban corridor view — spatial opportunity screening.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "process-structure",
    filename: "vw-process-structure.webp",
    src: "/images/vw-process-structure.webp",
    page: "Home, For Developers, For Public Authorities",
    section: "VYOMWAY Process — 02 Structure / Stakeholder Coordination",
    description:
      "Editorial photograph of Indian architects, engineers, and property stakeholders reviewing urban connectivity masterplan drawings and a white architectural site model around a sunlit studio table.",
    aspectRatio: "16:9",
    alt: "Architects, engineers, and property stakeholders reviewing urban connectivity masterplan drawings and an architectural site model around a studio table",
    caption:
      "Illustrative planning scene — collaborative project structuring and technical review.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "process-develop",
    filename: "vw-process-develop.webp",
    src: "/images/vw-process-develop.webp",
    page: "Home, For Developers",
    section: "VYOMWAY Process — 03 Develop",
    description:
      "Realistic contemporary urban construction scene showing a mobile crane hoisting a prefabricated dark-steel pedestrian skywalk truss onto architectural concrete piers inside a barricaded work zone beside a metro viaduct.",
    aspectRatio: "16:9",
    alt: "Illustrative infrastructure construction scene showing a modular elevated steel pedestrian walkway segment being hoisted onto concrete piers under engineering supervision beside a metro corridor",
    caption:
      "Illustrative construction visualisation — modular steel assembly and coordinated site supervision.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "process-manage",
    filename: "smart-monitoring.webp",
    src: "/images/metrolink/smart-monitoring.webp",
    page: "Home, MetroLink",
    section: "VYOMWAY Process — 04 Manage Operations",
    description:
      "Field-mounted weatherproof structural health sensor module, conduit, dome CCTV, and recessed soffit LED luminaire on an operational pedestrian walkway girder.",
    aspectRatio: "16:9",
    alt: "Field-mounted weatherproof structural monitoring enclosure, conduit, recessed soffit LED lighting, and security camera installed along an operational pedestrian walkway girder",
    caption: "Illustrative operational monitoring hardware",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "operations-structural-inspection",
    filename: "coastal-durability.webp",
    src: "/images/metrolink/coastal-durability.webp",
    page: "Home, MetroLink",
    section: "Commercial & Operations — Structural Inspection",
    description:
      "Close-up engineering view of protective-coated structural steel girders, bolted splice plates, and elastomeric bearings designed for inspection and coastal durability.",
    aspectRatio: "16:9",
    alt: "Close-up engineering view of protective-coated structural steel girders, bolted splice plates, and elastomeric bearings designed for inspection and coastal durability",
    caption: "Illustrative structural inspection detail",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "commercial-advertising",
    filename: "vw-commercial-advertising.webp",
    src: "/images/vw-commercial-advertising.webp",
    page: "Home, For Developers, MetroLink",
    section: "Commercial Infrastructure — Advertising",
    description:
      "Interior architectural visualisation of a wide, bright elevated metro walkway integrated with discreet architectural display panels and a vertical digital frame, keeping pedestrian flow unobstructed.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a bright elevated pedestrian walkway featuring discreetly recessed architectural advertising panels and a clean vertical digital display alongside unobstructed pedestrian circulation",
    caption:
      "Concept visualisation — integrated urban media panels secondary to pedestrian circulation; subject to statutory permissions.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "commercial-retail",
    filename: "integrated-access-terminal.webp",
    src: "/images/integrated-access-terminal.webp",
    page: "Home, For Developers, MetroLink",
    section: "Commercial Infrastructure — Retail & Landing Interface",
    description:
      "Spacious daylight-lit covered pedestrian landing and concourse interface illustrating generous circulation zones where compact permitted convenience retail kiosks can be positioned outside primary emergency and accessibility paths.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a spacious covered metro pedestrian landing concourse with unobstructed circulation, glazed lift core, and perimeter zones suitable for permitted convenience retail",
    caption:
      "Concept visualisation — spacious pedestrian landing interface illustrating unobstructed circulation alongside potential permitted convenience retail zones.",
    status: "existing-fallback-queued",
    conceptual: true,
  },
  {
    id: "operations-maintained-asset",
    filename: "vw-operations-maintained-asset.webp",
    src: "/images/vw-operations-maintained-asset.webp",
    page: "Home",
    section: "Long-Term Operations",
    description:
      "Broad daylight architectural perspective of an impeccably maintained elevated covered pedestrian metro walkway with glass balustrades, tactile paving, linear LED soffit lighting, and a glazed passenger lift core.",
    aspectRatio: "16:9",
    alt: "Illustrative architectural rendering of a well-maintained elevated covered pedestrian walkway with clean glass balustrades, tactile paving, recessed linear lighting, and a glazed passenger lift core",
    caption:
      "Illustrative architectural rendering — pedestrian infrastructure designed for long-term upkeep, safety, and universal accessibility.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "developers-building-access",
    filename: "vw-developers-building-access.webp",
    src: "/images/vw-developers-building-access.webp",
    page: "For Developers",
    section: "Hero & Developer Benefit",
    description:
      "Architectural visualisation highlighting a contemporary high-rise residential and commercial tower with a landscaped stone-and-glass podium directly linked via an elevated covered pedestrian walkway to an urban metro station.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a flagship contemporary residential and commercial tower directly connected via an elevated covered pedestrian walkway to an adjacent urban metro station",
    caption:
      "Concept visualisation — direct podium-to-metro pedestrian integration. Not a delivered or approved project.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "authority-metro-integration",
    filename: "aerial-view.webp",
    src: "/images/metrolink/aerial-view.webp",
    page: "For Public Authorities, MetroLink, Atlas",
    section: "Urban Integration Aerial",
    description:
      "High-angle aerial architectural visualisation of an urban metro station integrated with surrounding commercial and residential developments through coordinated elevated pedestrian links across a multi-lane arterial boulevard.",
    aspectRatio: "16:9",
    alt: "Aerial architectural visualisation of an urban metro station integrated with surrounding developments and arterial streets via coordinated elevated pedestrian connections",
    caption:
      "Illustrative architectural rendering — coordinated metro station-area pedestrian integration.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "authority-public-benefit",
    filename: "pedestrian-comfort.webp",
    src: "/images/metrolink/pedestrian-comfort.webp",
    page: "For Public Authorities, MetroLink",
    section: "Public Benefit & Universal Accessibility",
    description:
      "Pedestrian-eye-level architectural visualisation showing senior citizens, a wheelchair user, a parent with a child, and daily commuters moving safely along a wide, sunlit, weather-protected elevated pedestrian walkway.",
    aspectRatio: "16:9",
    alt: "Pedestrian-level architectural rendering showing senior citizens, a wheelchair user, families, and commuters safely using a wide weather-protected metro pedestrian walkway with tactile paving and handrails",
    caption:
      "Concept visualisation — barrier-free, weather-protected public pedestrian access.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "solutions-fob",
    filename: "model-urban.webp",
    src: "/images/metrolink/model-urban.webp",
    page: "Solutions, Home",
    section: "Solution 1 — Elevated Foot Overbridges",
    description:
      "Contemporary elevated pedestrian foot overbridge spanning a wide six-lane Indian arterial boulevard with glazed panoramic lift towers and covered staircases on both footpaths.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a contemporary elevated pedestrian foot overbridge crossing a wide Indian arterial road with glazed lift towers and covered stair cores",
    caption:
      "Concept visualisation — elevated foot overbridge across an arterial carriageway.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "solutions-building-link",
    filename: "vw-solutions-building-link.webp",
    src: "/images/vw-solutions-building-link.webp",
    page: "Solutions, Home",
    section: "Solution 2 — Building-Integrated Metro Connections",
    description:
      "Architectural view showing a stone-and-glass residential/commercial tower podium receiving an elevated steel-and-glass covered pedestrian corridor directly from an elevated metro station.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a residential and commercial building podium directly connected to an elevated metro station through an elevated covered pedestrian corridor",
    caption:
      "Concept visualisation — building-integrated elevated metro connection.",
    status: "generated",
    conceptual: true,
  },
  {
    id: "solutions-covered-walkway",
    filename: "interior-perspective.webp",
    src: "/images/metrolink/interior-perspective.webp",
    page: "Solutions, Home, MetroLink",
    section: "Solution 3 — Covered Pedestrian Walkways",
    description:
      "Airy daylight-filled interior perspective of a weather-protected elevated pedestrian corridor featuring natural daylighting strips, open-sided perforated screens, and cross-ventilation.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a modern weather-protected elevated pedestrian walkway with natural daylighting, perforated side screens, tactile paving, and comfortable circulation",
    caption:
      "Concept visualisation — monsoon-ready covered pedestrian corridor with natural light and ventilation.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "solutions-station-dev-link",
    filename: "podium-interface.webp",
    src: "/images/metrolink/podium-interface.webp",
    page: "Solutions, MetroLink",
    section: "Solution 4 — Station-to-Development Links",
    description:
      "Architectural rendering showing a pedestrian link bridging directly from an elevated metro station concourse across a landscaped road to an adjacent mixed-use commercial building.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of a station-to-development pedestrian link integrating a metro station concourse with a nearby mixed-use building",
    caption:
      "Concept visualisation — direct station concourse to mixed-use development link.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "solutions-step-free",
    filename: "vertical-lift.webp",
    src: "/images/metrolink/vertical-lift.webp",
    page: "Solutions, MetroLink",
    section: "Solution 5 — Step-Free Access Systems",
    description:
      "Glazed vertical passenger lift tower and sheltered street-level accessible plaza linking a landscaped urban footpath directly to an elevated metro pedestrian skywalk.",
    aspectRatio: "16:9",
    alt: "Concept visualisation of an integrated glazed passenger lift tower and barrier-free street plaza connecting ground level to an elevated metro-access walkway",
    caption:
      "Concept visualisation — step-free vertical access core integrated into street-level public realm.",
    status: "retained-existing",
    conceptual: true,
  },
  {
    id: "solutions-urban-corridor",
    filename: "vw-solutions-pedestrian-corridor.webp",
    src: "/images/vw-solutions-pedestrian-corridor.webp",
    page: "Solutions, About, Home",
    section: "Solution 6 — Integrated Urban Pedestrian Corridors & About Hero",
    description:
      "Sweeping contemporary cityscape showing a multi-level integrated urban pedestrian corridor uniting tree-lined public plazas, commercial and residential developments, and an elevated metro station.",
    aspectRatio: "16:9",
    alt: "Illustrative architectural rendering of an integrated urban pedestrian corridor linking landscaped public spaces, mixed-use developments, and elevated metro transit infrastructure",
    caption:
      "Illustrative architectural rendering — integrated multi-block urban pedestrian corridor.",
    status: "generated",
    conceptual: true,
  },
];

export function getVisualAsset(id: string): VisualAssetEntry {
  const found = VISUAL_ASSET_MANIFEST.find((a) => a.id === id);
  if (!found) {
    throw new Error(`Unknown visual asset id: ${id}`);
  }
  return found;
}

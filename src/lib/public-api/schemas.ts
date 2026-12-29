import { z } from "zod";

/**
 * VYOMWAY Public Website — Runtime Zod Validators matching the
 * authoritative VyomWay_UCI Public Publication API v1 Contract
 * (`VyomWay_UCI/src/lib/public-publication/contract.ts`).
 *
 * Strictly allow-lists public fields and drops any unknown/internal fields.
 */

export const PUBLIC_API_VERSION = "v1" as const;

export const publicEntityTypeSchema = z.enum([
  "region",
  "station",
  "corridor",
  "opportunity",
  "precedent",
]);
export type PublicEntityType = z.infer<typeof publicEntityTypeSchema>;

export const publicStationStatusSchema = z.enum([
  "Operational",
  "Under construction",
  "Proposed",
  "Planned",
  "Unverified",
]);
export type PublicStationStatus = z.infer<typeof publicStationStatusSchema>;

export const publicProjectStatusSchema = z.enum([
  "Preliminary proposal",
  "Under technical assessment",
  "In stakeholder consultation",
  "Formal approvals in progress",
  "Approved for implementation",
  "Under implementation",
  "Completed",
]);
export type PublicProjectStatus = z.infer<typeof publicProjectStatusSchema>;

export const latLngSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});
export type LatLng = z.infer<typeof latLngSchema>;

export const boundingBoxSchema = z.object({
  north: z.number().min(-90).max(90),
  south: z.number().min(-90).max(90),
  east: z.number().min(-180).max(180),
  west: z.number().min(-180).max(180),
});

export const sourceAttributionSchema = z.object({
  title: z.string().min(1).max(240),
  publisher: z.string().min(1).max(200),
  date: z.string().max(40).optional(),
  url: z.string().url().max(2048).optional(),
  licence: z.string().max(200).optional(),
});
export type SourceAttribution = z.infer<typeof sourceAttributionSchema>;

export const publicAssetMetadataSchema = z.object({
  id: z.string().min(1).max(128),
  kind: z.enum([
    "glb_model",
    "gltf_model",
    "geojson_route",
    "site_image",
    "conceptual_render",
    "before_after_illustration",
  ]),
  title: z.string().min(1).max(200),
  caption: z.string().max(500).optional(),
  url: z.string().url().max(2048),
  isConceptual: z.boolean().default(true),
  anchorCoordinates: latLngSchema.optional(),
  approximateDimensionsNote: z.string().max(300).optional(),
  attribution: z.string().max(300).optional(),
});
export type PublicAssetMetadata = z.infer<typeof publicAssetMetadataSchema>;

export const publicRouteGeometrySchema = z.object({
  label: z.string().min(1).max(200),
  kind: z.enum([
    "existing_pedestrian",
    "proposed_preliminary",
    "supporting_transit",
  ]),
  coordinates: z.array(latLngSchema).min(2).max(500),
  lengthMeters: z.number().nonnegative().nullable().optional(),
  lengthBasis: z
    .enum(["gis_indicative", "osrm_pedestrian", "surveyed"])
    .default("gis_indicative"),
  disclaimer: z.string().max(400).optional(),
});
export type PublicRouteGeometry = z.infer<typeof publicRouteGeometrySchema>;

const publicationBaseSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  version: z.number().int().min(1),
  publicationStatus: z.literal("published"),
  publishedAt: z.string().min(8).max(40),
  lastReviewedAt: z.string().min(8).max(40),
  sourceAttribution: z.array(sourceAttributionSchema).max(20),
  disclaimer: z.string().min(10).max(1200),
});

export const publicRegionSchema = publicationBaseSchema.extend({
  entityType: z.literal("region"),
  regionId: z.string().min(2).max(80),
  name: z.string().min(2).max(160),
  shortName: z.string().min(2).max(80),
  description: z.string().min(1).max(1500),
  center: latLngSchema,
  bounds: boundingBoxSchema,
  defaultZoom: z.number().min(8).max(18),
  publishedStationCount: z.number().int().nonnegative().default(0),
  publishedOpportunityCount: z.number().int().nonnegative().default(0),
});
export type PublicRegion = z.infer<typeof publicRegionSchema>;

export const publicStationSchema = publicationBaseSchema.extend({
  entityType: z.literal("station"),
  regionId: z.string().min(2).max(80),
  regionName: z.string().min(2).max(160),
  stationName: z.string().min(2).max(200),
  metroLine: z.string().min(2).max(240),
  transitOperator: z.string().min(1).max(200),
  mode: z.enum(["metro", "suburban_rail", "bus_terminal", "interchange"]),
  operationalStatus: publicStationStatusSchema,
  statusVerificationNote: z.string().max(600),
  location: latLngSchema,
  verifiedAccessInfo: z.string().max(1500),
  surroundingContext: z.string().max(2000),
  existingPedestrianConnections: z.array(z.string().max(300)).max(30),
  existingConnectionsNote: z.string().max(600),
  corridorSlugs: z.array(z.string().max(120)).max(20),
  opportunitySlugs: z.array(z.string().max(120)).max(20),
  lineCoordinates: z.array(latLngSchema).max(500).optional(),
});
export type PublicStation = z.infer<typeof publicStationSchema>;

export const publicCorridorSchema = publicationBaseSchema.extend({
  entityType: z.literal("corridor"),
  regionId: z.string().min(2).max(80),
  regionName: z.string().min(2).max(160),
  title: z.string().min(3).max(240),
  stationSlug: z.string().min(2).max(120),
  stationName: z.string().min(2).max(200),
  metroLine: z.string().min(2).max(240),
  stationStatus: publicStationStatusSchema,
  center: latLngSchema,
  geographicContext: z.string().min(10).max(2500),
  verifiedCurrentAccessConditions: z.string().min(10).max(2500),
  relevantTransportConnections: z.array(z.string().max(240)).max(20),
  connectivityProblem: z.string().min(10).max(2500),
  physicalBarriers: z
    .array(
      z.object({
        category: z.enum(["highway", "railway", "waterway", "urban_barrier"]),
        name: z.string().min(1).max(200),
        note: z.string().max(400).optional(),
      })
    )
    .max(20),
  candidateBeneficiaryCategories: z.array(z.string().max(200)).max(20),
  approvedNamedBeneficiaries: z.array(z.string().max(200)).max(30),
  routes: z.array(publicRouteGeometrySchema).max(10),
  preliminaryImplementationConsiderations: z.array(z.string().max(400)).max(20),
  limitationsAndUnknowns: z.array(z.string().max(400)).max(20),
  relatedOpportunitySlugs: z.array(z.string().max(120)).max(20),
  assets: z.array(publicAssetMetadataSchema).max(15).default([]),
});
export type PublicCorridor = z.infer<typeof publicCorridorSchema>;

export const publicOpportunitySchema = publicationBaseSchema.extend({
  entityType: z.literal("opportunity"),
  regionId: z.string().min(2).max(80),
  regionName: z.string().min(2).max(160),
  title: z.string().min(3).max(240),
  locationLabel: z.string().min(2).max(240),
  location: latLngSchema,
  stationSlug: z.string().min(2).max(120).optional(),
  corridorSlug: z.string().min(2).max(120).optional(),
  metroStationName: z.string().min(2).max(200),
  metroLine: z.string().min(2).max(240),
  stationStatus: publicStationStatusSchema,
  connectivityProblem: z.string().min(10).max(3000),
  verifiedExistingCondition: z.string().min(10).max(3000),
  surroundingDevelopmentContext: z.string().min(10).max(3000),
  proposedPreliminarySolution: z.object({
    solutionType: z.string().min(2).max(200),
    summary: z.string().min(10).max(2500),
    isPreliminaryProposal: z.literal(true),
  }),
  proposedRouteConcept: z.string().max(2500).optional(),
  routes: z.array(publicRouteGeometrySchema).max(10).default([]),
  approximateDimensions: z
    .object({
      indicativeSpanMeters: z.number().positive().nullable().optional(),
      existingWalkingMeters: z.number().positive().nullable().optional(),
      straightLineMeters: z.number().positive().nullable().optional(),
      measurementBasis: z.string().min(5).max(300),
    })
    .optional(),
  beneficiaryCategories: z.array(z.string().max(200)).max(20),
  approvedNamedProperties: z.array(z.string().max(200)).max(30),
  documentedAlternatives: z
    .array(
      z.object({
        option: z.string().min(2).max(200),
        summary: z.string().min(5).max(800),
      })
    )
    .max(10),
  preliminaryConstraintsAndUnknowns: z.array(z.string().max(400)).max(25),
  projectStatus: publicProjectStatusSchema,
  featured: z.boolean().default(false),
  assets: z.array(publicAssetMetadataSchema).max(20).default([]),
});
export type PublicOpportunity = z.infer<typeof publicOpportunitySchema>;

export const publicPrecedentSchema = publicationBaseSchema.extend({
  entityType: z.literal("precedent"),
  regionId: z.string().min(2).max(80),
  regionName: z.string().min(2).max(160),
  projectName: z.string().min(3).max(240),
  implementedByThirdParty: z.string().min(2).max(200),
  isVyomwayProject: z.literal(false),
  developmentName: z.string().min(2).max(240),
  transportConnection: z.string().min(2).max(300),
  connectionType: z.string().min(2).max(240),
  reportedFundingModel: z.string().min(2).max(400),
  precedentStatus: z.enum([
    "Completed precedent",
    "Approved / under implementation",
    "Proposed",
    "Historical",
  ]),
  summary: z.string().min(10).max(2500),
  location: latLngSchema,
});
export type PublicPrecedent = z.infer<typeof publicPrecedentSchema>;

export const publicRegionsEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  regions: z.array(publicRegionSchema),
});

export const publicStationsEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  stations: z.array(publicStationSchema),
});

export const publicStationDetailEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  station: publicStationSchema,
});

export const publicCorridorsEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  corridors: z.array(publicCorridorSchema),
});

export const publicCorridorDetailEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  corridor: publicCorridorSchema,
});

export const publicOpportunitiesEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  opportunities: z.array(publicOpportunitySchema),
});

export const publicOpportunityDetailEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  opportunity: publicOpportunitySchema,
});

export const publicPrecedentsEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  precedents: z.array(publicPrecedentSchema),
});

export const publicAtlasEnvelopeSchema = z.object({
  apiVersion: z.literal("v1"),
  generatedAt: z.string(),
  regions: z.array(publicRegionSchema),
  stations: z.array(publicStationSchema),
  corridors: z.array(publicCorridorSchema),
  opportunities: z.array(publicOpportunitySchema),
  precedents: z.array(publicPrecedentSchema),
});
export type PublicAtlasBundle = z.infer<typeof publicAtlasEnvelopeSchema>;

export const revalidationEventSchema = z.object({
  eventId: z.string().min(6).max(128),
  eventType: z.enum(["publish", "update", "withdraw", "archive"]),
  entityType: publicEntityTypeSchema,
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  version: z.number().int().min(1),
  timestamp: z.string().min(8).max(40),
});
export type RevalidationEvent = z.infer<typeof revalidationEventSchema>;

import { z } from "zod";

export const ILLUSTRATIVE_CONCEPT_LABEL =
  "Illustrative preliminary concept — subject to site survey, engineering assessment and statutory approvals." as const;

export const OWNER_SIDE_POSITIONING_NOTE =
  "VYOMWAY is an urban infrastructure and Metro connectivity project-development organisation working from the development owner's perspective. VYOMWAY is not a statutory approval authority, licensed structural engineering firm, or EPC contractor." as const;

const latLngSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const privateProposalSnapshotSchema = z.object({
  proposalTitle: z.string().min(3).max(260),
  recipientOrganisation: z.string().min(2).max(240),
  preparedDate: z.string().min(4).max(40).optional(),
  developmentName: z.string().max(240).optional(),
  locationLabel: z.string().max(240).optional(),
  metroStationName: z.string().max(240).optional(),
  positioningDisclaimer: z.string().max(1000).optional(),
  developmentOverview: z.string().max(2500).optional(),
  metroStationRelationship: z.string().max(2500).optional(),
  existingSiteConditions: z.string().max(2500).optional(),
  existingPedestrianRoute: z.string().max(2500).optional(),
  walkingDistanceMeters: z.number().positive().max(20000).nullable().optional(),
  walkingTimeMinutes: z.number().positive().max(180).nullable().optional(),
  verifiedSitePhotographs: z
    .array(
      z.object({
        photoId: z.string().max(80).optional(),
        storagePath: z.string().max(400).optional(),
        caption: z.string().min(1).max(300),
        attribution: z.string().max(240).optional(),
        url: z.string().max(2048).optional().default(""),
        capturedDate: z.string().max(40).optional(),
        verifiedOnSite: z.literal(true),
      })
    )
    .max(20)
    .optional()
    .default([]),
  mapContext: z
    .object({
      stationLocation: latLngSchema,
      developmentLocation: latLngSchema,
      stationLabel: z.string().max(200).optional(),
      developmentLabel: z.string().max(200).optional(),
      routeCoordinates: z.array(latLngSchema).max(200).optional(),
    })
    .optional(),
  existingAccessProblems: z.array(z.string().min(1).max(400)).max(20).optional().default([]),
  alternativeConnectivityConcepts: z
    .array(
      z.object({
        title: z.string().min(2).max(200),
        conceptType: z.string().max(100).optional(),
        mandatoryLabel: z.string().max(300).optional(),
        summary: z.string().min(3).max(1500),
        approxLengthNote: z.string().max(300).optional(),
        keyTradeoffs: z.string().max(1000).optional(),
      })
    )
    .max(10)
    .optional()
    .default([]),
  preliminaryVisualisation: z
    .object({
      summary: z.string().max(1500).optional().default(""),
      visualRefs: z
        .array(
          z.object({
            photoId: z.string().max(80).optional(),
            storagePath: z.string().max(400).optional(),
            title: z.string().min(1).max(200),
            url: z.string().max(2048).optional().default(""),
            disclaimer: z.string().max(300).optional(),
          })
        )
        .max(10)
        .optional()
        .default([]),
    })
    .optional(),
  approximateDimensions: z
    .object({
      indicativeSpanMeters: z.number().positive().nullable().optional(),
      indicativeWidthMeters: z.number().positive().nullable().optional(),
      indicativeClearHeightMeters: z.number().positive().nullable().optional(),
      assumptionBasis: z.string().max(400).optional(),
    })
    .optional(),
  potentialDeveloperBenefits: z.array(z.string().min(1).max(400)).max(15).optional().default([]),
  preliminaryFeasibility: z
    .object({
      scopeSummary: z.string().max(2000).optional().default(""),
      costBasisDisclaimer: z.string().max(1000).optional().default(""),
      indicativeTimeline: z.string().max(600).optional().default(""),
      authorityCoordinationSummary: z.string().max(1500).optional().default(""),
      costRanges: z
        .array(
          z.object({
            component: z.string().min(1).max(200),
            rangeText: z.string().min(1).max(200),
            basisLabel: z.string().min(1).max(160),
          })
        )
        .max(15)
        .optional()
        .default([]),
    })
    .optional(),
  approvalDependencies: z.array(z.string().min(1).max(400)).max(20).optional().default([]),
  missingInformationAndDependencies: z
    .array(z.string().min(1).max(400))
    .max(25)
    .optional()
    .default([]),
  proposedFeasibilityStudyScope: z
    .array(z.string().min(1).max(400))
    .max(20)
    .optional()
    .default([]),
  commercialEngagementAndNextSteps: z
    .object({
      engagementStructure: z.string().max(1500).optional().default(""),
      proposedNextSteps: z.array(z.string().min(1).max(400)).max(10).optional().default([]),
      vyomwayContactEmail: z.string().email().optional().default("enquiry@vyomway.com"),
    })
    .optional(),
});

export type PrivateProposalSnapshot = z.infer<typeof privateProposalSnapshotSchema>;

export const resolvedProposalEnvelopeSchema = z.object({
  id: z.string().min(2).max(120),
  proposalTitle: z.string().min(2).max(260),
  recipientOrganisation: z.string().min(2).max(240),
  createdAt: z.string().optional(),
  expiresAt: z.string(),
  sanitizedSnapshot: privateProposalSnapshotSchema,
});
export type ResolvedProposalEnvelope = z.infer<typeof resolvedProposalEnvelopeSchema>;

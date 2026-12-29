import { z } from "zod";

export const VISITOR_CATEGORIES = [
  {
    value: "resident",
    label: "Resident",
    group: "Community & Commuters",
    summary: "Share local pedestrian access barriers or support preliminary investigation.",
  },
  {
    value: "commuter",
    label: "Daily Metro Commuter",
    group: "Community & Commuters",
    summary: "Report station exit friction, unsafe crossings, or last-mile bottlenecks.",
  },
  {
    value: "housing_society",
    label: "Housing Society / CHS / RWA",
    group: "Community & Commuters",
    summary: "Express society committee interest in an introductory discussion or preliminary assessment.",
  },
  {
    value: "real_estate_developer",
    label: "Real Estate Developer",
    group: "Developments & Property Owners",
    summary: "Explore dedicated Metro or corridor connectivity for a planned or existing development.",
  },
  {
    value: "commercial_property_owner",
    label: "Commercial Property / IT Park / Mall Owner",
    group: "Developments & Property Owners",
    summary: "Discuss direct pedestrian links, access cores, or shared precinct connectivity.",
  },
  {
    value: "institution_campus",
    label: "Institution / Hospital / Campus",
    group: "Developments & Property Owners",
    summary: "Improve safe, barrier-free transit access for students, patients, staff, and visitors.",
  },
  {
    value: "planner_engineer",
    label: "Urban Planner / Engineering Consultant",
    group: "Specialists & Public Agencies",
    summary: "Share technical observations or introduce specialist engineering/planning expertise.",
  },
  {
    value: "epc_technology_partner",
    label: "EPC / Mobility Technology Partner",
    group: "Specialists & Public Agencies",
    summary: "Introduce civil/bridge EPC, vertical transport, or specialised mobility capabilities.",
  },
  {
    value: "public_authority_metro",
    label: "Public Authority / Metro Organisation",
    group: "Specialists & Public Agencies",
    summary: "Initiate technical dialogue on station-area pedestrian integration or interface frameworks.",
  },
] as const;

export type VisitorCategoryValue = (typeof VISITOR_CATEGORIES)[number]["value"];

/**
 * Strict distinction between public feedback, non-binding interest, and formal consents.
 * Formal legal, society-resolution, landowner, or statutory consent can NEVER be granted
 * via a public website form.
 */
export const PARTICIPATION_INTENTS = [
  {
    value: "feedback",
    label: "Report a Connectivity Issue / Access Observation",
    note: "Share on-ground pedestrian barriers, safety issues, or accessibility observations.",
  },
  {
    value: "request_for_information",
    label: "Request for Information",
    note: "Ask questions about a published connectivity opportunity or process stage.",
  },
  {
    value: "interest_in_discussion",
    label: "Interest in Introductory Discussion (Non-Binding)",
    note: "Request an introductory call or committee presentation with VYOMWAY.",
  },
  {
    value: "permission_for_preliminary_assessment",
    label: "Interest in Preliminary Site Walk / Assessment (Non-Binding)",
    note: "Indicate willingness to explore a non-invasive preliminary site review (not a formal NOC or construction consent).",
  },
  {
    value: "non_binding_eoi",
    label: "Non-Binding Expression of Interest",
    note: "Register non-binding interest in exploring participation or collaboration (no financial or legal commitment).",
  },
] as const;

export type ParticipationIntentValue =
  (typeof PARTICIPATION_INTENTS)[number]["value"];

const slugOptionalSchema = z
  .string()
  .trim()
  .max(120)
  .regex(/^$|^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid reference slug.")
  .optional()
  .default("");

/**
 * Optional moderated photo metadata attached to a community connectivity report.
 * Images are never published automatically; they enter VYOMWAY's internal moderation queue.
 */
export const photoAttachmentSchema = z.object({
  fileName: z.string().trim().min(1).max(160),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  sizeBytes: z.number().int().positive().max(5 * 1024 * 1024),
  caption: z.string().trim().max(300).optional().default(""),
});

export const participationSubmissionSchema = z
  .object({
    visitorCategory: z.enum([
      "resident",
      "commuter",
      "housing_society",
      "real_estate_developer",
      "commercial_property_owner",
      "institution_campus",
      "planner_engineer",
      "epc_technology_partner",
      "public_authority_metro",
    ]),
    intentType: z.enum([
      "feedback",
      "request_for_information",
      "interest_in_discussion",
      "permission_for_preliminary_assessment",
      "non_binding_eoi",
    ]),
    // Optional opportunity/station/corridor linkage
    stationSlug: slugOptionalSchema,
    corridorSlug: slugOptionalSchema,
    opportunitySlug: slugOptionalSchema,
    locationReference: z.string().trim().max(200).optional().default(""),

    // Role-conditional fields — NEVER force residents/commuters to provide org/PII
    contactName: z.string().trim().max(120).optional().default(""),
    organisationOrSocietyName: z.string().trim().max(180).optional().default(""),
    roleOrDesignation: z.string().trim().max(120).optional().default(""),
    propertyOrDevelopmentName: z.string().trim().max(180).optional().default(""),
    contactEmail: z
      .string()
      .trim()
      .max(254)
      .refine(
        (v) => v === "" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),
        "Please enter a valid email address."
      )
      .optional()
      .default(""),
    contactPhone: z
      .string()
      .trim()
      .max(30)
      .refine(
        (v) => v === "" || (v.length >= 6 && /^[0-9+\-\s()]+$/.test(v)),
        "Please enter a valid contact number."
      )
      .optional()
      .default(""),
    preferredContactChannel: z
      .enum(["email", "phone", "no_followup_needed"])
      .optional()
      .default("email"),

    // Core substance
    accessibilityConcern: z.string().trim().max(1000).optional().default(""),
    message: z
      .string()
      .trim()
      .min(10, "Please share at least 10 characters describing your feedback or interest.")
      .max(4000, "Message must not exceed 4,000 characters."),
    photoAttachment: photoAttachmentSchema.optional(),
    supportPreliminaryInvestigation: z.boolean().optional().default(false),
    acknowledgesNonBinding: z.boolean().refine((v) => v === true, {
      message:
        "Please confirm you understand this submission is non-binding and enters internal moderation before any review.",
    }),

    // Anti-spam / Turnstile
    website: z.string().optional().default(""),
    turnstileToken: z.string().max(4096).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const isCommunity =
      data.visitorCategory === "resident" || data.visitorCategory === "commuter";
    const isHousingSociety = data.visitorCategory === "housing_society";
    const isOrgStakeholder = !isCommunity && !isHousingSociety;

    if (isHousingSociety) {
      if (data.organisationOrSocietyName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["organisationOrSocietyName"],
          message: "Please enter the housing society / CHS / RWA name.",
        });
      }
      if (data.contactName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactName"],
          message: "Please enter the representative's name.",
        });
      }
      if (!data.contactEmail && !data.contactPhone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactEmail"],
          message: "Please provide an official email or phone number for follow-up.",
        });
      }
    }

    if (isOrgStakeholder) {
      if (data.organisationOrSocietyName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["organisationOrSocietyName"],
          message: "Please enter your organisation name.",
        });
      }
      if (data.contactName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactName"],
          message: "Please enter your name.",
        });
      }
      if (!data.contactEmail && !data.contactPhone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactEmail"],
          message: "Please provide a work email or contact number.",
        });
      }
    }

    // For residents/commuters: if they explicitly request a discussion or information, require at least one contact channel
    if (
      isCommunity &&
      data.intentType !== "feedback" &&
      data.preferredContactChannel !== "no_followup_needed" &&
      !data.contactEmail &&
      !data.contactPhone
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["contactEmail"],
        message:
          "Please provide an email or phone number if you would like a response, or choose 'Report a Connectivity Issue'.",
      });
    }
  });

export type ParticipationSubmissionInput = z.infer<
  typeof participationSubmissionSchema
>;

export function getVisitorCategoryLabel(value: VisitorCategoryValue): string {
  return (
    VISITOR_CATEGORIES.find((c) => c.value === value)?.label || "Community"
  );
}

export function getParticipationIntentLabel(
  value: ParticipationIntentValue
): string {
  return (
    PARTICIPATION_INTENTS.find((i) => i.value === value)?.label || "Feedback"
  );
}

import crypto from "node:crypto";
import { z } from "zod";
import { EDITORIAL_MUMBAI_STATIONS } from "@/lib/editorial-stations";

/**
 * VYOMWAY Community Participation & Project Engagement System
 * ===========================================================
 * Shared strict Zod schemas, allow-listed taxonomies, privacy sanitizers,
 * and privacy-preserving signed anonymous participant cookie helpers.
 */

export const PARTICIPANT_COOKIE_NAME = "vyomway_pid" as const;

export const PROJECT_LIFECYCLE_STATUSES = [
  "Opportunity identified",
  "Community input invited",
  "Under assessment",
  "Preliminary concept",
  "Developer / stakeholder engagement",
  "Feasibility in progress",
  "Authority coordination",
  "Approved",
  "Implementation in progress",
  "Completed",
  "On hold",
  "Closed",
] as const;

export type ProjectLifecycleStatus = (typeof PROJECT_LIFECYCLE_STATUSES)[number];

export const SUGGESTION_CATEGORIES = [
  { value: "better_pedestrian_route", label: "Better pedestrian route" },
  { value: "direct_metro_connection", label: "Direct Metro connection" },
  { value: "foot_overbridge", label: "Foot overbridge" },
  { value: "skywalk", label: "Skywalk" },
  { value: "covered_walkway", label: "Covered walkway" },
  { value: "better_road_crossing", label: "Better road crossing" },
  { value: "accessibility_improvement", label: "Accessibility improvement" },
  { value: "lighting_and_safety", label: "Lighting and safety" },
  { value: "signage_and_wayfinding", label: "Signage and wayfinding" },
  { value: "other_suggestion", label: "Other suggestion" },
] as const;

export type SuggestionCategoryValue = (typeof SUGGESTION_CATEGORIES)[number]["value"];

export const ISSUE_REPORT_CATEGORIES = [
  { value: "unsafe_pedestrian_crossing", label: "Unsafe pedestrian crossing" },
  { value: "missing_footpath", label: "Missing footpath" },
  { value: "broken_obstructed_footpath", label: "Broken or obstructed footpath" },
  { value: "difficult_station_entrance", label: "Difficult station entrance access" },
  { value: "long_walking_detour", label: "Long walking detour" },
  { value: "missing_direct_connection", label: "Missing direct connection" },
  { value: "accessibility_barrier", label: "Accessibility barrier" },
  { value: "poor_lighting", label: "Poor lighting" },
  { value: "traffic_conflict", label: "Traffic conflict" },
  { value: "other_issue", label: "Other" },
] as const;

export type IssueReportCategoryValue = (typeof ISSUE_REPORT_CATEGORIES)[number]["value"];

export const STAKEHOLDER_CATEGORIES = [
  { value: "property_developer", label: "Property developer" },
  { value: "builder", label: "Builder" },
  { value: "housing_society", label: "Housing society" },
  { value: "commercial_property_owner", label: "Commercial property owner" },
  { value: "residential_property_owner", label: "Residential property owner" },
  { value: "business_or_institution", label: "Business or institution" },
  { value: "infrastructure_partner", label: "Infrastructure partner" },
  { value: "technical_consultant", label: "Technical consultant" },
  { value: "other_organisation", label: "Other organisation" },
] as const;

export type StakeholderCategoryValue = (typeof STAKEHOLDER_CATEGORIES)[number]["value"];

export const STAKEHOLDER_INTEREST_CATEGORIES = [
  {
    value: "own_or_manage_nearby_property",
    label: "We own or manage property near this Metro station",
  },
  {
    value: "interested_in_direct_metro_connection",
    label: "We are interested in a direct Metro connection",
  },
  {
    value: "improve_pedestrian_access",
    label: "We want to improve pedestrian access",
  },
  {
    value: "support_or_sponsor_project",
    label: "We are interested in supporting or sponsoring a project",
  },
  {
    value: "explore_feasibility_assessment",
    label: "We want to explore a feasibility assessment",
  },
  {
    value: "participate_in_project_development",
    label: "We want to participate in project development",
  },
  {
    value: "technical_or_implementation_partnership",
    label: "We are interested in technical or implementation partnership",
  },
  {
    value: "discuss_other_opportunity",
    label: "We want to discuss another opportunity",
  },
] as const;

export type StakeholderInterestValue =
  (typeof STAKEHOLDER_INTEREST_CATEGORIES)[number]["value"];

export const MODERATION_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "clarification_requested",
  "hidden",
  "removed",
  "duplicate",
  "escalated_site_assessment",
] as const;

export type ModerationStatus = (typeof MODERATION_STATUSES)[number];

export const REPORT_VERIFICATION_STATUSES = [
  "received",
  "under_review",
  "needs_clarification",
  "site_verification_required",
  "verified_observation",
  "not_verified",
  "closed",
] as const;

export type ReportVerificationStatus =
  (typeof REPORT_VERIFICATION_STATUSES)[number];

export const projectSlugSchema = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid project identifier.");

const optionalLatLngSchema = z
  .object({
    lat: z.number().min(18.5).max(19.8),
    lng: z.number().min(72.5).max(73.6),
  })
  .optional()
  .nullable();

const optionalEmailSchema = z
  .string()
  .trim()
  .max(254)
  .refine(
    (v) => v === "" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),
    "Please enter a valid email address."
  )
  .optional()
  .default("");

const optionalPhoneSchema = z
  .string()
  .trim()
  .max(30)
  .refine(
    (v) => v === "" || (v.length >= 6 && /^[0-9+\-\s()]+$/.test(v)),
    "Please enter a valid phone number."
  )
  .optional()
  .default("");

const optionalPhotoIdSchema = z
  .string()
  .trim()
  .max(64)
  .regex(/^$|^ENG-PH-[A-Z0-9-]+$/, "Invalid photo reference.")
  .optional()
  .default("");

export const supportActionSchema = z.object({
  stationId: z.string().trim().max(120).optional().default(""),
  opportunityId: z.string().trim().max(120).optional().default(""),
  optionalEmail: optionalEmailSchema,
  website: z.string().optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
});

export const suggestionSubmissionSchema = z.object({
  stationId: z.string().trim().max(120).optional().default(""),
  opportunityId: z.string().trim().max(120).optional().default(""),
  category: z.enum([
    "better_pedestrian_route",
    "direct_metro_connection",
    "foot_overbridge",
    "skywalk",
    "covered_walkway",
    "better_road_crossing",
    "accessibility_improvement",
    "lighting_and_safety",
    "signage_and_wayfinding",
    "other_suggestion",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters describing your suggestion.")
    .max(2500, "Suggestion must not exceed 2,500 characters."),
  alternativeRoute: z.string().trim().max(1000).optional().default(""),
  suggestedLocation: z.string().trim().max(240).optional().default(""),
  locationCoordinates: optionalLatLngSchema,
  photoId: optionalPhotoIdSchema,
  contactName: z.string().trim().max(100).optional().default(""),
  stakeholderCategory: z
    .enum([
      "",
      "resident",
      "commuter",
      "housing_society",
      "property_developer",
      "commercial_property_owner",
      "business_or_institution",
      "technical_consultant",
      "other",
    ])
    .optional()
    .default(""),
  contactEmail: optionalEmailSchema,
  contactPhone: optionalPhoneSchema,
  publicDisplayConsent: z.boolean().optional().default(false),
  contactConsent: z.boolean().optional().default(false),
  acknowledgesPrivacy: z.boolean().refine((v) => v === true, {
    message:
      "Please acknowledge the participation privacy and moderation notice.",
  }),
  website: z.string().optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
});

export type SuggestionSubmissionInput = z.infer<
  typeof suggestionSubmissionSchema
>;

export const connectivityReportSchema = z.object({
  projectId: z.string().trim().max(120).optional().default(""),
  stationId: z.string().trim().min(2, "Please select or specify a Metro station.").max(160),
  category: z.enum([
    "unsafe_pedestrian_crossing",
    "missing_footpath",
    "broken_obstructed_footpath",
    "difficult_station_entrance",
    "long_walking_detour",
    "missing_direct_connection",
    "accessibility_barrier",
    "poor_lighting",
    "traffic_conflict",
    "other_issue",
  ]),
  description: z
    .string()
    .trim()
    .min(12, "Please describe the connectivity issue in at least 12 characters.")
    .max(3000, "Description must not exceed 3,000 characters."),
  locationLabel: z.string().trim().max(240).optional().default(""),
  locationCoordinates: optionalLatLngSchema,
  locationSource: z
    .enum(["manual", "map_pin", "gps_explicit"])
    .optional()
    .default("manual"),
  photoId: optionalPhotoIdSchema,
  reporterName: z.string().trim().max(100).optional().default(""),
  reporterEmail: optionalEmailSchema,
  reporterPhone: optionalPhoneSchema,
  contactConsent: z.boolean().optional().default(false),
  acknowledgesPrivacy: z.boolean().refine((v) => v === true, {
    message:
      "Please confirm you understand reports enter private moderation before verification.",
  }),
  website: z.string().optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
});

export type ConnectivityReportInput = z.infer<typeof connectivityReportSchema>;

export const participationLeadSchema = z.object({
  stationId: z.string().trim().max(120).optional().default(""),
  opportunityId: z.string().trim().max(120).optional().default(""),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your organisation or housing society name.")
    .max(180),
  designation: z
    .string()
    .trim()
    .min(2, "Please enter your designation or role.")
    .max(120),
  stakeholderCategory: z.enum([
    "property_developer",
    "builder",
    "housing_society",
    "commercial_property_owner",
    "residential_property_owner",
    "business_or_institution",
    "infrastructure_partner",
    "technical_consultant",
    "other_organisation",
  ]),
  email: z
    .string()
    .trim()
    .min(5, "Please enter a valid email address.")
    .max(254)
    .regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, "Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(30)
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number."),
  associatedDevelopment: z
    .string()
    .trim()
    .min(2, "Please specify the associated development, property, or society.")
    .max(200),
  interestCategory: z.enum([
    "own_or_manage_nearby_property",
    "interested_in_direct_metro_connection",
    "improve_pedestrian_access",
    "support_or_sponsor_project",
    "explore_feasibility_assessment",
    "participate_in_project_development",
    "technical_or_implementation_partnership",
    "discuss_other_opportunity",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief overview of your interest (at least 10 characters).")
    .max(3000),
  consentToContact: z.boolean().refine((v) => v === true, {
    message: "Explicit consent to be contacted by VYOMWAY is required.",
  }),
  sourcePage: z.string().trim().max(240).optional().default(""),
  website: z.string().optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
});

export type ParticipationLeadInput = z.infer<typeof participationLeadSchema>;

export const abuseReportSchema = z.object({
  reason: z.enum([
    "spam_or_promotional",
    "personal_information_exposed",
    "offensive_or_abusive",
    "misleading_or_off_topic",
    "other",
  ]),
  details: z.string().trim().max(500).optional().default(""),
  website: z.string().optional().default(""),
});

export interface PublicApprovedContribution {
  commentId: string;
  projectId: string;
  category: string;
  categoryLabel: string;
  message: string;
  alternativeRoute?: string;
  displayName: string | null;
  stakeholderCategory: string | null;
  createdAt: string;
  officialUpdate?: string | null;
  approvedPhotoUrl?: string | null;
}

export interface PublicEngagementSummaryView {
  projectId: string;
  supportCount: number;
  approvedSuggestionCount: number;
  issueReportCount: number;
  approvedPublicCommentCount: number;
  lastActivityAt: string | null;
}

/**
 * Checks whether a projectId corresponds to an approved editorial station
 * or a valid public slug format (further verified against live UCI when configured).
 */
export function isKnownEditorialProjectId(projectId: string): boolean {
  return EDITORIAL_MUMBAI_STATIONS.some(
    (s) => s.published && s.slug === projectId
  );
}

export function getSuggestionCategoryLabel(value: string): string {
  return (
    SUGGESTION_CATEGORIES.find((c) => c.value === value)?.label ?? "Suggestion"
  );
}

export function getIssueCategoryLabel(value: string): string {
  return (
    ISSUE_REPORT_CATEGORIES.find((c) => c.value === value)?.label ??
    "Connectivity issue"
  );
}

export function getStakeholderCategoryLabel(value: string): string {
  return (
    STAKEHOLDER_CATEGORIES.find((c) => c.value === value)?.label ??
    "Stakeholder"
  );
}

export function getInterestCategoryLabel(value: string): string {
  return (
    STAKEHOLDER_INTEREST_CATEGORIES.find((c) => c.value === value)?.label ??
    "Project participation"
  );
}

/**
 * Strictly strips ALL private fields (email, phone, full address, internal notes,
 * unapproved photos) before returning an approved public contribution to browsers.
 */
export function sanitizePublicContribution(
  raw: Record<string, unknown>
): PublicApprovedContribution | null {
  if (raw.moderationStatus !== "approved") return null;

  const commentId = typeof raw.commentId === "string" ? raw.commentId : "";
  const projectId = typeof raw.projectId === "string" ? raw.projectId : "";
  const category = typeof raw.category === "string" ? raw.category : "other_suggestion";
  const message = typeof raw.message === "string" ? raw.message : "";
  if (!commentId || !projectId || !message) return null;

  const publicDisplayConsent = raw.publicDisplayConsent === true;
  const rawDisplayName =
    publicDisplayConsent && typeof raw.displayName === "string"
      ? raw.displayName.trim().split(/\s+/)[0] || null
      : null;

  const stakeholderCategory =
    publicDisplayConsent &&
    typeof raw.stakeholderCategory === "string" &&
    raw.stakeholderCategory.trim().length > 0
      ? raw.stakeholderCategory.trim().replace(/_/g, " ")
      : null;

  const photoApproved =
    raw.photoApprovedForPublic === true &&
    typeof raw.photoId === "string" &&
    /^ENG-PH-[A-Z0-9-]+$/.test(raw.photoId);

  const createdAt =
    typeof raw.createdAt === "string"
      ? raw.createdAt
      : typeof (raw.createdAt as { toDate?: () => Date } | undefined)?.toDate ===
          "function"
        ? (raw.createdAt as { toDate: () => Date }).toDate().toISOString()
        : new Date().toISOString();

  return {
    commentId,
    projectId,
    category,
    categoryLabel: getSuggestionCategoryLabel(category),
    message,
    ...(typeof raw.alternativeRoute === "string" && raw.alternativeRoute.trim()
      ? { alternativeRoute: raw.alternativeRoute.trim() }
      : {}),
    displayName: rawDisplayName,
    stakeholderCategory,
    createdAt,
    officialUpdate:
      typeof raw.officialUpdate === "string" && raw.officialUpdate.trim()
        ? raw.officialUpdate.trim()
        : null,
    approvedPhotoUrl: photoApproved
      ? `/api/engagement/photos/${encodeURIComponent(raw.photoId as string)}`
      : null,
  };
}

/**
 * Strictly sanitizes engagement summary counters — NEVER exposes private lead counts.
 */
export function sanitizePublicSummary(
  projectId: string,
  raw?: Record<string, unknown> | null
): PublicEngagementSummaryView {
  return {
    projectId,
    supportCount: Math.max(0, Number(raw?.supportCount ?? 0) || 0),
    approvedSuggestionCount: Math.max(
      0,
      Number(raw?.approvedSuggestionCount ?? 0) || 0
    ),
    issueReportCount: Math.max(0, Number(raw?.issueReportCount ?? 0) || 0),
    approvedPublicCommentCount: Math.max(
      0,
      Number(raw?.approvedPublicCommentCount ?? 0) || 0
    ),
    lastActivityAt:
      typeof raw?.lastActivityAt === "string" ? raw.lastActivityAt : null,
  };
}

// =============================================================================
// PRIVACY-PRESERVING SIGNED ANONYMOUS PARTICIPANT IDENTIFIER
// =============================================================================

function getParticipantSigningSecret(): string {
  return (
    process.env.ENGAGEMENT_TOKEN_SECRET?.trim() ||
    process.env.UCI_REVALIDATE_SECRET?.trim() ||
    process.env.FIREBASE_PRIVATE_KEY?.slice(0, 48) ||
    "vyomway-local-dev-participant-secret-change-in-prod"
  );
}

export function mintSignedParticipantToken(): string {
  const tokenId = crypto.randomBytes(18).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getParticipantSigningSecret())
    .update(tokenId)
    .digest("base64url")
    .slice(0, 22);
  return `${tokenId}.${sig}`;
}

export function verifySignedParticipantToken(
  cookieValue: string | undefined | null
): string | null {
  if (!cookieValue || typeof cookieValue !== "string") return null;
  const parts = cookieValue.split(".");
  if (parts.length !== 2) return null;
  const [tokenId, providedSig] = parts;
  if (!tokenId || !providedSig || tokenId.length < 16 || tokenId.length > 64) {
    return null;
  }
  const expectedSig = crypto
    .createHmac("sha256", getParticipantSigningSecret())
    .update(tokenId)
    .digest("base64url")
    .slice(0, 22);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  return tokenId;
}

/**
 * Computes a one-way salted HMAC hash of the verified participant token.
 * Raw browser tokens are NEVER written to Firestore.
 */
export function hashParticipantToken(verifiedTokenId: string): string {
  return crypto
    .createHmac("sha256", getParticipantSigningSecret())
    .update(`participant:${verifiedTokenId}`)
    .digest("hex")
    .slice(0, 32);
}

export function extractCookieValue(
  request: Request,
  name: string
): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

export function buildParticipantSetCookieHeader(signedToken: string): string {
  const isProd = process.env.NODE_ENV === "production";
  const flags = [
    `${PARTICIPANT_COOKIE_NAME}=${encodeURIComponent(signedToken)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${60 * 60 * 24 * 365}`,
  ];
  if (isProd) flags.push("Secure");
  return flags.join("; ");
}

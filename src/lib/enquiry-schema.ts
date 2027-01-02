import { z } from "zod";

export const ENQUIRY_ROUTES = [
  { value: "project_enquiry", label: "Project Enquiry" },
  { value: "public_authority", label: "Public Authority Engagement" },
  { value: "technical_partnership", label: "Technical Partnership" },
] as const;

export const AUTHORITY_ENGAGEMENT_TOPICS = [
  { value: "introductory_meeting", label: "Introductory meeting" },
  { value: "technical_discussion", label: "Technical discussion" },
  { value: "pilot_catchment_assessment", label: "Pilot catchment assessment" },
  { value: "policy_framework_discussion", label: "Policy framework discussion" },
] as const;

export const TECHNICAL_PARTNER_CAPABILITIES = [
  { value: "structural_bridge_engineering", label: "Structural & Bridge Engineering" },
  { value: "architecture_urban_design", label: "Architecture & Urban Design" },
  { value: "traffic_pedestrian_planning", label: "Traffic & Pedestrian Planning" },
  { value: "epc_civil_fabrication", label: "EPC / Civil Construction & Steel Fabrication" },
  { value: "lifts_vertical_transport", label: "Lifts, Escalators & Vertical Transport" },
  { value: "operations_maintenance", label: "Operations, Facility Management & Monitoring" },
  { value: "other_specialist", label: "Other Specialist Consultant / Partner" },
] as const;

export const ORGANISATION_TYPES = [
  { value: "real_estate_developer", label: "Real Estate Developer" },
  { value: "township_commercial", label: "Township / Commercial / Housing Society" },
  { value: "government_public_authority", label: "Government / Public Authority" },
  { value: "metro_transport_organisation", label: "Metro / Transport Organisation" },
  { value: "engineering_consultant", label: "Engineering / Architecture Consultant" },
  { value: "epc_contractor", label: "EPC Contractor" },
  { value: "technology_provider", label: "Lift / O&M / Technology Provider" },
  { value: "other", label: "Other" },
] as const;

export const PROJECT_STAGES = [
  { value: "concept_early_planning", label: "Concept / Early Planning" },
  { value: "development_planning", label: "Development Planning" },
  { value: "design_stage", label: "Design Stage" },
  { value: "existing_development", label: "Existing Development / Society" },
  { value: "tender_implementation", label: "Tender / Implementation Stage" },
  { value: "general_enquiry", label: "General Enquiry" },
] as const;

export const REQUIREMENT_NATURES = [
  { value: "metro_connectivity", label: "Direct Metro Connectivity" },
  { value: "elevated_walkway_skywalk", label: "Pedestrian FOB / Elevated Walkway" },
  {
    value: "integrated_access_infrastructure",
    label: "Covered Walkway / Integrated Development Access",
  },
  {
    value: "automated_passenger_system",
    label: "Step-Free / Vertical Access Systems",
  },
  { value: "custom_infrastructure", label: "Redevelopment / Mixed-Use Access" },
  {
    value: "engineering_epc_partnership",
    label: "Engineering / Consultant / EPC Collaboration",
  },
  { value: "other", label: "Other" },
] as const;

export const DEVELOPER_REQUEST_INTENTS = [
  { value: "initial_discussion", label: "Initial discussion" },
  { value: "site_walkthrough", label: "Site walkthrough" },
  {
    value: "preliminary_connectivity_assessment",
    label: "Preliminary connectivity assessment",
  },
  { value: "paid_feasibility_proposal", label: "Detailed feasibility stage" },
] as const;

export const PREFERRED_CONTACT_METHODS = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "video_meeting", label: "Video meeting" },
  { value: "in_person", label: "In-person meeting" },
] as const;

export const DEVELOPMENT_TYPES = [
  { value: "residential", label: "Residential Development / Housing Society" },
  { value: "commercial_office", label: "Commercial / IT Park / Office Tower" },
  { value: "mixed_use", label: "Mixed-Use Development" },
  { value: "township", label: "Integrated Township" },
  { value: "retail_hospitality", label: "Retail / Mall / Hospitality" },
  { value: "institutional", label: "Institutional / Healthcare / Campus" },
  { value: "other", label: "Other" },
] as const;

export const NEIGHBOURING_BENEFIT_OPTIONS = [
  { value: "yes_multiple", label: "Yes — neighbouring developments may also benefit" },
  { value: "possibly", label: "Possibly — needs corridor assessment" },
  { value: "single_property", label: "Primarily our property" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const SHARED_FUNDING_INTEREST_OPTIONS = [
  { value: "open_to_shared", label: "Open to shared multi-beneficiary funding" },
  { value: "anchor_participant", label: "Interested in participating as an anchor" },
  { value: "exploring_models", label: "Exploring funding & commercial structures" },
  { value: "not_applicable", label: "Not applicable / Institutional enquiry" },
] as const;

export type EnquiryRouteValue = (typeof ENQUIRY_ROUTES)[number]["value"];
export type AuthorityEngagementTopicValue =
  (typeof AUTHORITY_ENGAGEMENT_TOPICS)[number]["value"];
export type TechnicalPartnerCapabilityValue =
  (typeof TECHNICAL_PARTNER_CAPABILITIES)[number]["value"];
export type OrganisationTypeValue = (typeof ORGANISATION_TYPES)[number]["value"];
export type ProjectStageValue = (typeof PROJECT_STAGES)[number]["value"];
export type RequirementNatureValue = (typeof REQUIREMENT_NATURES)[number]["value"];
export type DeveloperRequestIntentValue =
  (typeof DEVELOPER_REQUEST_INTENTS)[number]["value"];
export type PreferredContactMethodValue =
  (typeof PREFERRED_CONTACT_METHODS)[number]["value"];
export type DevelopmentTypeValue = (typeof DEVELOPMENT_TYPES)[number]["value"];
export type NeighbouringBenefitValue =
  (typeof NEIGHBOURING_BENEFIT_OPTIONS)[number]["value"];
export type SharedFundingInterestValue =
  (typeof SHARED_FUNDING_INTEREST_OPTIONS)[number]["value"];

const attachmentMetadataSchema = z
  .object({
    fileName: z.string().trim().min(1).max(200),
    mimeType: z.enum([
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ]),
    sizeBytes: z.number().int().positive().max(10_485_760),
  })
  .optional()
  .nullable();

export const enquirySchema = z.object({
  enquiryRoute: z
    .enum(["project_enquiry", "public_authority", "technical_partnership"])
    .optional()
    .default("project_enquiry"),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must not exceed 120 characters."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your organisation, society, or firm name.")
    .max(160, "Organisation name must not exceed 160 characters."),
  designation: z
    .string()
    .trim()
    .min(2, "Please enter your role or designation.")
    .max(120, "Role must not exceed 120 characters."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  contactNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(30, "Phone number must not exceed 30 characters.")
    .regex(
      /^[0-9+\-\s()]+$/,
      "Phone number may contain only digits, spaces, +, -, and parentheses."
    ),
  organisationType: z
    .enum(
      [
        "real_estate_developer",
        "township_commercial",
        "government_public_authority",
        "metro_transport_organisation",
        "engineering_consultant",
        "epc_contractor",
        "technology_provider",
        "other",
      ],
      {
        errorMap: () => ({ message: "Please select your organisation type." }),
      }
    )
    .default("real_estate_developer"),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter the property location, city, or geographical coverage.")
    .max(160, "Location must not exceed 160 characters."),
  projectName: z
    .string()
    .trim()
    .max(160, "Development or project name must not exceed 160 characters.")
    .optional()
    .default(""),
  metroStation: z
    .string()
    .trim()
    .max(160, "Nearest metro station must not exceed 160 characters.")
    .optional()
    .default(""),
  authorityEngagementType: z
    .enum([
      "",
      "introductory_meeting",
      "technical_discussion",
      "pilot_catchment_assessment",
      "policy_framework_discussion",
    ])
    .optional()
    .default(""),
  partnerCapability: z.string().trim().max(160).optional().default(""),
  geographicalCoverage: z.string().trim().max(160).optional().default(""),
  attachmentMetadata: attachmentMetadataSchema,
  requirementNature: z
    .enum(
      [
        "metro_connectivity",
        "elevated_walkway_skywalk",
        "integrated_access_infrastructure",
        "automated_passenger_system",
        "custom_infrastructure",
        "engineering_epc_partnership",
        "other",
      ],
      {
        errorMap: () => ({
          message: "Please select the type of connectivity interest.",
        }),
      }
    )
    .default("metro_connectivity"),
  requestIntent: z
    .enum([
      "initial_discussion",
      "site_walkthrough",
      "preliminary_connectivity_assessment",
      "paid_feasibility_proposal",
    ])
    .optional()
    .default("initial_discussion"),
  preferredContactMethod: z
    .enum(["email", "phone", "video_meeting", "in_person"])
    .optional()
    .default("email"),
  proposalReferenceId: z.string().trim().max(120).optional().default(""),
  developmentType: z
    .enum([
      "residential",
      "commercial_office",
      "mixed_use",
      "township",
      "retail_hospitality",
      "institutional",
      "other",
    ])
    .optional()
    .default("mixed_use"),
  neighbouringPropertiesBenefit: z
    .enum(["yes_multiple", "possibly", "single_property", "unsure"])
    .optional()
    .default("possibly"),
  sharedFundingInterest: z
    .enum([
      "open_to_shared",
      "anchor_participant",
      "exploring_models",
      "not_applicable",
    ])
    .optional()
    .default("exploring_models"),
  approxDistance: z
    .string()
    .trim()
    .max(100, "Approximate distance note must not exceed 100 characters.")
    .optional()
    .default(""),
  projectStage: z
    .enum(
      [
        "concept_early_planning",
        "development_planning",
        "design_stage",
        "existing_development",
        "tender_implementation",
        "general_enquiry",
      ],
      {
        errorMap: () => ({ message: "Please select the current project stage." }),
      }
    )
    .default("concept_early_planning"),
  description: z
    .string()
    .trim()
    .min(
      10,
      "Please share a brief description (at least 10 characters)."
    )
    .max(4000, "Description must not exceed 4,000 characters."),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function getEnquiryRouteLabel(value: EnquiryRouteValue): string {
  return ENQUIRY_ROUTES.find((item) => item.value === value)?.label || "Project Enquiry";
}

export function getOrganisationTypeLabel(value: OrganisationTypeValue): string {
  return (
    ORGANISATION_TYPES.find((item) => item.value === value)?.label || "Other"
  );
}

export function getProjectStageLabel(value: ProjectStageValue): string {
  return (
    PROJECT_STAGES.find((item) => item.value === value)?.label ||
    "General Enquiry"
  );
}

export function getRequirementNatureLabel(value: RequirementNatureValue): string {
  return (
    REQUIREMENT_NATURES.find((item) => item.value === value)?.label || "Other"
  );
}

export function getDeveloperRequestIntentLabel(
  value: DeveloperRequestIntentValue
): string {
  return (
    DEVELOPER_REQUEST_INTENTS.find((item) => item.value === value)?.label ||
    "Initial discussion"
  );
}

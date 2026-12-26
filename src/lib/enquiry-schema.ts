import { z } from "zod";

export const ORGANISATION_TYPES = [
  { value: "real_estate_developer", label: "Real Estate Developer" },
  { value: "township_commercial", label: "Township / Commercial Development" },
  { value: "government_public_authority", label: "Government / Public Authority" },
  { value: "metro_transport_organisation", label: "Metro / Transport Organisation" },
  { value: "engineering_consultant", label: "Engineering Consultant" },
  { value: "epc_contractor", label: "EPC Contractor" },
  { value: "technology_provider", label: "Technology Provider" },
  { value: "other", label: "Other" },
] as const;

export const PROJECT_STAGES = [
  { value: "concept_early_planning", label: "Concept / Early Planning" },
  { value: "development_planning", label: "Development Planning" },
  { value: "design_stage", label: "Design Stage" },
  { value: "existing_development", label: "Existing Development" },
  { value: "tender_implementation", label: "Tender / Implementation Stage" },
  { value: "general_enquiry", label: "General Enquiry" },
] as const;

export const REQUIREMENT_NATURES = [
  { value: "metro_connectivity", label: "Metro Connectivity" },
  { value: "elevated_walkway_skywalk", label: "Elevated Walkway / Skywalk" },
  {
    value: "integrated_access_infrastructure",
    label: "Integrated Access Infrastructure",
  },
  {
    value: "automated_passenger_system",
    label: "Automated Passenger System",
  },
  { value: "custom_infrastructure", label: "Custom Infrastructure" },
  {
    value: "engineering_epc_partnership",
    label: "Engineering / EPC Partnership",
  },
  { value: "other", label: "Other" },
] as const;

export type OrganisationTypeValue = (typeof ORGANISATION_TYPES)[number]["value"];
export type ProjectStageValue = (typeof PROJECT_STAGES)[number]["value"];
export type RequirementNatureValue = (typeof REQUIREMENT_NATURES)[number]["value"];

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must not exceed 120 characters."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your organisation name.")
    .max(160, "Organisation name must not exceed 160 characters."),
  designation: z
    .string()
    .trim()
    .min(2, "Please enter your role or designation.")
    .max(120, "Designation must not exceed 120 characters."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(254, "Email address is too long."),
  contactNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid contact number.")
    .max(30, "Contact number must not exceed 30 characters.")
    .regex(
      /^[0-9+\-\s()]+$/,
      "Contact number may contain only digits, spaces, +, -, and parentheses."
    ),
  organisationType: z.enum(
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
  ),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter the city, corridor, or project location.")
    .max(160, "Project location must not exceed 160 characters."),
  projectName: z
    .string()
    .trim()
    .min(2, "Please enter the development or project name.")
    .max(160, "Development or project name must not exceed 160 characters."),
  requirementNature: z.enum(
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
        message: "Please select the nature of the connectivity requirement.",
      }),
    }
  ),
  approxDistance: z
    .string()
    .trim()
    .max(100, "Approximate distance note must not exceed 100 characters.")
    .optional()
    .default(""),
  projectStage: z.enum(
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
  ),
  description: z
    .string()
    .trim()
    .min(
      10,
      "Please describe your connectivity requirement (at least 10 characters)."
    )
    .max(4000, "Description must not exceed 4,000 characters."),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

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

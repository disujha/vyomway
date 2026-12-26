import { z } from "zod";

export const ENQUIRY_CATEGORIES = [
  {
    value: "developer_township",
    label: "Developer / Township Project",
    routedTo: "projects@vyomway.com",
    shortKey: "developer",
  },
  {
    value: "government_public",
    label: "Government / Public Infrastructure",
    routedTo: "government@vyomway.com",
    shortKey: "government",
  },
  {
    value: "engineering_epc",
    label: "Engineering / EPC Partnership",
    routedTo: "partners@vyomway.com",
    shortKey: "partnership",
  },
  {
    value: "general",
    label: "General Enquiry",
    routedTo: "info@vyomway.com",
    shortKey: "general",
  },
] as const;

export type EnquiryCategoryValue = (typeof ENQUIRY_CATEGORIES)[number]["value"];

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must not exceed 120 characters."),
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
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(254, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must not exceed 30 characters.")
    .regex(
      /^[0-9+\-\s()]*$/,
      "Phone number may contain only digits, spaces, +, -, and parentheses."
    )
    .optional()
    .default(""),
  category: z.enum(
    ["developer_township", "government_public", "engineering_epc", "general"],
    {
      errorMap: () => ({ message: "Please select an enquiry category." }),
    }
  ),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please specify the city, region, or corridor.")
    .max(160, "Project location must not exceed 160 characters."),
  projectDescription: z
    .string()
    .trim()
    .min(
      10,
      "Please share a brief overview of your connectivity requirement (at least 10 characters)."
    )
    .max(4000, "Project description must not exceed 4,000 characters."),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function getRoutedEmailForCategory(category: EnquiryCategoryValue): string {
  switch (category) {
    case "developer_township":
      return process.env.ENQUIRY_EMAIL_PROJECTS || "projects@vyomway.com";
    case "government_public":
      return process.env.ENQUIRY_EMAIL_GOVERNMENT || "government@vyomway.com";
    case "engineering_epc":
      return process.env.ENQUIRY_EMAIL_PARTNERS || "partners@vyomway.com";
    case "general":
    default:
      return process.env.ENQUIRY_EMAIL_INFO || "info@vyomway.com";
  }
}

export function getCategoryLabel(category: EnquiryCategoryValue): string {
  return (
    ENQUIRY_CATEGORIES.find((item) => item.value === category)?.label ||
    "General Enquiry"
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Send,
  Wrench,
} from "lucide-react";
import {
  ORGANISATION_TYPES,
  PROJECT_STAGES,
  REQUIREMENT_NATURES,
  enquirySchema,
  type OrganisationTypeValue,
  type ProjectStageValue,
  type RequirementNatureValue,
} from "@/lib/enquiry-schema";

interface FormState {
  fullName: string;
  organisation: string;
  designation: string;
  workEmail: string;
  contactNumber: string;
  organisationType: OrganisationTypeValue;
  projectLocation: string;
  projectName: string;
  requirementNature: RequirementNatureValue;
  approxDistance: string;
  projectStage: ProjectStageValue;
  description: string;
  website: string;
}

function resolveInitialSelections(searchParams: ReturnType<typeof useSearchParams>): {
  organisationType: OrganisationTypeValue;
  requirementNature: RequirementNatureValue;
  projectStage: ProjectStageValue;
} {
  const orgParam = searchParams.get("orgType")?.toLowerCase();
  const reqParam = searchParams.get("requirement")?.toLowerCase();
  const stageParam = searchParams.get("stage")?.toLowerCase();
  const legacyCategory = searchParams.get("category")?.toLowerCase();

  let organisationType: OrganisationTypeValue = "real_estate_developer";
  let requirementNature: RequirementNatureValue = "metro_connectivity";
  let projectStage: ProjectStageValue = "concept_early_planning";

  if (legacyCategory === "government") {
    organisationType = "government_public_authority";
    requirementNature = "metro_connectivity";
  } else if (legacyCategory === "partnership") {
    organisationType = "epc_contractor";
    requirementNature = "engineering_epc_partnership";
  } else if (legacyCategory === "developer") {
    organisationType = "real_estate_developer";
    requirementNature = "metro_connectivity";
  }

  if (orgParam) {
    const match = ORGANISATION_TYPES.find((o) => o.value === orgParam);
    if (match) organisationType = match.value;
  }
  if (reqParam) {
    const match = REQUIREMENT_NATURES.find((r) => r.value === reqParam);
    if (match) requirementNature = match.value;
  }
  if (stageParam) {
    const match = PROJECT_STAGES.find((s) => s.value === stageParam);
    if (match) projectStage = match.value;
  }

  return { organisationType, requirementNature, projectStage };
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => {
    const preset = resolveInitialSelections(searchParams);
    return {
      fullName: "",
      organisation: "",
      designation: "",
      workEmail: "",
      contactNumber: "",
      organisationType: preset.organisationType,
      projectLocation: "",
      projectName: "",
      requirementNature: preset.requirementNature,
      approxDistance: "",
      projectStage: preset.projectStage,
      description: "",
      website: "",
    };
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<{
    message: string;
    isBackendNotReady?: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    organisationTypeLabel: string;
    requirementNatureLabel: string;
  } | null>(null);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setSubmitError({
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError({
          message:
            result.error ||
            "Your enquiry could not be recorded at this moment. Please try again shortly.",
          isBackendNotReady: result.code === "BACKEND_NOT_READY",
        });
        return;
      }

      setConfirmation({
        referenceId: result.referenceId,
        organisationTypeLabel: result.organisationTypeLabel,
        requirementNatureLabel: result.requirementNatureLabel,
      });

      setForm((prev) => ({
        ...prev,
        fullName: "",
        organisation: "",
        designation: "",
        workEmail: "",
        contactNumber: "",
        projectLocation: "",
        projectName: "",
        approxDistance: "",
        description: "",
        website: "",
      }));
    } catch {
      setSubmitError({
        message:
          "A network error prevented submitting your enquiry. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-border-grey border-t-4 border-t-infra-blue p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="h-7 w-7 text-infra-blue shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Enquiry Recorded
              </p>
              <h3 className="mt-1 font-heading text-[24px] font-bold text-navy">
                Thank you for submitting your project enquiry.
              </h3>
            </div>
            <p className="text-[15.5px] leading-relaxed text-graphite">
              Your{" "}
              <strong className="font-semibold text-navy">
                {confirmation.requirementNatureLabel}
              </strong>{" "}
              submission ({confirmation.organisationTypeLabel}) has been
              recorded in our project register for review.
            </p>
            <div className="bg-light-grey border border-border-grey px-5 py-4 text-[14px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-graphite">Reference Number</span>
              <span className="font-mono font-semibold text-navy tracking-wider">
                {confirmation.referenceId}
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="inline-flex items-center justify-center border border-navy bg-white px-6 py-3 text-[14px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-2 block w-full bg-white border border-border-grey px-4 py-3 text-[15px] text-navy placeholder:text-graphite/55 transition-colors focus:border-infra-blue focus:outline-none";
  const selectBase =
    "block w-full appearance-none bg-white border border-border-grey px-4 py-3 pr-10 text-[15px] text-navy transition-colors focus:border-infra-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border-grey p-6 sm:p-10 space-y-6"
    >
      <div className="pb-5 border-b border-border-grey">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
          Project Assessment Form
        </p>
        <h2 className="mt-1 font-heading text-[24px] sm:text-[26px] font-bold text-navy">
          Share Your Connectivity Requirement
        </h2>
        <p className="mt-2 text-[14.5px] text-graphite leading-relaxed">
          Provide key details regarding your development, location, and
          connectivity objective to initiate a structured project discussion.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className={`flex items-start gap-3 px-4 py-4 text-[14px] ${
            submitError.isBackendNotReady
              ? "border border-energy-orange/50 bg-[#FFF8F1] text-navy"
              : "border border-[#C62828]/30 bg-[#FDF2F2] text-[#8E1C1C]"
          }`}
        >
          {submitError.isBackendNotReady ? (
            <Wrench
              className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p className="font-semibold">{submitError.message}</p>
            {submitError.isBackendNotReady && (
              <p className="text-[13px] text-graphite">
                Administrator setup required: Enable Cloud Firestore on the{" "}
                <code className="font-mono text-navy">vyomway</code> Firebase
                project and deploy{" "}
                <code className="font-mono text-navy">firestore.rules</code>, or
                configure <code className="font-mono text-navy">RESEND_API_KEY</code>{" "}
                / <code className="font-mono text-navy">ENQUIRY_WEBHOOK_URL</code>{" "}
                in <code className="font-mono text-navy">/api/enquiries</code>.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {/* Contact Person */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[13px] font-semibold text-navy"
          >
            Full Name <span className="text-energy-orange">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputBase} ${fieldErrors.fullName ? "border-[#C62828]" : ""}`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="organisation"
            className="block text-[13px] font-semibold text-navy"
          >
            Organisation <span className="text-energy-orange">*</span>
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            required
            autoComplete="organization"
            placeholder="Company, authority, or firm name"
            value={form.organisation}
            onChange={(e) => updateField("organisation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.organisation)}
            className={`${inputBase} ${
              fieldErrors.organisation ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.organisation && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.organisation}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="designation"
            className="block text-[13px] font-semibold text-navy"
          >
            Designation <span className="text-energy-orange">*</span>
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            required
            autoComplete="organization-title"
            placeholder="e.g. Director – Infrastructure, Head of Development"
            value={form.designation}
            onChange={(e) => updateField("designation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.designation)}
            className={`${inputBase} ${
              fieldErrors.designation ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.designation && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.designation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workEmail"
            className="block text-[13px] font-semibold text-navy"
          >
            Work Email <span className="text-energy-orange">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@organisation.com"
            value={form.workEmail}
            onChange={(e) => updateField("workEmail", e.target.value)}
            aria-invalid={Boolean(fieldErrors.workEmail)}
            className={`${inputBase} ${
              fieldErrors.workEmail ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.workEmail && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contactNumber"
            className="block text-[13px] font-semibold text-navy"
          >
            Contact Number <span className="text-energy-orange">*</span>
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 ..."
            value={form.contactNumber}
            onChange={(e) => updateField("contactNumber", e.target.value)}
            aria-invalid={Boolean(fieldErrors.contactNumber)}
            className={`${inputBase} ${
              fieldErrors.contactNumber ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="organisationType"
            className="block text-[13px] font-semibold text-navy"
          >
            Organisation Type <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="organisationType"
              name="organisationType"
              required
              value={form.organisationType}
              onChange={(e) =>
                updateField(
                  "organisationType",
                  e.target.value as OrganisationTypeValue
                )
              }
              aria-invalid={Boolean(fieldErrors.organisationType)}
              className={`${selectBase} ${
                fieldErrors.organisationType ? "border-[#C62828]" : ""
              }`}
            >
              {ORGANISATION_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
          {fieldErrors.organisationType && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.organisationType}
            </p>
          )}
        </div>
      </div>

      {/* Project Context */}
      <div className="pt-2 border-t border-border-grey grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="projectLocation"
            className="block text-[13px] font-semibold text-navy"
          >
            Project Location <span className="text-energy-orange">*</span>
          </label>
          <input
            id="projectLocation"
            name="projectLocation"
            type="text"
            required
            placeholder="City, corridor, or station locality"
            value={form.projectLocation}
            onChange={(e) => updateField("projectLocation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.projectLocation)}
            className={`${inputBase} ${
              fieldErrors.projectLocation ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.projectLocation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectName"
            className="block text-[13px] font-semibold text-navy"
          >
            Development / Project Name <span className="text-energy-orange">*</span>
          </label>
          <input
            id="projectName"
            name="projectName"
            type="text"
            required
            placeholder="Township, commercial park, or corridor name"
            value={form.projectName}
            onChange={(e) => updateField("projectName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.projectName)}
            className={`${inputBase} ${
              fieldErrors.projectName ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.projectName && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.projectName}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="requirementNature"
            className="block text-[13px] font-semibold text-navy"
          >
            Nature of Connectivity Requirement{" "}
            <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="requirementNature"
              name="requirementNature"
              required
              value={form.requirementNature}
              onChange={(e) =>
                updateField(
                  "requirementNature",
                  e.target.value as RequirementNatureValue
                )
              }
              aria-invalid={Boolean(fieldErrors.requirementNature)}
              className={`${selectBase} ${
                fieldErrors.requirementNature ? "border-[#C62828]" : ""
              }`}
            >
              {REQUIREMENT_NATURES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
          {fieldErrors.requirementNature && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.requirementNature}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectStage"
            className="block text-[13px] font-semibold text-navy"
          >
            Project Stage <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="projectStage"
              name="projectStage"
              required
              value={form.projectStage}
              onChange={(e) =>
                updateField("projectStage", e.target.value as ProjectStageValue)
              }
              aria-invalid={Boolean(fieldErrors.projectStage)}
              className={`${selectBase} ${
                fieldErrors.projectStage ? "border-[#C62828]" : ""
              }`}
            >
              {PROJECT_STAGES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
          {fieldErrors.projectStage && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.projectStage}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="approxDistance"
          className="block text-[13px] font-semibold text-navy"
        >
          Approximate Distance to Metro / Transport Hub{" "}
          <span className="text-graphite/60 font-normal">(Optional)</span>
        </label>
        <input
          id="approxDistance"
          name="approxDistance"
          type="text"
          placeholder="e.g. 250 m across arterial highway, or 600 m from metro station"
          value={form.approxDistance}
          onChange={(e) => updateField("approxDistance", e.target.value)}
          aria-invalid={Boolean(fieldErrors.approxDistance)}
          className={`${inputBase} ${
            fieldErrors.approxDistance ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.approxDistance && (
          <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
            {fieldErrors.approxDistance}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-[13px] font-semibold text-navy"
        >
          Description of the Requirement{" "}
          <span className="text-energy-orange">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          placeholder="Outline site context, physical barriers (roads, drains, rail lines), pedestrian movement requirements, or partnership capabilities."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          aria-invalid={Boolean(fieldErrors.description)}
          className={`${inputBase} resize-y ${
            fieldErrors.description ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
            {fieldErrors.description}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[12.5px] text-graphite">
          Fields marked with <span className="text-energy-orange">*</span> are
          required.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 bg-navy px-8 py-4 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:bg-infra-blue disabled:opacity-65 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Project Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

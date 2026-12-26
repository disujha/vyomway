"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Send,
} from "lucide-react";
import type {
  OrganisationTypeValue,
  RequirementNatureValue,
} from "@/lib/enquiry-schema";

const AUDIENCE_OPTIONS: {
  value: OrganisationTypeValue;
  label: string;
  defaultRequirement: RequirementNatureValue;
}[] = [
  {
    value: "real_estate_developer",
    label: "Real-Estate / Township Developer",
    defaultRequirement: "metro_connectivity",
  },
  {
    value: "government_public_authority",
    label: "Public Authority / Metro Agency",
    defaultRequirement: "metro_connectivity",
  },
  {
    value: "epc_contractor",
    label: "Engineering Consultant / EPC Partner",
    defaultRequirement: "engineering_epc_partnership",
  },
  {
    value: "other",
    label: "Other Organisation",
    defaultRequirement: "other",
  },
];

interface ShortFormState {
  fullName: string;
  organisation: string;
  organisationType: OrganisationTypeValue;
  projectLocation: string;
  workEmail: string;
  contactNumber: string;
  description: string;
  website: string;
}

const INITIAL_STATE: ShortFormState = {
  fullName: "",
  organisation: "",
  organisationType: "real_estate_developer",
  projectLocation: "",
  workEmail: "",
  contactNumber: "",
  description: "",
  website: "",
};

export function HomeEnquiryForm() {
  const [form, setForm] = useState<ShortFormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function updateField<K extends keyof ShortFormState>(
    field: K,
    value: ShortFormState[K]
  ) {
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

    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your name.";
    }
    if (form.organisation.trim().length < 2) {
      errors.organisation = "Please enter your organisation.";
    }
    if (form.projectLocation.trim().length < 2) {
      errors.projectLocation = "Please enter the site location or corridor.";
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.workEmail.trim())) {
      errors.workEmail = "Please enter a valid work email.";
    }
    if (
      form.contactNumber.trim().length < 6 ||
      !/^[0-9+\-\s()]+$/.test(form.contactNumber.trim())
    ) {
      errors.contactNumber = "Please enter a valid phone number.";
    }
    if (form.description.trim().length < 10) {
      errors.description =
        "Please briefly describe your connectivity challenge (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please review the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const selectedAudience =
      AUDIENCE_OPTIONS.find((a) => a.value === form.organisationType) ||
      AUDIENCE_OPTIONS[0];

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          organisation: form.organisation.trim(),
          designation: "Homepage Enquiry",
          workEmail: form.workEmail.trim(),
          contactNumber: form.contactNumber.trim(),
          organisationType: form.organisationType,
          projectLocation: form.projectLocation.trim(),
          projectName: form.projectLocation.trim(),
          requirementNature: selectedAudience.defaultRequirement,
          approxDistance: "",
          projectStage: "concept_early_planning",
          description: form.description.trim(),
          website: form.website,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setSubmitError(
          result.error ||
            "Your enquiry could not be recorded at this moment. Please try again shortly."
        );
        return;
      }

      setReferenceId(result.referenceId);
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(
        "A network error prevented submitting your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (referenceId) {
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
            <h3 className="font-heading text-[24px] font-bold text-navy">
              Discussion Request Recorded
            </h3>
            <p className="text-[16px] leading-[1.7] text-graphite">
              Thank you. Your site details have been recorded in our project
              register for initial corridor review.
            </p>
            <div className="bg-light-grey border border-border-grey px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[15px]">
              <span className="text-graphite">Reference Number</span>
              <span className="font-mono font-bold text-navy tracking-wider">
                {referenceId}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReferenceId(null)}
              className="inline-flex items-center border border-navy bg-white px-6 py-3 text-[15px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-2 block w-full bg-white border border-border-grey px-4 py-3 text-[16px] text-navy placeholder:text-graphite/55 transition-colors focus:border-infra-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border-grey p-6 sm:p-9 space-y-5"
    >
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#C62828]/35 bg-[#FDF2F2] px-4 py-3.5 text-[15px] text-[#8E1C1C]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="home-website">Website</label>
        <input
          id="home-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="home-name"
            className="block text-[15px] font-semibold text-navy"
          >
            Name *
          </label>
          <input
            id="home-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputClass} ${
              fieldErrors.fullName ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-[14px] text-[#B3261E]">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="home-organisation"
            className="block text-[15px] font-semibold text-navy"
          >
            Organisation *
          </label>
          <input
            id="home-organisation"
            type="text"
            required
            autoComplete="organization"
            placeholder="Developer, authority, or firm"
            value={form.organisation}
            onChange={(e) => updateField("organisation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.organisation)}
            className={`${inputClass} ${
              fieldErrors.organisation ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.organisation && (
            <p className="mt-1.5 text-[14px] text-[#B3261E]">
              {fieldErrors.organisation}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="home-audience"
            className="block text-[15px] font-semibold text-navy"
          >
            Audience Type *
          </label>
          <div className="relative mt-2">
            <select
              id="home-audience"
              value={form.organisationType}
              onChange={(e) =>
                updateField(
                  "organisationType",
                  e.target.value as OrganisationTypeValue
                )
              }
              className="block w-full appearance-none bg-white border border-border-grey px-4 py-3 pr-10 text-[16px] text-navy transition-colors focus:border-infra-blue focus:outline-none"
            >
              {AUDIENCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="home-location"
            className="block text-[15px] font-semibold text-navy"
          >
            Site Location *
          </label>
          <input
            id="home-location"
            type="text"
            required
            placeholder="City, corridor, or nearest metro station"
            value={form.projectLocation}
            onChange={(e) => updateField("projectLocation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.projectLocation)}
            className={`${inputClass} ${
              fieldErrors.projectLocation ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1.5 text-[14px] text-[#B3261E]">
              {fieldErrors.projectLocation}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="home-email"
            className="block text-[15px] font-semibold text-navy"
          >
            Work Email *
          </label>
          <input
            id="home-email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@organisation.com"
            value={form.workEmail}
            onChange={(e) => updateField("workEmail", e.target.value)}
            aria-invalid={Boolean(fieldErrors.workEmail)}
            className={`${inputClass} ${
              fieldErrors.workEmail ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.workEmail && (
            <p className="mt-1.5 text-[14px] text-[#B3261E]">
              {fieldErrors.workEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="home-phone"
            className="block text-[15px] font-semibold text-navy"
          >
            Phone *
          </label>
          <input
            id="home-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 ..."
            value={form.contactNumber}
            onChange={(e) => updateField("contactNumber", e.target.value)}
            aria-invalid={Boolean(fieldErrors.contactNumber)}
            className={`${inputClass} ${
              fieldErrors.contactNumber ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1.5 text-[14px] text-[#B3261E]">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="home-challenge"
          className="block text-[15px] font-semibold text-navy"
        >
          Connectivity Challenge *
        </label>
        <textarea
          id="home-challenge"
          rows={4}
          required
          placeholder="Briefly describe the station distance, road or rail barrier, or partnership scope."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          aria-invalid={Boolean(fieldErrors.description)}
          className={`${inputClass} resize-y ${
            fieldErrors.description ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-[14px] text-[#B3261E]">
            {fieldErrors.description}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-energy-orange px-8 py-4 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-[#D96E12] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Request a Connectivity Discussion
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

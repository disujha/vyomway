"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  ArrowRight,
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
    label: "Real Estate & Township Developer",
    defaultRequirement: "metro_connectivity",
  },
  {
    value: "township_commercial",
    label: "Commercial / Mixed-Use Development",
    defaultRequirement: "metro_connectivity",
  },
  {
    value: "government_public_authority",
    label: "Public Authority / Transport Agency",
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
        "Please describe the connectivity challenge (at least 10 characters).";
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
    const locationValue = form.projectLocation.trim() || "Not specified";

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
          projectLocation: locationValue,
          projectName: locationValue,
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
            "Your enquiry could not be recorded right now. Please try again shortly."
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
        className="border-t-2 border-t-infra-blue border border-border-grey bg-white p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="h-6 w-6 text-infra-blue shrink-0 mt-1"
            aria-hidden="true"
          />
          <div className="space-y-4">
            <h3 className="font-heading text-[22px] font-bold text-navy">
              Enquiry Recorded
            </h3>
            <p className="text-[16px] leading-[1.7] text-graphite">
              Thank you. Your connectivity brief has been recorded for initial
              review.
            </p>
            <div className="border-y border-border-grey py-3.5 flex items-center justify-between gap-4 text-[14px]">
              <span className="font-mono uppercase tracking-[0.1em] text-graphite">
                Reference
              </span>
              <span className="font-mono font-semibold text-navy">
                {referenceId}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReferenceId(null)}
              className="text-[14.5px] font-semibold text-navy underline decoration-infra-blue underline-offset-4 hover:text-infra-blue cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full bg-white border-b border-border-grey px-0 py-2.5 text-[16px] text-navy placeholder:text-graphite/50 transition-colors focus:border-navy focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 border-l-2 border-[#C62828] bg-[#FDF2F2] px-4 py-3 text-[15px] text-[#8E1C1C]"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label
            htmlFor="home-name"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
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
            <p className="mt-1.5 text-[13.5px] text-[#B3261E]">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="home-organisation"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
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
            <p className="mt-1.5 text-[13.5px] text-[#B3261E]">
              {fieldErrors.organisation}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label
            htmlFor="home-email"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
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
            <p className="mt-1.5 text-[13.5px] text-[#B3261E]">
              {fieldErrors.workEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="home-phone"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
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
            <p className="mt-1.5 text-[13.5px] text-[#B3261E]">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label
            htmlFor="home-audience"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
          >
            Organisation Type *
          </label>
          <div className="relative mt-1.5">
            <select
              id="home-audience"
              value={form.organisationType}
              onChange={(e) =>
                updateField(
                  "organisationType",
                  e.target.value as OrganisationTypeValue
                )
              }
              className="block w-full appearance-none bg-white border-b border-border-grey px-0 py-2.5 pr-8 text-[16px] text-navy transition-colors focus:border-navy focus:outline-none"
            >
              {AUDIENCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="home-location"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
          >
            Project Location{" "}
            <span className="normal-case text-graphite/60">(Optional)</span>
          </label>
          <input
            id="home-location"
            type="text"
            placeholder="City, corridor, or nearest station"
            value={form.projectLocation}
            onChange={(e) => updateField("projectLocation", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="home-challenge"
          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite"
        >
          Description of the Connectivity Challenge *
        </label>
        <textarea
          id="home-challenge"
          rows={3}
          required
          placeholder="Outline the development context, nearby metro station, road or physical barriers, or partnership scope."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          aria-invalid={Boolean(fieldErrors.description)}
          className={`${inputClass} resize-y ${
            fieldErrors.description ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-[13.5px] text-[#B3261E]">
            {fieldErrors.description}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 bg-energy-orange px-7 py-3.5 text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Discuss Your Development
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  DEVELOPER_REQUEST_INTENTS,
  PREFERRED_CONTACT_METHODS,
  REQUIREMENT_NATURES,
  enquirySchema,
  type DeveloperRequestIntentValue,
  type PreferredContactMethodValue,
  type RequirementNatureValue,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG } from "@/lib/site-config";

interface DeveloperMeetingFormProps {
  defaultDevelopmentName?: string;
  defaultOrganisation?: string;
  defaultMetroStation?: string;
  defaultLocation?: string;
  defaultIntent?: DeveloperRequestIntentValue;
  proposalReferenceId?: string;
  heading?: string;
  subheading?: string;
}

export function DeveloperMeetingForm({
  defaultDevelopmentName = "",
  defaultOrganisation = "",
  defaultMetroStation = "",
  defaultLocation = "",
  defaultIntent = "initial_discussion",
  proposalReferenceId = "",
  heading = "Request a Developer Discussion",
  subheading = "Share your property and nearest Metro station to arrange an introductory call, site walkthrough, preliminary connectivity assessment, or paid feasibility proposal.",
}: DeveloperMeetingFormProps) {
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState(defaultOrganisation);
  const [designation, setDesignation] = useState("");
  const [projectName, setProjectName] = useState(defaultDevelopmentName);
  const [projectLocation, setProjectLocation] = useState(defaultLocation);
  const [metroStation, setMetroStation] = useState(defaultMetroStation);
  const [requirementNature, setRequirementNature] =
    useState<RequirementNatureValue>("metro_connectivity");
  const [requestIntent, setRequestIntent] =
    useState<DeveloperRequestIntentValue>(defaultIntent);
  const [preferredContactMethod, setPreferredContactMethod] =
    useState<PreferredContactMethodValue>("email");
  const [workEmail, setWorkEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    const payload = {
      fullName,
      organisation,
      designation,
      workEmail,
      contactNumber,
      organisationType: "real_estate_developer" as const,
      projectLocation,
      projectName,
      metroStation,
      requirementNature,
      requestIntent,
      preferredContactMethod,
      proposalReferenceId,
      projectStage: "concept_early_planning" as const,
      description,
      website,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!errs[key]) errs[key] = issue.message;
      }
      setFieldErrors(errs);
      setErrorMsg("Please review the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setErrorMsg(
          json.error ||
            `We could not record your request right now. Please write directly to ${SITE_CONFIG.contactEmail}.`
        );
        return;
      }

      setSubmittedRef(json.referenceId ?? "Recorded");
    } catch {
      setErrorMsg(
        `Network error submitting your request. Please try again or email ${SITE_CONFIG.contactEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-border-grey border-t-4 border-t-infra-blue p-7 sm:p-9 space-y-4">
        <div className="flex items-center gap-2.5 text-navy">
          <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0" />
          <h3 className="font-heading text-[20px] font-bold">
            Developer Meeting Request Recorded
          </h3>
        </div>
        <p className="text-[14.5px] leading-relaxed text-graphite">
          Thank you. Your request has been logged in VYOMWAY&apos;s project
          register under reference{" "}
          <span className="font-mono font-semibold text-navy">{submittedRef}</span>.
          Our project-development team will review your site and Metro context
          and follow up via your preferred contact channel.
        </p>
        <p className="text-[13px] text-graphite/80">
          Direct email:{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-infra-blue hover:text-navy"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border-grey border-t-4 border-t-navy p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-heading text-[22px] font-bold text-navy">
          {heading}
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-graphite">
          {subheading}
        </p>
      </div>

      {/* Request Intent Selector */}
      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-navy font-semibold">
          What would you like to request? *
        </label>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DEVELOPER_REQUEST_INTENTS.map((opt) => {
            const active = requestIntent === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRequestIntent(opt.value)}
                className={`text-left px-3.5 py-2.5 border text-[13.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="dev-website">Website</label>
        <input
          id="dev-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Name *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Company *
          </label>
          <input
            type="text"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.organisation && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.organisation}</p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Designation *
          </label>
          <input
            type="text"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Project Director"
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.designation && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.designation}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Development / Property *
          </label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.projectName && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.projectName}</p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Location *
          </label>
          <input
            type="text"
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            placeholder="e.g. Andheri East, Mumbai"
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.projectLocation}
            </p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Nearest Metro Station (if known)
          </label>
          <input
            type="text"
            value={metroStation}
            onChange={(e) => setMetroStation(e.target.value)}
            placeholder="e.g. Chakala / SEEPZ Metro"
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Type of Connectivity Interest *
          </label>
          <select
            value={requirementNature}
            onChange={(e) =>
              setRequirementNature(e.target.value as RequirementNatureValue)
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {REQUIREMENT_NATURES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Preferred Contact Method *
          </label>
          <select
            value={preferredContactMethod}
            onChange={(e) =>
              setPreferredContactMethod(
                e.target.value as PreferredContactMethodValue
              )
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {PREFERRED_CONTACT_METHODS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Work Email *
          </label>
          <input
            type="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.workEmail && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.workEmail}</p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Contact Number *
          </label>
          <input
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="+91 ..."
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-[12.5px] font-semibold text-navy">
          Brief Description *
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline the property context, pedestrian barrier to the Metro station, and whether the development is existing, under construction, or in planning..."
          required
          className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
        />
        {fieldErrors.description && (
          <p className="mt-1 text-[12px] text-red-700">{fieldErrors.description}</p>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-[13px] text-red-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[12px] text-graphite/80">
          Direct enquiries:{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-navy hover:text-infra-blue"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#DC6F12] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Request
            </>
          )}
        </button>
      </div>
    </form>
  );
}

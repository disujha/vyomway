"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  DEVELOPER_REQUEST_INTENTS,
  DEVELOPMENT_TYPES,
  NEIGHBOURING_BENEFIT_OPTIONS,
  PREFERRED_CONTACT_METHODS,
  PROJECT_STAGES,
  REQUIREMENT_NATURES,
  SHARED_FUNDING_INTEREST_OPTIONS,
  enquirySchema,
  type DeveloperRequestIntentValue,
  type DevelopmentTypeValue,
  type NeighbouringBenefitValue,
  type OrganisationTypeValue,
  type PreferredContactMethodValue,
  type ProjectStageValue,
  type RequirementNatureValue,
  type SharedFundingInterestValue,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG } from "@/lib/site-config";

interface DeveloperMeetingFormProps {
  defaultDevelopmentName?: string;
  defaultOrganisation?: string;
  defaultMetroStation?: string;
  defaultLocation?: string;
  defaultIntent?: DeveloperRequestIntentValue;
  defaultOrganisationType?: OrganisationTypeValue;
  proposalReferenceId?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

export function DeveloperMeetingForm({
  defaultDevelopmentName = "",
  defaultOrganisation = "",
  defaultMetroStation = "",
  defaultLocation = "",
  defaultIntent = "initial_discussion",
  defaultOrganisationType = "real_estate_developer",
  proposalReferenceId = "",
  heading = "Explore a Shared Metro Access Project",
  subheading = "Share your development context, nearest metro station, and interest in collaborative funding to arrange an introductory discussion or preliminary assessment.",
  submitLabel = "Submit Project Enquiry",
}: DeveloperMeetingFormProps) {
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState(defaultOrganisation);
  const [designation, setDesignation] = useState("");
  const [projectName, setProjectName] = useState(defaultDevelopmentName);
  const [projectLocation, setProjectLocation] = useState(defaultLocation);
  const [metroStation, setMetroStation] = useState(defaultMetroStation);
  const [developmentType, setDevelopmentType] =
    useState<DevelopmentTypeValue>("mixed_use");
  const [projectStage, setProjectStage] = useState<ProjectStageValue>(
    "concept_early_planning"
  );
  const [neighbouringPropertiesBenefit, setNeighbouringPropertiesBenefit] =
    useState<NeighbouringBenefitValue>("yes_multiple");
  const [sharedFundingInterest, setSharedFundingInterest] =
    useState<SharedFundingInterestValue>("open_to_shared");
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
      organisationType: defaultOrganisationType,
      projectLocation,
      projectName,
      metroStation,
      developmentType,
      projectStage,
      neighbouringPropertiesBenefit,
      sharedFundingInterest,
      requirementNature,
      requestIntent,
      preferredContactMethod,
      proposalReferenceId,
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
      <div className="bg-white border border-border-grey border-t-4 border-t-urban-green p-7 sm:p-9 space-y-4">
        <div className="flex items-center gap-2.5 text-navy">
          <CheckCircle2 className="h-6 w-6 text-urban-green shrink-0" />
          <h3 className="font-heading text-[22px] font-bold">
            Project Enquiry Recorded
          </h3>
        </div>
        <p className="text-[15px] leading-relaxed text-graphite">
          Thank you. Your enquiry has been logged in VYOMWAY&apos;s project
          register under reference{" "}
          <span className="font-mono font-semibold text-navy">
            {submittedRef}
          </span>
          . Our project-development team will review your property, metro
          station context, and shared-infrastructure potential and follow up via
          your preferred contact channel.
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
        <h3 className="font-heading text-[23px] sm:text-[26px] font-bold text-navy">
          {heading}
        </h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-graphite">
          {subheading}
        </p>
      </div>

      {/* Request Intent Selector */}
      <div>
        <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-navy font-semibold">
          What would you like to explore? *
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

      {/* Organisation & Contact Identity */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Organisation *
          </label>
          <input
            type="text"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Developer / Society / Agency"
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.organisation && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.organisation}
            </p>
          )}
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Contact Name *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.fullName}
            </p>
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
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.designation}
            </p>
          )}
        </div>
      </div>

      {/* Property & Metro Context */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Development Name *
          </label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {fieldErrors.projectName && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.projectName}
            </p>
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
            Potential Metro Station
          </label>
          <input
            type="text"
            value={metroStation}
            onChange={(e) => setMetroStation(e.target.value)}
            placeholder="Nearest operational or planned station"
            className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Development Type & Stage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Development Type *
          </label>
          <select
            value={developmentType}
            onChange={(e) =>
              setDevelopmentType(e.target.value as DevelopmentTypeValue)
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {DEVELOPMENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Development Stage *
          </label>
          <select
            value={projectStage}
            onChange={(e) =>
              setProjectStage(e.target.value as ProjectStageValue)
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {PROJECT_STAGES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Shared Infrastructure & Collaborative Funding Signals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Could neighbouring properties also benefit?
          </label>
          <select
            value={neighbouringPropertiesBenefit}
            onChange={(e) =>
              setNeighbouringPropertiesBenefit(
                e.target.value as NeighbouringBenefitValue
              )
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {NEIGHBOURING_BENEFIT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Interest in shared funding?
          </label>
          <select
            value={sharedFundingInterest}
            onChange={(e) =>
              setSharedFundingInterest(
                e.target.value as SharedFundingInterestValue
              )
            }
            className="mt-1 w-full border border-border-grey bg-white px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          >
            {SHARED_FUNDING_INTEREST_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Connectivity Interest & Contact Preference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12.5px] font-semibold text-navy">
            Connectivity Interest *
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

      {/* Contact Details */}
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
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.workEmail}
            </p>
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
          Brief Project Context *
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline the development location, distance or barrier to the Metro station, and whether neighbouring buildings may share interest..."
          required
          className="mt-1 w-full border border-border-grey px-3 py-2 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
        />
        {fieldErrors.description && (
          <p className="mt-1 text-[12px] text-red-700">
            {fieldErrors.description}
          </p>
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
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

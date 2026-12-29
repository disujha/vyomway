"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  PARTICIPATION_INTENTS,
  VISITOR_CATEGORIES,
  participationSubmissionSchema,
  type ParticipationIntentValue,
  type VisitorCategoryValue,
} from "@/lib/participation-schema";
import { getApprovedEditorialStations } from "@/lib/editorial-stations";
import { SITE_CONFIG } from "@/lib/site-config";

const STATION_OPTIONS = getApprovedEditorialStations();
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

interface ParticipationFormProps {
  defaultCategory?: VisitorCategoryValue;
  stationSlug?: string;
  corridorSlug?: string;
  opportunitySlug?: string;
  contextTitle?: string;
  compact?: boolean;
}

export function ParticipationForm({
  defaultCategory = "resident",
  stationSlug = "",
  corridorSlug = "",
  opportunitySlug = "",
  contextTitle,
  compact = false,
}: ParticipationFormProps) {
  const [visitorCategory, setVisitorCategory] =
    useState<VisitorCategoryValue>(defaultCategory);
  const [intentType, setIntentType] =
    useState<ParticipationIntentValue>(
      defaultCategory === "public_authority_metro"
        ? "interest_in_discussion"
        : "feedback"
    );
  const [selectedStationSlug, setSelectedStationSlug] = useState(stationSlug);
  const [locationReference, setLocationReference] = useState(
    contextTitle || ""
  );
  const [contactName, setContactName] = useState("");
  const [organisationOrSocietyName, setOrganisationOrSocietyName] =
    useState("");
  const [roleOrDesignation, setRoleOrDesignation] = useState("");
  const [propertyOrDevelopmentName, setPropertyOrDevelopmentName] =
    useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [preferredContactChannel, setPreferredContactChannel] = useState<
    "email" | "phone" | "no_followup_needed"
  >("email");
  const [accessibilityConcern, setAccessibilityConcern] = useState("");
  const [message, setMessage] = useState("");
  const [photoMeta, setPhotoMeta] = useState<{
    fileName: string;
    mimeType: "image/jpeg" | "image/png" | "image/webp";
    sizeBytes: number;
    previewUrl: string;
  } | null>(null);
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [supportPreliminaryInvestigation, setSupportPreliminaryInvestigation] =
    useState(false);
  const [acknowledgesNonBinding, setAcknowledgesNonBinding] = useState(false);
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    visitorCategoryLabel: string;
    intentLabel: string;
  } | null>(null);

  const isCommunity =
    visitorCategory === "resident" || visitorCategory === "commuter";
  const isHousingSociety = visitorCategory === "housing_society";
  const isDeveloperOrCommercial =
    visitorCategory === "real_estate_developer" ||
    visitorCategory === "commercial_property_owner" ||
    visitorCategory === "institution_campus";

  function clearFieldError(key: string) {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  }

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setPhotoError("Please select a JPEG, PNG, or WebP photograph.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Photograph must be smaller than 5 MB.");
      return;
    }

    if (photoMeta?.previewUrl) {
      URL.revokeObjectURL(photoMeta.previewUrl);
    }

    setPhotoMeta({
      fileName: file.name,
      mimeType: file.type as "image/jpeg" | "image/png" | "image/webp",
      sizeBytes: file.size,
      previewUrl: URL.createObjectURL(file),
    });
  }

  function clearPhoto() {
    if (photoMeta?.previewUrl) {
      URL.revokeObjectURL(photoMeta.previewUrl);
    }
    setPhotoMeta(null);
    setPhotoCaption("");
    setPhotoError(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      visitorCategory,
      intentType,
      stationSlug: selectedStationSlug,
      corridorSlug,
      opportunitySlug,
      locationReference,
      contactName,
      organisationOrSocietyName,
      roleOrDesignation,
      propertyOrDevelopmentName,
      contactEmail,
      contactPhone,
      preferredContactChannel:
        isCommunity && !contactEmail && !contactPhone
          ? "no_followup_needed"
          : preferredContactChannel,
      accessibilityConcern,
      message,
      ...(photoMeta
        ? {
            photoAttachment: {
              fileName: photoMeta.fileName,
              mimeType: photoMeta.mimeType,
              sizeBytes: photoMeta.sizeBytes,
              caption: photoCaption,
            },
          }
        : {}),
      supportPreliminaryInvestigation,
      acknowledgesNonBinding,
      website,
      turnstileToken: "",
    };

    const parsed = participationSubmissionSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setSubmitError("Please review the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/participate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setSubmitError(
          result.error ||
            "Your submission could not be recorded right now. Please try again shortly."
        );
        return;
      }

      setConfirmation({
        referenceId: result.referenceId,
        visitorCategoryLabel: result.visitorCategoryLabel,
        intentLabel: result.intentLabel,
      });

      setMessage("");
      setAccessibilityConcern("");
      clearPhoto();
      setSupportPreliminaryInvestigation(false);
      setAcknowledgesNonBinding(false);
    } catch {
      setSubmitError(
        "A network error prevented recording your submission. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-border-grey border-t-4 border-t-infra-blue p-7 sm:p-9 space-y-4"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="h-6 w-6 text-infra-blue shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
              Submitted to Moderation Queue
            </p>
            <h3 className="font-heading text-[24px] font-bold text-navy">
              Thank you for helping identify better Metro connections.
            </h3>
            <p className="text-[15px] leading-relaxed text-graphite">
              Your{" "}
              <strong className="text-navy">{confirmation.intentLabel}</strong>{" "}
              ({confirmation.visitorCategoryLabel}) has been recorded in our
              private moderation queue. Community reports are never published
              automatically before verification.
            </p>
            <div className="bg-light-grey border border-border-grey px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[14px]">
              <span className="text-graphite">Reference ID</span>
              <span className="font-mono font-semibold text-navy">
                {confirmation.referenceId}
              </span>
            </div>
            <p className="text-[13px] text-graphite">
              This submission is non-binding and does not represent formal
              society approval, landowner permission, or statutory consent. To
              update or withdraw it, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-navy underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="inline-flex items-center border border-navy px-5 py-2.5 text-[14px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 block w-full bg-white border border-border-grey px-3.5 py-2.5 text-[15px] text-navy placeholder:text-graphite/55 focus:border-infra-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-border-grey ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      } space-y-6`}
    >
      <div className="pb-5 border-b border-border-grey">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-infra-blue">
          Community Reporting &amp; Participation
        </p>
        <h2 className="mt-1.5 font-heading text-[24px] sm:text-[28px] font-bold text-navy">
          {contextTitle
            ? `Report an access issue around ${contextTitle}`
            : "Report a Connectivity Issue or Suggest an Improvement"}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">
          Residents and commuters can report pedestrian barriers without sharing
          contact details. Housing societies, developers, planners, and public
          authorities can request a collaborative discussion.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#C62828]/30 bg-[#FDF2F2] px-4 py-3.5 text-[14px] text-[#8E1C1C]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="part-website">Website</label>
        <input
          id="part-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Step 1: Role & Submission Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="visitorCategory"
            className="block text-[13px] font-semibold text-navy"
          >
            Who Are You Participating As?{" "}
            <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="visitorCategory"
              value={visitorCategory}
              onChange={(e) => {
                const next = e.target.value as VisitorCategoryValue;
                setVisitorCategory(next);
                clearFieldError("visitorCategory");
                if (next === "resident" || next === "commuter") {
                  setIntentType("feedback");
                } else if (next === "housing_society") {
                  setIntentType("permission_for_preliminary_assessment");
                } else {
                  setIntentType("interest_in_discussion");
                }
              }}
              className="block w-full appearance-none bg-white border border-border-grey px-3.5 py-2.5 pr-9 text-[15px] text-navy focus:border-infra-blue focus:outline-none"
            >
              {VISITOR_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="intentType"
            className="block text-[13px] font-semibold text-navy"
          >
            Nature of Submission <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="intentType"
              value={intentType}
              onChange={(e) => {
                setIntentType(e.target.value as ParticipationIntentValue);
                clearFieldError("intentType");
              }}
              className="block w-full appearance-none bg-white border border-border-grey px-3.5 py-2.5 pr-9 text-[15px] text-navy focus:border-infra-blue focus:outline-none"
            >
              {PARTICIPATION_INTENTS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Step 2: Station / Location Selector */}
      {!contextTitle && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="stationSelect"
              className="block text-[13px] font-semibold text-navy"
            >
              Select Mumbai Metro Station{" "}
              <span className="text-graphite/60 font-normal">(Optional)</span>
            </label>
            <div className="relative mt-1.5">
              <select
                id="stationSelect"
                value={selectedStationSlug}
                onChange={(e) => {
                  setSelectedStationSlug(e.target.value);
                  const found = STATION_OPTIONS.find(
                    (s) => s.slug === e.target.value
                  );
                  if (found && !locationReference) {
                    setLocationReference(
                      `${found.stationName} (${found.locality})`
                    );
                  }
                }}
                className="block w-full appearance-none bg-white border border-border-grey px-3.5 py-2.5 pr-9 text-[15px] text-navy focus:border-infra-blue focus:outline-none"
              >
                <option value="">Other / specify street or locality</option>
                {STATION_OPTIONS.map((st) => (
                  <option key={st.slug} value={st.slug}>
                    {st.stationName} — {st.locality}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="locationReference"
              className="block text-[13px] font-semibold text-navy"
            >
              Street, Junction, or Neighbourhood
            </label>
            <input
              id="locationReference"
              type="text"
              placeholder="e.g. Mira-Bhayandar Rd west exit, JVLR crossing..."
              value={locationReference}
              onChange={(e) => setLocationReference(e.target.value)}
              className={inputBase}
            />
          </div>
        </div>
      )}

      {/* Role-Specific Fields */}
      {!isCommunity && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-border-grey">
          <div>
            <label
              htmlFor="organisationOrSocietyName"
              className="block text-[13px] font-semibold text-navy"
            >
              {isHousingSociety
                ? "Housing Society / CHS / RWA Name"
                : "Organisation Name"}{" "}
              <span className="text-energy-orange">*</span>
            </label>
            <input
              id="organisationOrSocietyName"
              type="text"
              required
              placeholder={
                isHousingSociety
                  ? "e.g. Sunrise Co-operative Housing Society Ltd."
                  : "Company, authority, or firm name"
              }
              value={organisationOrSocietyName}
              onChange={(e) => {
                setOrganisationOrSocietyName(e.target.value);
                clearFieldError("organisationOrSocietyName");
              }}
              aria-invalid={Boolean(fieldErrors.organisationOrSocietyName)}
              className={`${inputBase} ${
                fieldErrors.organisationOrSocietyName ? "border-[#C62828]" : ""
              }`}
            />
            {fieldErrors.organisationOrSocietyName && (
              <p className="mt-1 text-[12.5px] text-[#B3261E]">
                {fieldErrors.organisationOrSocietyName}
              </p>
            )}
          </div>

          {isDeveloperOrCommercial ? (
            <div>
              <label
                htmlFor="propertyOrDevelopmentName"
                className="block text-[13px] font-semibold text-navy"
              >
                Development / Property / Campus Name
              </label>
              <input
                id="propertyOrDevelopmentName"
                type="text"
                placeholder="Township, IT park, mall, or campus name"
                value={propertyOrDevelopmentName}
                onChange={(e) => setPropertyOrDevelopmentName(e.target.value)}
                className={inputBase}
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="roleOrDesignation"
                className="block text-[13px] font-semibold text-navy"
              >
                {isHousingSociety
                  ? "Committee Role (e.g. Secretary / Chairman)"
                  : "Role / Designation"}
              </label>
              <input
                id="roleOrDesignation"
                type="text"
                placeholder={
                  isHousingSociety
                    ? "Managing Committee Secretary"
                    : "Director, Urban Planner, etc."
                }
                value={roleOrDesignation}
                onChange={(e) => setRoleOrDesignation(e.target.value)}
                className={inputBase}
              />
            </div>
          )}
        </div>
      )}

      {/* Describe Issue */}
      {isCommunity && (
        <div>
          <label
            htmlFor="accessibilityConcern"
            className="block text-[13px] font-semibold text-navy"
          >
            Main Pedestrian Barrier{" "}
            <span className="text-graphite/60 font-normal">(Optional)</span>
          </label>
          <input
            id="accessibilityConcern"
            type="text"
            placeholder="e.g. Missing footpath, difficult road crossing, long detour, monsoon waterlogging, step-free access"
            value={accessibilityConcern}
            onChange={(e) => setAccessibilityConcern(e.target.value)}
            className={inputBase}
          />
        </div>
      )}

      <div>
        <label
          htmlFor="participationMessage"
          className="block text-[13px] font-semibold text-navy"
        >
          {isCommunity
            ? "Describe the Connectivity Issue or Suggested Improvement"
            : "Connectivity Context, Concern, or Collaboration Scope"}{" "}
          <span className="text-energy-orange">*</span>
        </label>
        <textarea
          id="participationMessage"
          rows={4}
          required
          placeholder="Describe current walking routes, road or rail barriers, station exit friction, or suggested pedestrian improvements."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          className={`${inputBase} resize-y ${
            fieldErrors.message ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-[12.5px] text-[#B3261E]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Optional Photograph Attachment (Moderated) */}
      <div className="border border-border-grey bg-light-grey/45 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="photoUpload"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-navy"
          >
            <Camera className="h-4 w-4 text-infra-blue" aria-hidden="true" />
            Attach a Street Photograph{" "}
            <span className="text-graphite/60 font-normal">(Optional)</span>
          </label>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-graphite/70">
            JPG / PNG / WebP &middot; Max 5 MB
          </span>
        </div>

        {!photoMeta ? (
          <input
            id="photoUpload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
            className="block w-full text-[13.5px] text-graphite file:mr-4 file:border file:border-navy file:bg-white file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-navy hover:file:bg-navy hover:file:text-white file:transition-colors file:cursor-pointer"
          />
        ) : (
          <div className="bg-white border border-border-grey p-3.5 flex flex-col sm:flex-row items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoMeta.previewUrl}
              alt="Selected street condition preview"
              className="h-20 w-32 object-cover border border-border-grey shrink-0"
            />
            <div className="flex-1 space-y-2 w-full">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[13.5px] font-semibold text-navy break-all">
                    {photoMeta.fileName}
                  </p>
                  <p className="font-mono text-[11px] text-graphite/75">
                    {Math.round(photoMeta.sizeBytes / 1024)} KB &middot; Queued
                    for private moderation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearPhoto}
                  aria-label="Remove selected photograph"
                  className="p-1 text-graphite hover:text-navy cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <input
                type="text"
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                placeholder="Optional note about what the photograph shows..."
                className="w-full border border-border-grey px-3 py-1.5 text-[13px] text-navy placeholder:text-graphite/55 focus:border-infra-blue focus:outline-none"
              />
            </div>
          </div>
        )}

        {photoError && (
          <p className="text-[12.5px] text-[#B3261E]">{photoError}</p>
        )}
        <p className="text-[12px] leading-relaxed text-graphite/80">
          Please avoid photographing private faces or vehicle licence plates.
          Uploaded photographs are never published automatically and are
          reviewed privately by VYOMWAY staff.
        </p>
      </div>

      {/* Contact Info (Optional for Residents / Commuters) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="contactName"
            className="block text-[13px] font-semibold text-navy"
          >
            {isCommunity ? "Your Name" : "Representative Name"}{" "}
            {isCommunity ? (
              <span className="text-graphite/60 font-normal">(Optional)</span>
            ) : (
              <span className="text-energy-orange">*</span>
            )}
          </label>
          <input
            id="contactName"
            type="text"
            placeholder={isCommunity ? "Optional" : "Full name"}
            value={contactName}
            onChange={(e) => {
              setContactName(e.target.value);
              clearFieldError("contactName");
            }}
            aria-invalid={Boolean(fieldErrors.contactName)}
            className={`${inputBase} ${
              fieldErrors.contactName ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.contactName && (
            <p className="mt-1 text-[12.5px] text-[#B3261E]">
              {fieldErrors.contactName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contactEmail"
            className="block text-[13px] font-semibold text-navy"
          >
            {isCommunity ? "Email" : "Official Email"}{" "}
            {isCommunity && intentType === "feedback" ? (
              <span className="text-graphite/60 font-normal">(Optional)</span>
            ) : (
              <span className="text-energy-orange">*</span>
            )}
          </label>
          <input
            id="contactEmail"
            type="email"
            placeholder="name@example.com"
            value={contactEmail}
            onChange={(e) => {
              setContactEmail(e.target.value);
              clearFieldError("contactEmail");
            }}
            aria-invalid={Boolean(fieldErrors.contactEmail)}
            className={`${inputBase} ${
              fieldErrors.contactEmail ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.contactEmail && (
            <p className="mt-1 text-[12.5px] text-[#B3261E]">
              {fieldErrors.contactEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contactPhone"
            className="block text-[13px] font-semibold text-navy"
          >
            Phone{" "}
            <span className="text-graphite/60 font-normal">(Optional)</span>
          </label>
          <input
            id="contactPhone"
            type="tel"
            placeholder="+91 ..."
            value={contactPhone}
            onChange={(e) => {
              setContactPhone(e.target.value);
              clearFieldError("contactPhone");
            }}
            aria-invalid={Boolean(fieldErrors.contactPhone)}
            className={`${inputBase} ${
              fieldErrors.contactPhone ? "border-[#C62828]" : ""
            }`}
          />
          {fieldErrors.contactPhone && (
            <p className="mt-1 text-[12.5px] text-[#B3261E]">
              {fieldErrors.contactPhone}
            </p>
          )}
        </div>
      </div>

      {!isCommunity && isDeveloperOrCommercial && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="devRole"
              className="block text-[13px] font-semibold text-navy"
            >
              Role / Designation
            </label>
            <input
              id="devRole"
              type="text"
              placeholder="Head of Development, Asset Manager, etc."
              value={roleOrDesignation}
              onChange={(e) => setRoleOrDesignation(e.target.value)}
              className={inputBase}
            />
          </div>
          <div>
            <label
              htmlFor="preferredChannel"
              className="block text-[13px] font-semibold text-navy"
            >
              Preferred Contact Channel
            </label>
            <select
              id="preferredChannel"
              value={preferredContactChannel}
              onChange={(e) =>
                setPreferredContactChannel(
                  e.target.value as "email" | "phone" | "no_followup_needed"
                )
              }
              className={inputBase}
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="no_followup_needed">No follow-up needed</option>
            </select>
          </div>
        </div>
      )}

      {/* Consent, Privacy & Moderation Guardrails */}
      <div className="space-y-3 bg-light-grey border border-border-grey p-4 text-[13.5px] text-graphite">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={supportPreliminaryInvestigation}
            onChange={(e) =>
              setSupportPreliminaryInvestigation(e.target.checked)
            }
            className="mt-1 accent-navy"
          />
          <span>
            I support conducting a preliminary non-invasive connectivity
            assessment for this location (optional).
          </span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={acknowledgesNonBinding}
            onChange={(e) => {
              setAcknowledgesNonBinding(e.target.checked);
              clearFieldError("acknowledgesNonBinding");
            }}
            className="mt-1 accent-navy"
          />
          <span className="text-navy font-medium">
            I understand this submission is strictly{" "}
            <strong>non-binding</strong>, enters VYOMWAY&apos;s private
            moderation queue (never published automatically), and does not
            constitute society resolution, landowner permission, or statutory
            consent. <span className="text-energy-orange">*</span>
          </span>
        </label>
        {fieldErrors.acknowledgesNonBinding && (
          <p className="text-[12.5px] text-[#B3261E]">
            {fieldErrors.acknowledgesNonBinding}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-2 text-[12.5px] text-graphite">
          <ShieldCheck
            className="h-4 w-4 text-infra-blue shrink-0"
            aria-hidden="true"
          />
          <span>
            Reviewed privately by VYOMWAY staff under our privacy policy.
          </span>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-energy-orange px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors disabled:opacity-65 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Submit Report
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

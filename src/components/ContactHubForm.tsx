"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Handshake,
  Landmark,
  Loader2,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import {
  AUTHORITY_ENGAGEMENT_TOPICS,
  PROJECT_STAGES,
  SHARED_FUNDING_INTEREST_OPTIONS,
  TECHNICAL_PARTNER_CAPABILITIES,
  enquirySchema,
  type AuthorityEngagementTopicValue,
  type EnquiryRouteValue,
  type ProjectStageValue,
  type SharedFundingInterestValue,
} from "@/lib/enquiry-schema";
import { SITE_CONFIG } from "@/lib/site-config";

interface ContactHubFormProps {
  defaultRoute?: EnquiryRouteValue;
  defaultAuthorityTopic?: AuthorityEngagementTopicValue;
  defaultMetroStation?: string;
}

interface AttachmentMeta {
  fileName: string;
  mimeType: "application/pdf" | "image/jpeg" | "image/png" | "image/webp";
  sizeBytes: number;
}

const ROUTE_TABS: Array<{
  id: EnquiryRouteValue;
  code: string;
  title: string;
  subtitle: string;
  icon: typeof Building2;
}> = [
  {
    id: "project_enquiry",
    code: "A",
    title: "Project Enquiry",
    subtitle: "Developers, property owners & housing societies",
    icon: Building2,
  },
  {
    id: "public_authority",
    code: "B",
    title: "Public Authority Engagement",
    subtitle: "MMRDA, municipal bodies, metro operators & urban departments",
    icon: Landmark,
  },
  {
    id: "technical_partnership",
    code: "C",
    title: "Technical Partnership",
    subtitle: "Engineers, architects, EPC, lift & O&M specialists",
    icon: Handshake,
  },
];

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function ContactHubForm({
  defaultRoute = "project_enquiry",
  defaultAuthorityTopic = "introductory_meeting",
  defaultMetroStation = "",
}: ContactHubFormProps) {
  const [route, setRoute] = useState<EnquiryRouteValue>(defaultRoute);

  // Shared core fields (kept concise & low-friction)
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [designation, setDesignation] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [metroStation, setMetroStation] = useState(defaultMetroStation);
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");

  // Optional Project Enquiry details & attachment reference
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectStage, setProjectStage] = useState<ProjectStageValue>(
    "concept_early_planning"
  );
  const [sharedFundingInterest, setSharedFundingInterest] =
    useState<SharedFundingInterestValue>("open_to_shared");
  const [attachmentMeta, setAttachmentMeta] = useState<AttachmentMeta | null>(
    null
  );
  const [attachmentNote, setAttachmentNote] = useState<string | null>(null);

  // Route B: Public Authority Engagement
  const [authorityTopic, setAuthorityTopic] =
    useState<AuthorityEngagementTopicValue>(defaultAuthorityTopic);

  // Route C: Technical Partnership
  const [partnerCapability, setPartnerCapability] = useState<string>(
    TECHNICAL_PARTNER_CAPABILITIES[0].label
  );
  const [geographicalCoverage, setGeographicalCoverage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    routeLabel: string;
  } | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAttachmentNote(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentMeta(null);
      return;
    }
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setAttachmentMeta(null);
      setAttachmentNote(
        "Supported formats: PDF, JPG, PNG, or WebP (max 10 MB). Please select a supported file."
      );
      return;
    }
    if (file.size > 10_485_760) {
      setAttachmentMeta(null);
      setAttachmentNote(
        "File exceeds 10 MB. You can note the file here and share full drawings directly by email once we reply."
      );
      return;
    }
    setAttachmentMeta({
      fileName: file.name,
      mimeType: file.type as AttachmentMeta["mimeType"],
      sizeBytes: file.size,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    const derivedOrgType =
      route === "public_authority"
        ? "government_public_authority"
        : route === "technical_partnership"
          ? "engineering_consultant"
          : "real_estate_developer";

    const derivedReqNature =
      route === "technical_partnership"
        ? "engineering_epc_partnership"
        : "metro_connectivity";

    const derivedLocation =
      route === "technical_partnership"
        ? geographicalCoverage.trim() || projectLocation.trim()
        : projectLocation.trim();

    const payload = {
      enquiryRoute: route,
      fullName,
      organisation,
      designation,
      workEmail,
      contactNumber,
      organisationType: derivedOrgType,
      projectLocation: derivedLocation,
      projectName: projectName.trim() || organisation.trim(),
      metroStation: route === "project_enquiry" ? metroStation : "",
      authorityEngagementType:
        route === "public_authority" ? authorityTopic : "",
      partnerCapability:
        route === "technical_partnership" ? partnerCapability : "",
      geographicalCoverage:
        route === "technical_partnership" ? geographicalCoverage : "",
      attachmentMetadata: route === "project_enquiry" ? attachmentMeta : null,
      requirementNature: derivedReqNature,
      projectStage:
        route === "project_enquiry" ? projectStage : "general_enquiry",
      sharedFundingInterest:
        route === "project_enquiry" ? sharedFundingInterest : "not_applicable",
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
            `We could not record your enquiry right now. Please write directly to ${SITE_CONFIG.contactEmail} or ${SITE_CONFIG.founderEmail}.`
        );
        return;
      }

      const routeLabel =
        ROUTE_TABS.find((t) => t.id === route)?.title ?? "Enquiry";
      setSubmitted({
        referenceId: json.referenceId ?? "Recorded",
        routeLabel,
      });
    } catch {
      setErrorMsg(
        `Network error submitting your enquiry. Please try again or email ${SITE_CONFIG.contactEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-border-grey border-t-4 border-t-urban-green p-8 sm:p-10 space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="h-7 w-7 text-urban-green shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-urban-green font-semibold">
              {submitted.routeLabel} Recorded
            </p>
            <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-navy leading-snug">
              Thank you — your enquiry has been logged.
            </h2>
            <p className="text-[15px] leading-relaxed text-graphite">
              Our team will review your submission and follow up directly.
              Detailed feasibility scoping, site walkthroughs, or document
              exchanges take place as a separate next stage once initial
              alignment is confirmed.
            </p>
            <div className="bg-light-grey border border-border-grey px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[14px]">
              <span className="text-graphite">Reference ID</span>
              <span className="font-mono font-bold text-navy tracking-wider">
                {submitted.referenceId}
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setDescription("");
                  setAttachmentMeta(null);
                }}
                className="border border-navy px-5 py-2.5 text-[14px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputCls =
    "mt-1.5 block w-full bg-white border border-border-grey px-3.5 py-2.5 text-[14.5px] text-navy placeholder:text-graphite/55 focus:border-infra-blue focus:outline-none";

  return (
    <div className="bg-white border border-border-grey border-t-4 border-t-navy">
      {/* Three Separate Entry Routes Switcher */}
      <div
        role="tablist"
        aria-label="Enquiry entry route"
        className="grid grid-cols-1 sm:grid-cols-3 border-b border-border-grey bg-light-grey/60"
      >
        {ROUTE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = route === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setRoute(tab.id);
                setErrorMsg(null);
                setFieldErrors({});
              }}
              className={`p-5 text-left border-b sm:border-b-0 sm:border-r last:border-0 border-border-grey transition-colors cursor-pointer ${
                active
                  ? "bg-white text-navy shadow-[inset_0_-3px_0_0_#F58220]"
                  : "text-graphite hover:bg-white/60 hover:text-navy"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-energy-orange">
                  Route {tab.code}
                </span>
                <Icon
                  className={`h-4 w-4 ${active ? "text-navy" : "text-steel-grey"}`}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 font-heading text-[16.5px] font-bold leading-snug text-navy">
                {tab.title}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-graphite/80">
                {tab.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-9 space-y-6">
        <div className="space-y-1.5 pb-4 border-b border-border-grey">
          {route === "project_enquiry" && (
            <>
              <h2 className="font-heading text-[24px] font-bold text-navy">
                Project Enquiry — Developers, Property Owners &amp; Societies
              </h2>
              <p className="text-[14.5px] text-graphite">
                Start with a short initial enquiry. Detailed feasibility studies
                and technical site drawings are handled as a separate stage.
              </p>
            </>
          )}
          {route === "public_authority" && (
            <>
              <h2 className="font-heading text-[24px] font-bold text-navy">
                Public Authority Engagement
              </h2>
              <p className="text-[14.5px] text-graphite">
                For MMRDA, municipal corporations, metro rail operators, and
                urban development departments requesting an introductory
                dialogue or pilot catchment screening.
              </p>
            </>
          )}
          {route === "technical_partnership" && (
            <>
              <h2 className="font-heading text-[24px] font-bold text-navy">
                Technical Partnership Registration
              </h2>
              <p className="text-[14.5px] text-graphite">
                For licensed structural engineers, architects, traffic
                consultants, EPC contractors, lift specialists, and operations
                providers.
              </p>
            </>
          )}
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hub-website">Website</label>
          <input
            id="hub-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Route B Specific: Engagement Type Selector */}
        {route === "public_authority" && (
          <div className="space-y-2">
            <label className="block text-[13px] font-semibold text-navy">
              Type of Engagement Requested{" "}
              <span className="text-energy-orange">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AUTHORITY_ENGAGEMENT_TOPICS.map((item) => {
                const selected = authorityTopic === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setAuthorityTopic(item.value)}
                    className={`px-4 py-3 border text-left text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "border-navy bg-navy text-white"
                        : "border-border-grey bg-light-grey/40 text-navy hover:border-infra-blue"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Row 1: Name, Organisation, Role */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="hub-name" className="block text-[13px] font-semibold text-navy">
              Name <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`${inputCls} ${fieldErrors.fullName ? "border-red-600" : ""}`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-[12px] text-red-700">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="hub-org" className="block text-[13px] font-semibold text-navy">
              {route === "public_authority"
                ? "Authority / Department"
                : route === "technical_partnership"
                  ? "Firm / Company"
                  : "Organisation / Society"}{" "}
              <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-org"
              type="text"
              required
              autoComplete="organization"
              placeholder={
                route === "public_authority"
                  ? "e.g. MMRDA / Municipal Corporation"
                  : route === "technical_partnership"
                    ? "Engineering, EPC, or O&M firm"
                    : "Developer, owner, or housing society"
              }
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              className={`${inputCls} ${fieldErrors.organisation ? "border-red-600" : ""}`}
            />
            {fieldErrors.organisation && (
              <p className="mt-1 text-[12px] text-red-700">
                {fieldErrors.organisation}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="hub-role" className="block text-[13px] font-semibold text-navy">
              Role <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-role"
              type="text"
              required
              autoComplete="organization-title"
              placeholder={
                route === "public_authority"
                  ? "e.g. Chief Planner / Deputy Engineer"
                  : "e.g. Director / Committee Member"
              }
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className={`${inputCls} ${fieldErrors.designation ? "border-red-600" : ""}`}
            />
            {fieldErrors.designation && (
              <p className="mt-1 text-[12px] text-red-700">
                {fieldErrors.designation}
              </p>
            )}
          </div>
        </div>

        {/* Route-Specific Context Fields */}
        {route === "project_enquiry" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="hub-location" className="block text-[13px] font-semibold text-navy">
                Property Location <span className="text-energy-orange">*</span>
              </label>
              <input
                id="hub-location"
                type="text"
                required
                placeholder="Locality, road, or suburb (e.g. Mira Road East, Mumbai)"
                value={projectLocation}
                onChange={(e) => setProjectLocation(e.target.value)}
                className={`${inputCls} ${fieldErrors.projectLocation ? "border-red-600" : ""}`}
              />
              {fieldErrors.projectLocation && (
                <p className="mt-1 text-[12px] text-red-700">
                  {fieldErrors.projectLocation}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="hub-station" className="block text-[13px] font-semibold text-navy">
                Nearest Metro Station
              </label>
              <input
                id="hub-station"
                type="text"
                placeholder="e.g. Kashigaon, Bangur Nagar, BKC, Kapurbawdi"
                value={metroStation}
                onChange={(e) => setMetroStation(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        )}

        {route === "public_authority" && (
          <div>
            <label htmlFor="hub-auth-corridor" className="block text-[13px] font-semibold text-navy">
              City, Metro Line, or Station Corridor of Interest{" "}
              <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-auth-corridor"
              type="text"
              required
              placeholder="e.g. MMR Metro Line 9 / Line 4 / Municipal Ward"
              value={projectLocation}
              onChange={(e) => setProjectLocation(e.target.value)}
              className={`${inputCls} ${fieldErrors.projectLocation ? "border-red-600" : ""}`}
            />
            {fieldErrors.projectLocation && (
              <p className="mt-1 text-[12px] text-red-700">
                {fieldErrors.projectLocation}
              </p>
            )}
          </div>
        )}

        {route === "technical_partnership" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="hub-capability" className="block text-[13px] font-semibold text-navy">
                Primary Capability / Discipline{" "}
                <span className="text-energy-orange">*</span>
              </label>
              <select
                id="hub-capability"
                value={partnerCapability}
                onChange={(e) => setPartnerCapability(e.target.value)}
                className={inputCls}
              >
                {TECHNICAL_PARTNER_CAPABILITIES.map((cap) => (
                  <option key={cap.value} value={cap.label}>
                    {cap.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="hub-coverage" className="block text-[13px] font-semibold text-navy">
                Geographical Coverage{" "}
                <span className="text-energy-orange">*</span>
              </label>
              <input
                id="hub-coverage"
                type="text"
                required
                placeholder="e.g. Mumbai MMR, Maharashtra, Pan-India"
                value={geographicalCoverage}
                onChange={(e) => setGeographicalCoverage(e.target.value)}
                className={`${inputCls} ${fieldErrors.projectLocation ? "border-red-600" : ""}`}
              />
              {fieldErrors.projectLocation && (
                <p className="mt-1 text-[12px] text-red-700">
                  {fieldErrors.projectLocation}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Phone & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="hub-phone" className="block text-[13px] font-semibold text-navy">
              Phone <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91 ..."
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className={`${inputCls} ${fieldErrors.contactNumber ? "border-red-600" : ""}`}
            />
            {fieldErrors.contactNumber && (
              <p className="mt-1 text-[12px] text-red-700">
                {fieldErrors.contactNumber}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="hub-email" className="block text-[13px] font-semibold text-navy">
              Email <span className="text-energy-orange">*</span>
            </label>
            <input
              id="hub-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@organisation.com"
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              className={`${inputCls} ${fieldErrors.workEmail ? "border-red-600" : ""}`}
            />
            {fieldErrors.workEmail && (
              <p className="mt-1 text-[12px] text-red-700">
                {fieldErrors.workEmail}
              </p>
            )}
          </div>
        </div>

        {/* Main Access Problem / Experience / Discussion Notes */}
        <div>
          <label htmlFor="hub-desc" className="block text-[13px] font-semibold text-navy">
            {route === "project_enquiry"
              ? "Main Access Problem"
              : route === "public_authority"
                ? "Discussion Objectives & Context"
                : "Relevant Experience & Track Record"}{" "}
            <span className="text-energy-orange">*</span>
          </label>
          <textarea
            id="hub-desc"
            rows={4}
            required
            placeholder={
              route === "project_enquiry"
                ? "Briefly describe the crossing barrier, indirect route, or shared metro-access opportunity around your property..."
                : route === "public_authority"
                  ? "Share any specific stations, corridors, policy questions, or preferred scheduling window for a discussion..."
                  : "Summarise relevant pedestrian bridge, metro interface, civil/EPC, vertical transport, or O&M experience..."
            }
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${inputCls} resize-y ${fieldErrors.description ? "border-red-600" : ""}`}
          />
          {fieldErrors.description && (
            <p className="mt-1 text-[12px] text-red-700">
              {fieldErrors.description}
            </p>
          )}
        </div>

        {/* Optional Details & Attachment Reference (Route A only — keeps initial form light) */}
        {route === "project_enquiry" && (
          <div className="border border-border-grey bg-light-grey/40">
            <button
              type="button"
              onClick={() => setShowOptionalDetails((v) => !v)}
              aria-expanded={showOptionalDetails}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <span className="text-[13.5px] font-semibold text-navy">
                Optional: Add project details &amp; site plan / photo reference
              </span>
              {showOptionalDetails ? (
                <ChevronUp className="h-4 w-4 text-navy" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-navy" aria-hidden="true" />
              )}
            </button>

            {showOptionalDetails && (
              <div className="px-5 pb-5 pt-2 border-t border-border-grey space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="hub-proj-name" className="block text-[12.5px] font-semibold text-navy">
                      Property / Project Name (Optional)
                    </label>
                    <input
                      id="hub-proj-name"
                      type="text"
                      placeholder="Development or society name"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="hub-stage" className="block text-[12.5px] font-semibold text-navy">
                      Development Stage
                    </label>
                    <select
                      id="hub-stage"
                      value={projectStage}
                      onChange={(e) =>
                        setProjectStage(e.target.value as ProjectStageValue)
                      }
                      className={inputCls}
                    >
                      {PROJECT_STAGES.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hub-funding" className="block text-[12.5px] font-semibold text-navy">
                      Shared Participation Interest
                    </label>
                    <select
                      id="hub-funding"
                      value={sharedFundingInterest}
                      onChange={(e) =>
                        setSharedFundingInterest(
                          e.target.value as SharedFundingInterestValue
                        )
                      }
                      className={inputCls}
                    >
                      {SHARED_FUNDING_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="hub-attachment" className="block text-[12.5px] font-semibold text-navy">
                    Reference File / Site Image (Optional — PDF, JPG, PNG, WebP up to 10 MB)
                  </label>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="hub-attachment"
                      className="inline-flex items-center gap-2 border border-navy/35 bg-white px-4 py-2 text-[13px] font-semibold text-navy hover:bg-light-grey cursor-pointer"
                    >
                      <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Select Reference File</span>
                    </label>
                    <input
                      id="hub-attachment"
                      type="file"
                      accept=".pdf,image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    {attachmentMeta && (
                      <span className="inline-flex items-center gap-2 bg-white border border-border-grey px-3 py-1.5 font-mono text-[11.5px] text-navy">
                        <span>
                          {attachmentMeta.fileName} (
                          {Math.max(1, Math.round(attachmentMeta.sizeBytes / 1024))} KB)
                        </span>
                        <button
                          type="button"
                          onClick={() => setAttachmentMeta(null)}
                          aria-label="Remove attachment reference"
                          className="text-steel-grey hover:text-navy cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </span>
                    )}
                  </div>
                  {attachmentNote && (
                    <p className="mt-1.5 text-[12px] text-red-700">
                      {attachmentNote}
                    </p>
                  )}
                  <p className="mt-1.5 text-[12px] text-steel-grey">
                    File metadata is logged with your enquiry so our team knows
                    reference plans are ready for secure email transfer during
                    follow-up.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-[13.5px] text-red-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border-grey">
          <p className="text-[12.5px] text-graphite">
            Fields marked <span className="text-energy-orange">*</span> are
            required. Non-binding initial enquiry.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-energy-orange px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                {route === "public_authority"
                  ? "Request Authority Discussion"
                  : route === "technical_partnership"
                    ? "Submit Partner Capability"
                    : "Submit Project Enquiry"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

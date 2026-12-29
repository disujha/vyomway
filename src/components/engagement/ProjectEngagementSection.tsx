"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Flag,
  Loader2,
  Send,
  ShieldCheck,
  ThumbsUp,
  X,
} from "lucide-react";
import {
  ISSUE_REPORT_CATEGORIES,
  STAKEHOLDER_CATEGORIES,
  STAKEHOLDER_INTEREST_CATEGORIES,
  SUGGESTION_CATEGORIES,
  type IssueReportCategoryValue,
  type PublicApprovedContribution,
  type PublicEngagementSummaryView,
  type StakeholderCategoryValue,
  type StakeholderInterestValue,
  type SuggestionCategoryValue,
} from "@/lib/engagement-schema";
import { LocationPinPicker } from "@/components/engagement/LocationPinPicker";
import { SITE_CONFIG } from "@/lib/site-config";

type ActivePanel = "none" | "suggest" | "report" | "partner";

interface ProjectEngagementSectionProps {
  projectId: string;
  projectTitle: string;
  stationId: string;
  stationName: string;
  opportunityId?: string;
  projectStatus: string;
  participationOpen?: boolean;
  mapCenter: { lat: number; lng: number };
  sourcePage: string;
}

export function ProjectEngagementSection({
  projectId,
  projectTitle,
  stationId,
  stationName,
  opportunityId = "",
  projectStatus,
  participationOpen = true,
  mapCenter,
  sourcePage,
}: ProjectEngagementSectionProps) {
  const [summary, setSummary] = useState<PublicEngagementSummaryView>({
    projectId,
    supportCount: 0,
    approvedSuggestionCount: 0,
    issueReportCount: 0,
    approvedPublicCommentCount: 0,
    lastActivityAt: null,
  });
  const [viewerSupported, setViewerSupported] = useState(false);
  const [approvedContributions, setApprovedContributions] = useState<
    PublicApprovedContribution[]
  >([]);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [loadingInitial, setLoadingInitial] = useState(true);

  const [activePanel, setActivePanel] = useState<ActivePanel>("none");
  const [supportBusy, setSupportBusy] = useState(false);
  const [supportBanner, setSupportBanner] = useState<string | null>(null);
  const [supportError, setSupportError] = useState<string | null>(null);

  // Suggest form state
  const [sugCategory, setSugCategory] = useState<SuggestionCategoryValue>(
    "better_pedestrian_route"
  );
  const [sugMessage, setSugMessage] = useState("");
  const [sugAltRoute, setSugAltRoute] = useState("");
  const [sugLocationText, setSugLocationText] = useState("");
  const [sugCoords, setSugCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [sugPhotoId, setSugPhotoId] = useState("");
  const [sugPhotoLabel, setSugPhotoLabel] = useState<string | null>(null);
  const [sugName, setSugName] = useState("");
  const [sugStakeholder, setSugStakeholder] = useState("");
  const [sugEmail, setSugEmail] = useState("");
  const [sugPhone, setSugPhone] = useState("");
  const [sugDisplayConsent, setSugDisplayConsent] = useState(false);
  const [sugContactConsent, setSugContactConsent] = useState(false);
  const [sugPrivacyAck, setSugPrivacyAck] = useState(false);
  const [sugWebsite, setSugWebsite] = useState("");

  // Issue report form state
  const [rptCategory, setRptCategory] = useState<IssueReportCategoryValue>(
    "unsafe_pedestrian_crossing"
  );
  const [rptDescription, setRptDescription] = useState("");
  const [rptLocationText, setRptLocationText] = useState("");
  const [rptCoords, setRptCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [rptLocationSource, setRptLocationSource] = useState<
    "manual" | "map_pin" | "gps_explicit"
  >("manual");
  const [rptPhotoId, setRptPhotoId] = useState("");
  const [rptPhotoLabel, setRptPhotoLabel] = useState<string | null>(null);
  const [rptName, setRptName] = useState("");
  const [rptEmail, setRptEmail] = useState("");
  const [rptPhone, setRptPhone] = useState("");
  const [rptContactConsent, setRptContactConsent] = useState(false);
  const [rptPrivacyAck, setRptPrivacyAck] = useState(false);
  const [rptWebsite, setRptWebsite] = useState("");

  // Developer / Society participation lead form state
  const [leadName, setLeadName] = useState("");
  const [leadOrg, setLeadOrg] = useState("");
  const [leadDesignation, setLeadDesignation] = useState("");
  const [leadStakeholder, setLeadStakeholder] =
    useState<StakeholderCategoryValue>("property_developer");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadDev, setLeadDev] = useState("");
  const [leadInterest, setLeadInterest] = useState<StakeholderInterestValue>(
    "interested_in_direct_metro_connection"
  );
  const [leadMessage, setLeadMessage] = useState("");
  const [leadConsent, setLeadConsent] = useState(false);
  const [leadWebsite, setLeadWebsite] = useState("");

  // Shared form UX states
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoUploadMsg, setPhotoUploadMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<{
    kind: ActivePanel;
    refId: string;
    message: string;
  } | null>(null);

  // Abuse report inline state
  const [abuseTargetId, setAbuseTargetId] = useState<string | null>(null);
  const [abuseReason, setAbuseReason] = useState("spam_or_promotional");
  const [abuseNotice, setAbuseNotice] = useState<Record<string, string>>({});

  const loadEngagement = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/engagement/${encodeURIComponent(projectId)}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const json = await res.json();
      if (json.ok) {
        setSummary(json.summary);
        setViewerSupported(Boolean(json.viewerSupported));
        setApprovedContributions(json.approvedContributions ?? []);
        setStorageAvailable(Boolean(json.storageAvailable));
      }
    } finally {
      setLoadingInitial(false);
    }
  }, [projectId]);

  useEffect(() => {
    void loadEngagement();
  }, [loadEngagement]);

  async function handleSupportToggle() {
    setSupportError(null);
    setSupportBanner(null);
    setSupportBusy(true);
    try {
      const method = viewerSupported ? "DELETE" : "POST";
      const res = await fetch(
        `/api/engagement/${encodeURIComponent(projectId)}/support`,
        {
          method,
          headers:
            method === "POST"
              ? { "Content-Type": "application/json" }
              : undefined,
          body:
            method === "POST"
              ? JSON.stringify({ stationId, opportunityId })
              : undefined,
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setSupportError(
          json.error ||
            "Could not update support right now. Please try again shortly."
        );
        return;
      }
      setViewerSupported(Boolean(json.supported));
      setSummary((prev) => ({
        ...prev,
        supportCount:
          typeof json.supportCount === "number"
            ? json.supportCount
            : prev.supportCount,
      }));
      if (json.supported) {
        setSupportBanner(
          json.message ||
            "Thank you for supporting better connectivity. Your response helps us understand local interest in this improvement."
        );
      } else {
        setSupportBanner("Your support expression has been withdrawn.");
      }
    } catch {
      setSupportError("Network error while recording support.");
    } finally {
      setSupportBusy(false);
    }
  }

  async function handlePhotoUpload(
    e: ChangeEvent<HTMLInputElement>,
    target: "suggest" | "report"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUploadMsg(null);
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPhotoUploadMsg("Please select a JPEG, PNG, or WebP photograph.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoUploadMsg("Photograph must be smaller than 5 MB.");
      return;
    }

    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/engagement/photos", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setPhotoUploadMsg(
          json.error ||
            "Could not upload photograph right now. You can still submit without a photo."
        );
        return;
      }
      const label = `${file.name} (${Math.round((json.sizeBytes ?? file.size) / 1024)} KB · EXIF removed · private moderation)`;
      if (target === "suggest") {
        setSugPhotoId(json.photoId);
        setSugPhotoLabel(label);
      } else {
        setRptPhotoId(json.photoId);
        setRptPhotoLabel(label);
      }
      setPhotoUploadMsg("Photograph uploaded securely and stripped of EXIF metadata.");
    } catch {
      setPhotoUploadMsg("Upload failed due to a network error.");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function submitSuggestion(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    setSubmitting(true);
    try {
      const res = await fetch(
        `/api/engagement/${encodeURIComponent(projectId)}/suggestions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            stationId,
            opportunityId,
            category: sugCategory,
            message: sugMessage,
            alternativeRoute: sugAltRoute,
            suggestedLocation: sugLocationText,
            locationCoordinates: sugCoords,
            photoId: sugPhotoId,
            contactName: sugName,
            stakeholderCategory: sugStakeholder,
            contactEmail: sugEmail,
            contactPhone: sugPhone,
            publicDisplayConsent: sugDisplayConsent,
            contactConsent: sugContactConsent,
            acknowledgesPrivacy: sugPrivacyAck,
            website: sugWebsite,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setFormError(json.error || "Please review the highlighted fields.");
        return;
      }
      setFormSuccess({
        kind: "suggest",
        refId: json.commentId,
        message:
          json.message ||
          "Thank you. Your suggestion has been submitted for review by VYOMWAY.",
      });
      setSugMessage("");
      setSugAltRoute("");
      setSugPhotoId("");
      setSugPhotoLabel(null);
      setSugPrivacyAck(false);
    } catch {
      setFormError("Network error submitting suggestion.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitReport(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/engagement/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          stationId,
          category: rptCategory,
          description: rptDescription,
          locationLabel: rptLocationText || stationName,
          locationCoordinates: rptCoords,
          locationSource: rptLocationSource,
          photoId: rptPhotoId,
          reporterName: rptName,
          reporterEmail: rptEmail,
          reporterPhone: rptPhone,
          contactConsent: rptContactConsent,
          acknowledgesPrivacy: rptPrivacyAck,
          website: rptWebsite,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setFormError(json.error || "Please review your report details.");
        return;
      }
      setFormSuccess({
        kind: "report",
        refId: json.reportId,
        message:
          json.message ||
          "Thank you. Your connectivity issue report has been received for moderation and site verification review.",
      });
      setRptDescription("");
      setRptPhotoId("");
      setRptPhotoLabel(null);
      setRptPrivacyAck(false);
      void loadEngagement();
    } catch {
      setFormError("Network error submitting issue report.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitPartnerLead(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    setSubmitting(true);
    try {
      const res = await fetch(
        `/api/engagement/${encodeURIComponent(projectId)}/leads`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            stationId,
            opportunityId,
            name: leadName,
            organisation: leadOrg,
            designation: leadDesignation,
            stakeholderCategory: leadStakeholder,
            email: leadEmail,
            phone: leadPhone,
            associatedDevelopment: leadDev,
            interestCategory: leadInterest,
            message: leadMessage,
            consentToContact: leadConsent,
            sourcePage,
            website: leadWebsite,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setFormError(json.error || "Please review the required stakeholder fields.");
        return;
      }
      setFormSuccess({
        kind: "partner",
        refId: json.leadId,
        message:
          json.message ||
          "Thank you. Your participation enquiry has been routed to VYOMWAY's project-development team.",
      });
      setLeadMessage("");
      setLeadConsent(false);
    } catch {
      setFormError("Network error submitting stakeholder enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitAbuseFlag(commentId: string) {
    try {
      const res = await fetch(
        `/api/engagement/comments/${encodeURIComponent(commentId)}/report-abuse`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: abuseReason }),
        }
      );
      const json = await res.json();
      setAbuseNotice((prev) => ({
        ...prev,
        [commentId]: json.ok
          ? "Flagged for moderator review."
          : json.error || "Could not submit report.",
      }));
      setAbuseTargetId(null);
    } catch {
      setAbuseNotice((prev) => ({
        ...prev,
        [commentId]: "Network error flagging contribution.",
      }));
    }
  }

  function openPanel(next: ActivePanel) {
    setFormError(null);
    setFormSuccess(null);
    setPhotoUploadMsg(null);
    setActivePanel((prev) => (prev === next ? "none" : next));
  }

  const inputClass =
    "mt-1.5 w-full border border-border-grey bg-white px-3.5 py-2.5 text-[14.5px] text-navy placeholder:text-graphite/55 focus:border-infra-blue focus:outline-none";

  return (
    <section
      id="project-participation"
      className="scroll-mt-24 border-t border-navy/20 pt-14 space-y-10"
    >
      {/* Editorial Header + Separate Lifecycle / Participation Status Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
            Public Participation &amp; Project Engagement
          </p>
          <h2 className="font-heading text-[32px] sm:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
            Could this connection make your journey easier?
          </h2>
          <p className="text-[17px] leading-[1.6] text-graphite max-w-2xl">
            Share your experience, support this improvement or suggest how the
            connection around {stationName} could work better.
          </p>
        </div>

        {/* Separate Technical Status vs Participation Indicators */}
        <div className="lg:col-span-5 border border-border-grey bg-light-grey/60 p-5 grid grid-cols-2 gap-4 text-[13px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite/70">
              Project status
            </div>
            <div className="mt-1 font-heading text-[15px] font-bold text-navy">
              {projectStatus}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite/70">
              Community participation
            </div>
            <div className="mt-1 font-heading text-[15px] font-bold text-infra-blue">
              {participationOpen ? "Open" : "Closed"}
            </div>
          </div>
          <div className="pt-3 border-t border-border-grey">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite/70">
              Support expressions
            </div>
            <div className="mt-1 font-mono text-[20px] font-bold text-navy">
              {loadingInitial ? "—" : summary.supportCount}
            </div>
          </div>
          <div className="pt-3 border-t border-border-grey">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite/70">
              Approved suggestions
            </div>
            <div className="mt-1 font-mono text-[20px] font-bold text-navy">
              {loadingInitial ? "—" : summary.approvedPublicCommentCount}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Progressive-Disclosure Action Bar */}
      <div className="border border-border-grey bg-white p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* 1. Support this idea */}
          <button
            type="button"
            disabled={supportBusy || !participationOpen}
            onClick={handleSupportToggle}
            className={`min-h-[54px] px-5 py-3.5 text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 ${
              viewerSupported
                ? "bg-navy text-white border border-navy"
                : "bg-energy-orange text-white hover:bg-[#DC6F12]"
            }`}
          >
            {supportBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <ThumbsUp className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {viewerSupported ? "Support recorded" : "Support this idea"}
            </span>
          </button>

          {/* 2. Suggest an improvement */}
          <button
            type="button"
            onClick={() => openPanel("suggest")}
            aria-expanded={activePanel === "suggest"}
            className={`min-h-[54px] px-5 py-3.5 text-[14.5px] font-semibold border transition-colors cursor-pointer ${
              activePanel === "suggest"
                ? "border-navy bg-navy text-white"
                : "border-navy bg-white text-navy hover:bg-light-grey"
            }`}
          >
            Suggest an improvement
          </button>

          {/* 3. Report a local issue */}
          <button
            type="button"
            onClick={() => openPanel("report")}
            aria-expanded={activePanel === "report"}
            className={`min-h-[54px] px-5 py-3.5 text-[14.5px] font-semibold border transition-colors cursor-pointer ${
              activePanel === "report"
                ? "border-navy bg-navy text-white"
                : "border-navy bg-white text-navy hover:bg-light-grey"
            }`}
          >
            Report a local issue
          </button>

          {/* 4. Participate or partner (commercially prioritized) */}
          <button
            type="button"
            onClick={() => openPanel("partner")}
            aria-expanded={activePanel === "partner"}
            className={`min-h-[54px] px-5 py-3.5 text-[14.5px] font-semibold border transition-colors cursor-pointer ${
              activePanel === "partner"
                ? "border-infra-blue bg-infra-blue text-white"
                : "border-infra-blue bg-[#E8F4FB] text-navy hover:bg-infra-blue hover:text-white"
            }`}
          >
            Participate or partner
          </button>
        </div>

        {/* Support status & withdrawal bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border-grey text-[13px]">
          <div className="text-graphite">
            {summary.supportCount > 0 ? (
              <strong className="text-navy">
                {summary.supportCount}{" "}
                {summary.supportCount === 1 ? "person" : "people"} expressed
                support.
              </strong>
            ) : (
              <span>
                Be the first to express support for better pedestrian access
                around {stationName}.
              </span>
            )}{" "}
            <span className="text-graphite/80">
              Support expressions indicate visitor interest. They do not
              represent formal public consultation, statutory approval or
              landowner consent.
            </span>
          </div>

          {viewerSupported && (
            <button
              type="button"
              onClick={handleSupportToggle}
              disabled={supportBusy}
              className="text-[12.5px] font-semibold text-graphite underline hover:text-navy shrink-0 cursor-pointer"
            >
              Withdraw support
            </button>
          )}
        </div>

        {supportBanner && (
          <div
            role="status"
            className="flex items-start gap-2.5 border-l-4 border-infra-blue bg-light-grey px-4 py-3 text-[14px] text-navy"
          >
            <CheckCircle2 className="h-4 w-4 text-infra-blue shrink-0 mt-0.5" />
            <span>{supportBanner}</span>
          </div>
        )}
        {supportError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-[#C62828]/30 bg-[#FDF2F2] px-4 py-3 text-[13.5px] text-[#8E1C1C]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{supportError}</span>
          </div>
        )}
        {!storageAvailable && !loadingInitial && (
          <p className="font-mono text-[11px] text-graphite/75">
            Live Firebase Admin engagement storage is not configured in this
            local environment yet; submissions require live backend credentials.
          </p>
        )}
      </div>

      {/* PROGRESSIVE DISCLOSURE PANEL: SUGGEST AN IMPROVEMENT */}
      {activePanel === "suggest" && (
        <form
          onSubmit={submitSuggestion}
          className="border border-navy/30 bg-white p-6 sm:p-9 space-y-6"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-grey">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                Suggest an Improvement
              </p>
              <h3 className="mt-1 font-heading text-[24px] font-bold text-navy">
                Have a better idea for this connection?
              </h3>
              <p className="mt-1 text-[14.5px] text-graphite">
                What would make this Metro connection around {stationName}{" "}
                better? All suggestions are moderated before any public display.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel("none")}
              aria-label="Close suggestion form"
              className="p-2 text-graphite hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              value={sugWebsite}
              onChange={(e) => setSugWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Improvement Category *
              </label>
              <select
                value={sugCategory}
                onChange={(e) =>
                  setSugCategory(e.target.value as SuggestionCategoryValue)
                }
                className={inputClass}
              >
                {SUGGESTION_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Specific Location / Street (Optional)
              </label>
              <input
                type="text"
                value={sugLocationText}
                onChange={(e) => setSugLocationText(e.target.value)}
                placeholder="e.g. West exit junction, service road..."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy">
              What would make this Metro connection better? *
            </label>
            <textarea
              rows={4}
              required
              value={sugMessage}
              onChange={(e) => setSugMessage(e.target.value)}
              placeholder="Describe your idea, who it would help, and why it fits this location..."
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy">
              Optional Alternative Route or Alignment Idea
            </label>
            <input
              type="text"
              value={sugAltRoute}
              onChange={(e) => setSugAltRoute(e.target.value)}
              placeholder="Optional: suggest an alternative street crossing or entry alignment"
              className={inputClass}
            />
          </div>

          <LocationPinPicker
            center={mapCenter}
            value={sugCoords}
            onChange={(coords) => setSugCoords(coords)}
          />

          {/* Optional Photo Upload */}
          <div className="border border-border-grey bg-light-grey/40 p-4 space-y-2.5">
            <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-navy">
              <Camera className="h-4 w-4 text-infra-blue" aria-hidden="true" />
              Optional Photograph (JPEG / PNG / WebP, max 5 MB)
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={uploadingPhoto}
              onChange={(e) => void handlePhotoUpload(e, "suggest")}
              className="block w-full text-[13px] text-graphite file:mr-4 file:border file:border-navy file:bg-white file:px-3.5 py-1.5 file:py-1.5 file:text-[12.5px] file:font-semibold file:text-navy"
            />
            {sugPhotoLabel && (
              <p className="text-[12.5px] text-navy font-medium">
                Attached: {sugPhotoLabel}
              </p>
            )}
            {photoUploadMsg && (
              <p className="text-[12.5px] text-infra-blue">{photoUploadMsg}</p>
            )}
          </div>

          {/* Optional Contact & Separate Consents */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2 border-t border-border-grey">
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Name (Optional)
              </label>
              <input
                type="text"
                value={sugName}
                onChange={(e) => setSugName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Role (Optional)
              </label>
              <select
                value={sugStakeholder}
                onChange={(e) => setSugStakeholder(e.target.value)}
                className={inputClass}
              >
                <option value="">Prefer not to say</option>
                <option value="resident">Resident</option>
                <option value="commuter">Daily Commuter</option>
                <option value="housing_society">Housing Society</option>
                <option value="property_developer">Property Developer</option>
                <option value="commercial_property_owner">
                  Commercial Property Owner
                </option>
                <option value="technical_consultant">
                  Technical Consultant
                </option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Email (Optional, private)
              </label>
              <input
                type="email"
                value={sugEmail}
                onChange={(e) => setSugEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Phone (Optional, private)
              </label>
              <input
                type="tel"
                value={sugPhone}
                onChange={(e) => setSugPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-2.5 bg-light-grey border border-border-grey p-4 text-[13px] text-graphite">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={sugDisplayConsent}
                onChange={(e) => setSugDisplayConsent(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                If approved by VYOMWAY, you may display my first name and role
                alongside this suggestion publicly (email and phone are never
                published).
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={sugContactConsent}
                onChange={(e) => setSugContactConsent(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                VYOMWAY may contact me privately for clarification on this
                suggestion (optional).
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer text-navy font-medium">
              <input
                type="checkbox"
                checked={sugPrivacyAck}
                onChange={(e) => setSugPrivacyAck(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                I understand suggestions remain private until moderated and may
                be withdrawn at any time by writing to {SITE_CONFIG.contactEmail}
                . *
              </span>
            </label>
          </div>

          {formError && (
            <div className="border border-[#C62828]/30 bg-[#FDF2F2] p-3.5 text-[13.5px] text-[#8E1C1C]">
              {formError}
            </div>
          )}
          {formSuccess?.kind === "suggest" && (
            <div className="border-l-4 border-infra-blue bg-light-grey p-4 text-[14px] text-navy">
              <strong>{formSuccess.message}</strong> Reference:{" "}
              <span className="font-mono">{formSuccess.refId}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-energy-orange px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Submit Suggestion for Review
            </button>
          </div>
        </form>
      )}

      {/* PROGRESSIVE DISCLOSURE PANEL: REPORT A LOCAL ISSUE */}
      {activePanel === "report" && (
        <form
          onSubmit={submitReport}
          className="border border-navy/30 bg-white p-6 sm:p-9 space-y-6"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-grey">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-energy-orange">
                Report a Connectivity Issue
              </p>
              <h3 className="mt-1 font-heading text-[24px] font-bold text-navy">
                Tell us what makes this journey difficult.
              </h3>
              <p className="mt-1 text-[14.5px] text-graphite">
                Reports around {stationName} enter VYOMWAY&apos;s moderation and
                field verification workflow and are never published as verified
                facts automatically.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel("none")}
              aria-label="Close report form"
              className="p-2 text-graphite hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              value={rptWebsite}
              onChange={(e) => setRptWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Issue Category *
              </label>
              <select
                value={rptCategory}
                onChange={(e) =>
                  setRptCategory(e.target.value as IssueReportCategoryValue)
                }
                className={inputClass}
              >
                {ISSUE_REPORT_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Street, Exit, or Junction Reference
              </label>
              <input
                type="text"
                value={rptLocationText}
                onChange={(e) => setRptLocationText(e.target.value)}
                placeholder={`Near ${stationName}`}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy">
              Describe the Pedestrian Access Issue *
            </label>
            <textarea
              rows={4}
              required
              value={rptDescription}
              onChange={(e) => setRptDescription(e.target.value)}
              placeholder="Describe the road crossing hazard, missing footpath, detour, lighting gap, or accessibility barrier..."
              className={inputClass}
            />
          </div>

          <LocationPinPicker
            center={mapCenter}
            value={rptCoords}
            onChange={(coords, source) => {
              setRptCoords(coords);
              setRptLocationSource(source);
            }}
          />

          <div className="border border-border-grey bg-light-grey/40 p-4 space-y-2.5">
            <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-navy">
              <Camera className="h-4 w-4 text-infra-blue" aria-hidden="true" />
              Attach a Street Photograph (Optional, EXIF metadata removed)
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={uploadingPhoto}
              onChange={(e) => void handlePhotoUpload(e, "report")}
              className="block w-full text-[13px] text-graphite file:mr-4 file:border file:border-navy file:bg-white file:px-3.5 file:py-1.5 file:text-[12.5px] file:font-semibold file:text-navy"
            />
            {rptPhotoLabel && (
              <p className="text-[12.5px] text-navy font-medium">
                Attached: {rptPhotoLabel}
              </p>
            )}
            {photoUploadMsg && (
              <p className="text-[12.5px] text-infra-blue">{photoUploadMsg}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border-grey">
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={rptName}
                onChange={(e) => setRptName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Email (Optional, private)
              </label>
              <input
                type="email"
                value={rptEmail}
                onChange={(e) => setRptEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Phone (Optional, private)
              </label>
              <input
                type="tel"
                value={rptPhone}
                onChange={(e) => setRptPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-2.5 bg-light-grey border border-border-grey p-4 text-[13px] text-graphite">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rptContactConsent}
                onChange={(e) => setRptContactConsent(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                VYOMWAY may contact me privately if clarification is needed for
                site verification (optional).
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer text-navy font-medium">
              <input
                type="checkbox"
                checked={rptPrivacyAck}
                onChange={(e) => setRptPrivacyAck(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                I understand this report enters private moderation and does not
                constitute an emergency service or formal municipal complaint. *
              </span>
            </label>
          </div>

          {formError && (
            <div className="border border-[#C62828]/30 bg-[#FDF2F2] p-3.5 text-[13.5px] text-[#8E1C1C]">
              {formError}
            </div>
          )}
          {formSuccess?.kind === "report" && (
            <div className="border-l-4 border-infra-blue bg-light-grey p-4 text-[14px] text-navy">
              <strong>{formSuccess.message}</strong> Reference:{" "}
              <span className="font-mono">{formSuccess.refId}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-infra-blue disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Submit Issue Report
            </button>
          </div>
        </form>
      )}

      {/* PROGRESSIVE DISCLOSURE PANEL: DEVELOPER / SOCIETY / PARTNER INTEREST */}
      {activePanel === "partner" && (
        <form
          onSubmit={submitPartnerLead}
          className="border-2 border-navy bg-white p-6 sm:p-9 space-y-6"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-grey">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-energy-orange">
                Developers, Builders, Housing Societies &amp; Partners
              </p>
              <h3 className="mt-1 font-heading text-[24px] sm:text-[28px] font-bold text-navy">
                Could your development help make this connection possible?
              </h3>
              <p className="mt-1 text-[14.5px] text-graphite">
                Station &amp; project context prefilled:{" "}
                <strong className="text-navy">
                  {projectTitle} ({stationName})
                </strong>
                . Contact details are stored strictly privately in VYOMWAY&apos;s
                CRM triage.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel("none")}
              aria-label="Close partner participation form"
              className="p-2 text-graphite hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              value={leadWebsite}
              onChange={(e) => setLeadWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Organisation / Housing Society *
              </label>
              <input
                type="text"
                required
                value={leadOrg}
                onChange={(e) => setLeadOrg(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Designation / Role *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Project Director, Society Secretary"
                value={leadDesignation}
                onChange={(e) => setLeadDesignation(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Stakeholder Category *
              </label>
              <select
                value={leadStakeholder}
                onChange={(e) =>
                  setLeadStakeholder(e.target.value as StakeholderCategoryValue)
                }
                className={inputClass}
              >
                {STAKEHOLDER_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Associated Development / Property *
              </label>
              <input
                type="text"
                required
                placeholder="Building, business park, township, or CHS name"
                value={leadDev}
                onChange={(e) => setLeadDev(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy">
              How would you like to participate? *
            </label>
            <select
              value={leadInterest}
              onChange={(e) =>
                setLeadInterest(e.target.value as StakeholderInterestValue)
              }
              className={inputClass}
            >
              {STAKEHOLDER_INTEREST_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Work / Official Email *
              </label>
              <input
                type="email"
                required
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-navy">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 ..."
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy">
              Context &amp; Objectives *
            </label>
            <textarea
              rows={3}
              required
              value={leadMessage}
              onChange={(e) => setLeadMessage(e.target.value)}
              placeholder="Share property frontage, proximity to the station, or how you would like to explore connectivity..."
              className={inputClass}
            />
          </div>

          <div className="bg-light-grey border border-border-grey p-4 text-[13px]">
            <label className="flex items-start gap-2.5 cursor-pointer text-navy font-medium">
              <input
                type="checkbox"
                checked={leadConsent}
                onChange={(e) => setLeadConsent(e.target.checked)}
                className="mt-1 accent-navy"
              />
              <span>
                I consent to VYOMWAY contacting me regarding this connectivity
                opportunity. Contact details are kept private and never
                published publicly. This expression of interest is non-binding.
                *
              </span>
            </label>
          </div>

          {formError && (
            <div className="border border-[#C62828]/30 bg-[#FDF2F2] p-3.5 text-[13.5px] text-[#8E1C1C]">
              {formError}
            </div>
          )}
          {formSuccess?.kind === "partner" && (
            <div className="border-l-4 border-energy-orange bg-light-grey p-4 text-[14px] text-navy">
              <strong>{formSuccess.message}</strong> Reference:{" "}
              <span className="font-mono">{formSuccess.refId}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-graphite">
              <ShieldCheck className="h-4 w-4 text-infra-blue" />
              Routed privately to VYOMWAY&apos;s project-development CRM
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-energy-orange px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Register Participation Interest
            </button>
          </div>
        </form>
      )}

      {/* MODERATED PUBLIC COMMUNITY CONTRIBUTIONS */}
      <div className="space-y-5 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
              Moderated Community Feedback
            </p>
            <h3 className="mt-1 font-heading text-[24px] font-bold text-navy">
              Approved Suggestions &amp; Observations
            </h3>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
            Moderated before publication &middot; Zero PII displayed
          </span>
        </div>

        {approvedContributions.length === 0 ? (
          <div className="border border-border-grey bg-light-grey/45 p-6 text-[15px] text-graphite">
            No moderated public suggestions have been published for{" "}
            {stationName} yet. Use <strong>Suggest an improvement</strong> above
            to share local insight for VYOMWAY&apos;s review.
          </div>
        ) : (
          <div className="divide-y divide-border-grey border-y border-border-grey">
            {approvedContributions.map((item) => (
              <article key={item.commentId} className="py-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="border border-navy/20 bg-light-grey px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-navy">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[13.5px] font-semibold text-navy">
                      {item.displayName || "Community participant"}
                    </span>
                    {item.stakeholderCategory && (
                      <span className="text-[12.5px] text-graphite capitalize">
                        &middot; {item.stakeholderCategory}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11.5px] text-graphite/70">
                    {item.createdAt.slice(0, 10)}
                  </span>
                </div>

                <p className="text-[15.5px] leading-[1.68] text-graphite">
                  {item.message}
                </p>

                {item.alternativeRoute && (
                  <p className="text-[14px] text-navy bg-light-grey/60 px-3.5 py-2 border-l-2 border-infra-blue">
                    <strong>Suggested route note:</strong> {item.alternativeRoute}
                  </p>
                )}

                {item.approvedPhotoUrl && (
                  <div className="pt-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.approvedPhotoUrl}
                      alt={`Approved community observation around ${stationName}`}
                      loading="lazy"
                      className="max-h-[260px] border border-border-grey object-cover"
                    />
                  </div>
                )}

                {item.officialUpdate && (
                  <div className="border-l-4 border-navy bg-[#F4F6F8] p-4 space-y-1">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-infra-blue">
                      Official VYOMWAY Update
                    </p>
                    <p className="text-[14px] leading-relaxed text-navy">
                      {item.officialUpdate}
                    </p>
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between gap-3">
                  {abuseNotice[item.commentId] ? (
                    <span className="font-mono text-[11px] text-infra-blue">
                      {abuseNotice[item.commentId]}
                    </span>
                  ) : abuseTargetId === item.commentId ? (
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                      <select
                        value={abuseReason}
                        onChange={(e) => setAbuseReason(e.target.value)}
                        className="border border-border-grey px-2 py-1 text-navy"
                      >
                        <option value="spam_or_promotional">Spam / promotional</option>
                        <option value="personal_information_exposed">
                          Personal information exposed
                        </option>
                        <option value="offensive_or_abusive">
                          Offensive / abusive
                        </option>
                        <option value="misleading_or_off_topic">
                          Misleading / off-topic
                        </option>
                        <option value="other">Other</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void submitAbuseFlag(item.commentId)}
                        className="bg-navy px-3 py-1 text-white font-semibold cursor-pointer"
                      >
                        Flag
                      </button>
                      <button
                        type="button"
                        onClick={() => setAbuseTargetId(null)}
                        className="text-graphite underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAbuseTargetId(item.commentId)}
                      className="inline-flex items-center gap-1 text-[12px] text-graphite/70 hover:text-navy cursor-pointer"
                    >
                      <Flag className="h-3 w-3" aria-hidden="true" />
                      Report abuse
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

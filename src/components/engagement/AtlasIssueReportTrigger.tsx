"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertTriangle, Camera, Loader2, Send, X } from "lucide-react";
import {
  ISSUE_REPORT_CATEGORIES,
  type IssueReportCategoryValue,
} from "@/lib/engagement-schema";
import { getApprovedEditorialStations } from "@/lib/editorial-stations";
import { LocationPinPicker } from "@/components/engagement/LocationPinPicker";

const STATIONS = getApprovedEditorialStations();

export function AtlasIssueReportTrigger() {
  const [open, setOpen] = useState(false);
  const [stationId, setStationId] = useState(STATIONS[0]?.slug ?? "");
  const [category, setCategory] = useState<IssueReportCategoryValue>(
    "unsafe_pedestrian_crossing"
  );
  const [locationLabel, setLocationLabel] = useState("");
  const [description, setDescription] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationSource, setLocationSource] = useState<
    "manual" | "map_pin" | "gps_explicit"
  >("manual");
  const [photoId, setPhotoId] = useState("");
  const [photoMsg, setPhotoMsg] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [privacyAck, setPrivacyAck] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const activeStation = STATIONS.find((s) => s.slug === stationId);

  async function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoMsg("Uploading & removing EXIF metadata...");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/engagement/photos", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setPhotoMsg(json.error || "Photo upload unavailable right now.");
        return;
      }
      setPhotoId(json.photoId);
      setPhotoMsg(`Attached cleanly (${file.name}, EXIF removed).`);
    } catch {
      setPhotoMsg("Network error uploading photo.");
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessRef(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/engagement/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: activeStation?.slug ?? "",
          stationId: activeStation?.slug ?? (locationLabel || "mumbai-metro"),
          category,
          description,
          locationLabel: locationLabel || activeStation?.stationName || "",
          locationCoordinates: coords,
          locationSource,
          photoId,
          reporterEmail: email,
          contactConsent: Boolean(email),
          acknowledgesPrivacy: privacyAck,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Please review the required fields.");
        return;
      }
      setSuccessRef(json.reportId);
      setDescription("");
      setPhotoId("");
      setPrivacyAck(false);
    } catch {
      setError("Network error submitting connectivity report.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-border-grey p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-energy-orange flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            On-Ground Connectivity Reporting
          </p>
          <h2 className="font-heading text-[22px] font-bold text-navy">
            Spotted a difficult crossing or missing footpath near a station?
          </h2>
          <p className="text-[14.5px] text-graphite">
            Pin the street location, attach an optional photograph, and route it
            directly into VYOMWAY&apos;s moderation and site-verification queue.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center justify-center gap-2 bg-energy-orange px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0 cursor-pointer"
        >
          {open ? "Close report form" : "Report a connectivity issue"}
        </button>
      </div>

      {open && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-navy/30 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-border-grey">
            <h3 className="font-heading text-[20px] font-bold text-navy">
              Report a Connectivity Issue
            </h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close report form"
              className="p-1.5 text-graphite hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Metro Station *
              </label>
              <select
                value={stationId}
                onChange={(e) => setStationId(e.target.value)}
                className="mt-1 w-full border border-border-grey bg-white px-3 py-2.5 text-[14px] text-navy"
              >
                {STATIONS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.stationName} — {s.locality}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Issue Category *
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as IssueReportCategoryValue)
                }
                className="mt-1 w-full border border-border-grey bg-white px-3 py-2.5 text-[14px] text-navy"
              >
                {ISSUE_REPORT_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Street / Junction
              </label>
              <input
                type="text"
                value={locationLabel}
                onChange={(e) => setLocationLabel(e.target.value)}
                placeholder="e.g. Service road east exit"
                className="mt-1 w-full border border-border-grey px-3 py-2.5 text-[14px] text-navy"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-navy">
              Describe the Issue *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What makes walking to or from this station unsafe or difficult?"
              className="mt-1 w-full border border-border-grey px-3 py-2.5 text-[14px] text-navy"
            />
          </div>

          <LocationPinPicker
            center={activeStation?.coordinates ?? { lat: 19.145, lng: 72.885 }}
            value={coords}
            onChange={(c, src) => {
              setCoords(c);
              setLocationSource(src);
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <div className="border border-border-grey bg-light-grey/40 p-3.5 space-y-2">
              <label className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-navy">
                <Camera className="h-4 w-4 text-infra-blue" />
                Optional Photograph (EXIF stripped)
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => void handlePhoto(e)}
                className="block w-full text-[12.5px] text-graphite"
              />
              {photoMsg && (
                <p className="text-[12px] text-infra-blue">{photoMsg}</p>
              )}
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-navy">
                Optional Email (Private follow-up only)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1 w-full border border-border-grey px-3 py-2.5 text-[14px] text-navy"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-[13px] text-navy cursor-pointer">
            <input
              type="checkbox"
              checked={privacyAck}
              onChange={(e) => setPrivacyAck(e.target.checked)}
              className="mt-1 accent-navy"
            />
            <span>
              I understand reports enter private moderation and require field
              verification before appearing publicly. *
            </span>
          </label>

          {error && (
            <div className="border border-[#C62828]/30 bg-[#FDF2F2] p-3 text-[13px] text-[#8E1C1C]">
              {error}
            </div>
          )}
          {successRef && (
            <div className="border-l-4 border-infra-blue bg-light-grey p-3.5 text-[13.5px] text-navy">
              Thank you — report recorded for moderation under reference{" "}
              <strong className="font-mono">{successRef}</strong>.
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-[14px] font-semibold text-white hover:bg-infra-blue disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Submit Connectivity Report
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

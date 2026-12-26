"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import {
  ENQUIRY_CATEGORIES,
  enquirySchema,
  type EnquiryCategoryValue,
} from "@/lib/enquiry-schema";

interface FormState {
  name: string;
  organisation: string;
  designation: string;
  businessEmail: string;
  phone: string;
  category: EnquiryCategoryValue;
  projectLocation: string;
  projectDescription: string;
  website: string;
}

const INITIAL_FORM_STATE: FormState = {
  name: "",
  organisation: "",
  designation: "",
  businessEmail: "",
  phone: "",
  category: "developer_township",
  projectLocation: "",
  projectDescription: "",
  website: "",
};

function resolveCategoryFromParam(param: string | null): EnquiryCategoryValue {
  if (!param) return "developer_township";
  const normalized = param.toLowerCase();
  const match = ENQUIRY_CATEGORIES.find(
    (c) => c.shortKey === normalized || c.value === normalized
  );
  return match ? match.value : "developer_township";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM_STATE,
    category: resolveCategoryFromParam(searchParams.get("category")),
  }));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    routedTo: string;
    categoryLabel: string;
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
      setSubmitError("Please review the highlighted fields before submitting.");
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
        setSubmitError(
          result.error ||
            "Unable to submit your enquiry right now. Please try again or email info@vyomway.com."
        );
        return;
      }

      setConfirmation({
        referenceId: result.referenceId,
        routedTo: result.routedTo,
        categoryLabel: result.categoryLabel,
      });
      setForm({
        ...INITIAL_FORM_STATE,
        category: form.category,
      });
    } catch {
      setSubmitError(
        "A network error prevented submission. Please verify your connection and retry, or write directly to info@vyomway.com."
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
                Thank you for reaching out to VYOMWAY.
              </h3>
            </div>
            <p className="text-[15.5px] leading-relaxed text-graphite">
              Your project enquiry has been logged and routed to our{" "}
              <strong className="font-semibold text-navy">
                {confirmation.categoryLabel}
              </strong>{" "}
              desk (<span className="font-medium text-navy">{confirmation.routedTo}</span>) for
              initial review.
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

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border-grey p-6 sm:p-10 space-y-6"
    >
      <div className="pb-5 border-b border-border-grey">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-infra-blue">
          Project &amp; Institutional Enquiry
        </p>
        <h2 className="mt-1 font-heading text-[24px] sm:text-[26px] font-bold text-navy">
          Share Your Connectivity Requirement
        </h2>
        <p className="mt-2 text-[14.5px] text-graphite leading-relaxed">
          Provide an overview of your site, transit context, or partnership scope.
          All submissions are handled confidentially.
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-[13px] font-semibold text-navy">
            Name <span className="text-energy-orange">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className={`${inputBase} ${fieldErrors.name ? "border-[#C62828]" : ""}`}
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">{fieldErrors.name}</p>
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
            placeholder="Developer, authority, or engineering firm"
            value={form.organisation}
            onChange={(e) => updateField("organisation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.organisation)}
            className={`${inputBase} ${fieldErrors.organisation ? "border-[#C62828]" : ""}`}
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
            placeholder="e.g. Project Director, Chief Planner"
            value={form.designation}
            onChange={(e) => updateField("designation", e.target.value)}
            aria-invalid={Boolean(fieldErrors.designation)}
            className={`${inputBase} ${fieldErrors.designation ? "border-[#C62828]" : ""}`}
          />
          {fieldErrors.designation && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.designation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-[13px] font-semibold text-navy"
          >
            Business Email <span className="text-energy-orange">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@organisation.com"
            value={form.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessEmail)}
            className={`${inputBase} ${fieldErrors.businessEmail ? "border-[#C62828]" : ""}`}
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.businessEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-[13px] font-semibold text-navy">
            Phone <span className="text-graphite/60 font-normal">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className={`${inputBase} ${fieldErrors.phone ? "border-[#C62828]" : ""}`}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-[13px] font-semibold text-navy">
            Enquiry Category <span className="text-energy-orange">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="category"
              name="category"
              required
              value={form.category}
              onChange={(e) =>
                updateField("category", e.target.value as EnquiryCategoryValue)
              }
              aria-invalid={Boolean(fieldErrors.category)}
              className={`block w-full appearance-none bg-white border border-border-grey px-4 py-3 pr-10 text-[15px] text-navy transition-colors focus:border-infra-blue focus:outline-none ${
                fieldErrors.category ? "border-[#C62828]" : ""
              }`}
            >
              {ENQUIRY_CATEGORIES.map((item) => (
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
          {fieldErrors.category && (
            <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
              {fieldErrors.category}
            </p>
          )}
        </div>
      </div>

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
          placeholder="City, corridor, or transit station vicinity"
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
          htmlFor="projectDescription"
          className="block text-[13px] font-semibold text-navy"
        >
          Project Description <span className="text-energy-orange">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          required
          rows={5}
          placeholder="Outline the connectivity requirement, approximate distance or site context, development scale, or partnership discipline."
          value={form.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          aria-invalid={Boolean(fieldErrors.projectDescription)}
          className={`${inputBase} resize-y ${
            fieldErrors.projectDescription ? "border-[#C62828]" : ""
          }`}
        />
        {fieldErrors.projectDescription && (
          <p className="mt-1.5 text-[12.5px] text-[#B3261E]">
            {fieldErrors.projectDescription}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[12.5px] text-graphite">
          Fields marked with <span className="text-energy-orange">*</span> are required.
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

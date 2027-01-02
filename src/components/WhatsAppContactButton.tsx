"use client";

import { useState } from "react";
import { MessageCircle, ShieldCheck, X, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface WhatsAppContactButtonProps {
  message?: string;
  label?: string;
  variant?: "light" | "dark" | "compact";
}

export function WhatsAppContactButton({
  message = "Hello VyomWay team, I would like to discuss a metro connectivity opportunity.",
  label = "Message on WhatsApp",
  variant = "light",
}: WhatsAppContactButtonProps) {
  const [showConsent, setShowConsent] = useState(false);
  const [consented, setConsented] = useState(false);

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;

  const buttonClasses =
    variant === "dark"
      ? "inline-flex items-center gap-2 border border-white/35 bg-white/[0.08] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white hover:text-navy transition-colors cursor-pointer"
      : variant === "compact"
        ? "inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8CD9BE] hover:text-white transition-colors cursor-pointer"
        : "inline-flex items-center gap-2 border border-urban-green/45 bg-urban-green-soft/60 px-4 py-2.5 text-[13.5px] font-semibold text-navy hover:bg-urban-green hover:text-white transition-colors cursor-pointer";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setConsented(false);
          setShowConsent(true);
        }}
        className={buttonClasses}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showConsent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-consent-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/75 backdrop-blur-xs p-4"
        >
          <div className="bg-white border border-border-grey border-t-4 border-t-urban-green w-full max-w-md p-6 space-y-5 shadow-2xl text-left text-graphite">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-urban-green font-semibold">
                  External Messaging Consent
                </p>
                <h3
                  id="whatsapp-consent-title"
                  className="mt-1 font-heading text-[20px] font-bold text-navy"
                >
                  Continue to WhatsApp
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConsent(false)}
                aria-label="Close WhatsApp consent dialog"
                className="p-1.5 text-graphite hover:text-navy border border-border-grey cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-[14px] leading-relaxed">
              <p>
                This opens WhatsApp in a new tab to message{" "}
                <strong className="text-navy">VyomWay</strong> at{" "}
                <span className="font-mono font-semibold text-navy">
                  {SITE_CONFIG.contactPhone}
                </span>
                .
              </p>
              <p className="text-[13px] text-graphite/85">
                WhatsApp is operated by a third-party service outside{" "}
                {SITE_CONFIG.domain}. Please use WhatsApp only for introductory
                coordination and avoid sharing confidential property drawings or
                sensitive personal records until a formal channel is agreed.
              </p>
            </div>

            <label className="flex items-start gap-2.5 bg-light-grey border border-border-grey p-3.5 text-[13px] text-navy cursor-pointer">
              <input
                type="checkbox"
                checked={consented}
                onChange={(e) => setConsented(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-navy shrink-0 cursor-pointer"
              />
              <span>
                I understand I am leaving vyomway.com to contact VyomWay via
                WhatsApp and consent to receiving a response on WhatsApp or
                phone.
              </span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowConsent(false)}
                className="border border-border-grey px-4 py-2 text-[13.5px] font-semibold text-graphite hover:text-navy cursor-pointer"
              >
                Cancel
              </button>
              {consented ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowConsent(false)}
                  className="inline-flex items-center gap-2 bg-urban-green px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-navy transition-colors"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 bg-steel-grey/40 px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-not-allowed"
                >
                  <span>Confirm to Continue</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

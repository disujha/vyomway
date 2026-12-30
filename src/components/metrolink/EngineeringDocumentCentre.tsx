"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  FileText,
  Printer,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  ENGINEERING_DOCUMENTS,
  type EngineeringDocumentItem,
} from "@/lib/metrolink-v2-data";

export function EngineeringDocumentCentre() {
  const [viewingDoc, setViewingDoc] = useState<EngineeringDocumentItem | null>(
    null
  );

  return (
    <div className="space-y-6">
      {/* Document Register Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENGINEERING_DOCUMENTS.map((doc) => {
          const isPublished = doc.status === "Concept Brief Published";
          return (
            <article
              key={doc.id}
              className="border border-border-grey bg-white p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-navy bg-light-grey px-2.5 py-1 border border-border-grey">
                    {doc.docNumber}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 ${
                      isPublished
                        ? "bg-urban-green-soft text-urban-green"
                        : "bg-steel-light text-steel-grey"
                    }`}
                  >
                    {isPublished ? (
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3 w-3" aria-hidden="true" />
                    )}
                    {doc.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-[20px] font-bold text-navy leading-snug">
                    {doc.category}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-steel-grey">
                    Version: {doc.version} &middot; Issued: {doc.issueDate}
                  </p>
                </div>

                <p className="text-[14px] leading-relaxed text-graphite">
                  {doc.summary}
                </p>

                <div className="bg-light-grey/70 border-l-2 border-navy/40 px-3.5 py-2.5 text-[12px] text-graphite">
                  <strong className="text-navy font-mono text-[10px] uppercase tracking-[0.1em] block">
                    Applicable Design Assumptions
                  </strong>
                  <span className="mt-0.5 block leading-relaxed">
                    {doc.assumptions}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-border-grey flex flex-wrap items-center justify-between gap-3">
                {isPublished ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setViewingDoc(doc)}
                      className="inline-flex items-center gap-2 bg-navy px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-infra-blue transition-colors cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Concept Brief
                    </button>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-urban-green">
                      Reviewed Concept Release
                    </span>
                  </>
                ) : (
                  <>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-infra-blue hover:text-navy transition-colors"
                    >
                      Prepared during project feasibility
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-steel-grey">
                      Not yet issued
                    </span>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Transparency Statement */}
      <p className="font-mono text-[11.5px] leading-relaxed text-steel-grey max-w-4xl">
        Only prepared and reviewed concept briefs are published for immediate
        inspection. Site-specific structural calculations, operator station
        interface dossiers, and EPC erection method statements are authored
        strictly during project engagement with licensed consultants and
        contractors.
      </p>

      {/* Clean Document Reader Modal */}
      {viewingDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-viewer-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-navy-dark/80 backdrop-blur-xs p-4 sm:p-6"
        >
          <div className="bg-white border border-border-grey w-full max-w-3xl max-h-[88vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-navy text-white flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8CD9BE]">
                  {viewingDoc.docNumber} &middot; {viewingDoc.version} &middot;{" "}
                  {viewingDoc.issueDate}
                </p>
                <h3
                  id="doc-viewer-title"
                  className="mt-1 font-heading text-[22px] font-bold text-white"
                >
                  {viewingDoc.category}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 border border-white/30 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white hover:bg-white hover:text-navy transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setViewingDoc(null)}
                  aria-label="Close document viewer"
                  className="p-1.5 border border-white/30 text-white hover:bg-white hover:text-navy transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="bg-light-grey border-l-3 border-urban-green p-4 text-[13px] text-graphite space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-urban-green">
                  Document Status: {viewingDoc.status}
                </p>
                <p>
                  <strong className="text-navy">Design Assumptions:</strong>{" "}
                  {viewingDoc.assumptions}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-navy font-medium">
                {viewingDoc.summary}
              </p>

              {viewingDoc.sections?.map((sec) => (
                <div key={sec.heading} className="space-y-2">
                  <h4 className="font-heading text-[17px] font-bold text-navy">
                    {sec.heading}
                  </h4>
                  <p className="text-[14.5px] leading-[1.7] text-graphite">
                    {sec.body}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-border-grey font-mono text-[11px] leading-relaxed text-steel-grey">
                Issued for preliminary technical reference only. Not a
                certified engineering submission or construction approval
                document.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

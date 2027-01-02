import { Download, FileText } from "lucide-react";
import {
  DOWNLOADABLE_RESOURCES,
  type DownloadableResource,
} from "@/lib/site-config";

interface DownloadableResourcesProps {
  variant?: "light" | "dark";
  filterIds?: string[];
  heading?: string;
  subheading?: string;
}

export function DownloadableResources({
  variant = "light",
  filterIds,
  heading = "Downloadable Briefs & Reference Brochures",
  subheading = "Versioned institutional publications formatted for print and digital circulation.",
}: DownloadableResourcesProps) {
  const items: DownloadableResource[] = filterIds
    ? DOWNLOADABLE_RESOURCES.filter((r) => filterIds.includes(r.id))
    : DOWNLOADABLE_RESOURCES;

  const isDark = variant === "dark";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p
            className={`font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold ${
              isDark ? "text-[#8CD9BE]" : "text-infra-blue"
            }`}
          >
            Published Documents &middot; Version 2.0
          </p>
          <h3
            className={`mt-1.5 font-heading text-[22px] sm:text-[26px] font-bold leading-snug ${
              isDark ? "text-white" : "text-navy"
            }`}
          >
            {heading}
          </h3>
          <p
            className={`mt-1 text-[14.5px] leading-relaxed ${
              isDark ? "text-white/75" : "text-graphite"
            }`}
          >
            {subheading}
          </p>
        </div>
        <span
          className={`font-mono text-[10.5px] uppercase tracking-[0.12em] shrink-0 ${
            isDark ? "text-white/55" : "text-steel-grey"
          }`}
        >
          Print-Ready A4 PDFs
        </span>
      </div>

      <div
        className={`grid grid-cols-1 ${
          items.length === 1
            ? "md:grid-cols-1 max-w-2xl"
            : items.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
        } gap-5`}
      >
        {items.map((doc) => (
          <article
            key={doc.id}
            className={`border p-5 sm:p-6 flex flex-col justify-between gap-5 ${
              isDark
                ? "border-white/15 bg-white/[0.05] text-white"
                : "border-border-grey border-t-2 border-t-navy bg-white text-navy"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 border ${
                    isDark
                      ? "border-white/20 bg-white/5 text-[#8CD9BE]"
                      : "border-border-grey bg-light-grey text-navy"
                  }`}
                >
                  <FileText className="h-3 w-3" aria-hidden="true" />
                  {doc.docCode} &middot; {doc.version}
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    isDark ? "text-white/55" : "text-steel-grey"
                  }`}
                >
                  {doc.releaseDate}
                </span>
              </div>

              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    isDark ? "text-[#79C4EC]" : "text-infra-blue"
                  }`}
                >
                  {doc.audience}
                </p>
                <h4
                  className={`mt-1 font-heading text-[18px] font-bold leading-snug ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  {doc.title}
                </h4>
              </div>

              <p
                className={`text-[13.5px] leading-[1.6] ${
                  isDark ? "text-white/75" : "text-graphite"
                }`}
              >
                {doc.summary}
              </p>
            </div>

            <div
              className={`pt-4 border-t flex items-center justify-between gap-3 ${
                isDark ? "border-white/12" : "border-border-grey"
              }`}
            >
              <span
                className={`font-mono text-[10.5px] ${
                  isDark ? "text-white/60" : "text-steel-grey"
                }`}
              >
                {doc.pages}
              </span>
              <a
                href={doc.href}
                download
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                  isDark
                    ? "bg-white text-navy hover:bg-[#8CD9BE] hover:text-navy-dark"
                    : "bg-navy text-white hover:bg-infra-blue"
                }`}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

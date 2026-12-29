import Link from "next/link";
import { AlertTriangle, ArrowRight, Info, ExternalLink } from "lucide-react";
import type {
  PublicAssetMetadata,
  PublicProjectStatus,
  PublicStationStatus,
  SourceAttribution,
} from "@/lib/public-api/schemas";

export function StationStatusBadge({
  status,
}: {
  status: PublicStationStatus;
}) {
  const styles: Record<PublicStationStatus, string> = {
    Operational: "bg-[#E6F4EC] text-[#115E38] border-[#B6E2CA]",
    "Under construction": "bg-[#FFF3E6] text-[#9A4200] border-[#F7CCA0]",
    Proposed: "bg-[#EEF2FF] text-[#312E81] border-[#C7D2FE]",
    Planned: "bg-[#E8F4FB] text-[#082B55] border-[#B6D9EE]",
    Unverified: "bg-[#F4F6F8] text-[#454B54] border-[#CBD3DC]",
  };

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function ProjectStatusBadge({
  status,
}: {
  status: PublicProjectStatus;
}) {
  const isPreliminary =
    status === "Preliminary proposal" ||
    status === "Under technical assessment" ||
    status === "In stakeholder consultation";

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${
        isPreliminary
          ? "bg-[#FFF3E6] text-[#9A4200] border-[#F58220]/50"
          : "bg-[#E8F4FB] text-[#082B55] border-[#0879B9]/40"
      }`}
    >
      {status}
    </span>
  );
}

export function CatalogEmptyState({
  title,
  description,
  statusKind = "empty",
  ctaHref = "/participate",
  ctaLabel = "Suggest a Connectivity Location",
}: {
  title: string;
  description: string;
  statusKind?: "empty" | "unconfigured" | "unavailable";
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="bg-white border border-border-grey border-t-2 border-t-navy p-8 sm:p-10">
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
          <Info className="h-4 w-4" aria-hidden="true" />
          <span>
            {statusKind === "unavailable"
              ? "Catalog Temporarily Unavailable"
              : statusKind === "unconfigured"
              ? "Publication Feed Pending Connection"
              : "Published Records Only"}
          </span>
        </div>
        <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-navy">
          {title}
        </h2>
        <p className="text-[15.5px] leading-[1.7] text-graphite">
          {description}
        </p>
        <p className="text-[13.5px] text-graphite/80">
          VYOMWAY publishes only verified records approved through our Urban
          Connectivity Intelligence review process—never placeholder or
          unverified locations.
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 bg-energy-orange px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-navy px-5 py-3 text-[14px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
          >
            Discuss a Development
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AttributionAndDisclaimerBox({
  sources,
  lastReviewedAt,
  version,
  disclaimer,
}: {
  sources: SourceAttribution[];
  lastReviewedAt: string;
  version: number;
  disclaimer: string;
}) {
  return (
    <section className="bg-light-grey border border-border-grey p-6 sm:p-8 space-y-5">
      <div className="flex items-start gap-3 border-l-4 border-energy-orange bg-white p-4 text-[14px] leading-relaxed text-navy">
        <AlertTriangle
          className="h-5 w-5 text-energy-orange shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold">Preliminary Information &amp; Scope Notice</p>
          <p className="mt-1 text-graphite">{disclaimer}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 space-y-2">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-infra-blue">
            Sources &amp; Attribution
          </h3>
          {sources.length > 0 ? (
            <ul className="space-y-1.5 text-[14px] text-graphite">
              {sources.map((src, idx) => (
                <li key={`${src.title}-${idx}`} className="flex flex-wrap items-baseline gap-x-2">
                  <strong className="text-navy font-medium">{src.title}</strong>
                  <span>— {src.publisher}</span>
                  {src.date && (
                    <span className="font-mono text-[12px] text-graphite/75">
                      ({src.date})
                    </span>
                  )}
                  {src.licence && (
                    <span className="text-[12.5px] text-graphite/75">
                      [{src.licence}]
                    </span>
                  )}
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-infra-blue hover:underline"
                    >
                      Source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-graphite">
              Compiled from verified public transit and field assessment sources.
            </p>
          )}
        </div>

        <div className="md:col-span-4 md:text-right font-mono text-[12px] text-graphite space-y-1">
          <div>Last reviewed: {lastReviewedAt.slice(0, 10)}</div>
          <div>Published snapshot v{version}</div>
        </div>
      </div>
    </section>
  );
}

/**
 * Renders approved visual assets (site images, conceptual renders, before/after).
 * Intentionally does NOT fabricate a 3D canvas for GLB/GLTF metadata in Phase 1;
 * GLB/GLTF metadata is preserved in the public contract for future 3D viewer readiness.
 */
export function PublishedMediaGallery({
  assets,
}: {
  assets: PublicAssetMetadata[];
}) {
  const visualAssets = assets.filter(
    (a) =>
      a.kind === "site_image" ||
      a.kind === "conceptual_render" ||
      a.kind === "before_after_illustration"
  );
  if (visualAssets.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {visualAssets.map((asset) => (
        <figure
          key={asset.id}
          className="bg-white border border-border-grey overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset.url}
            alt={asset.title}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover bg-light-grey"
          />
          <figcaption className="p-4 border-t border-border-grey space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-heading text-[15px] font-semibold text-navy">
                {asset.title}
              </span>
              {asset.isConceptual && (
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#FFF3E6] text-[#9A4200] border border-[#F58220]/40">
                  Preliminary Concept
                </span>
              )}
            </div>
            {asset.caption && (
              <p className="text-[13.5px] text-graphite">{asset.caption}</p>
            )}
            {asset.approximateDimensionsNote && (
              <p className="font-mono text-[11.5px] text-infra-blue">
                {asset.approximateDimensionsNote}
              </p>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

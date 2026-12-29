"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, Lock, Printer, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DeveloperMeetingForm } from "@/components/DeveloperMeetingForm";
import { ProposalRouteMap } from "@/components/proposal/ProposalRouteMap";
import {
  ILLUSTRATIVE_CONCEPT_LABEL,
  OWNER_SIDE_POSITIONING_NOTE,
  type ResolvedProposalEnvelope,
} from "@/lib/proposal-schema";

interface ProposalApiState {
  proposal?: ResolvedProposalEnvelope;
  passcodeRequired?: boolean;
  proposalTitle?: string;
  recipientOrganisation?: string;
  error?: string;
}

type EpistemicBadgeKind = "verified" | "observation" | "assumption" | "concept";

function EpistemicBadge({ kind }: { kind: EpistemicBadgeKind }) {
  const styles: Record<EpistemicBadgeKind, { label: string; cls: string }> = {
    verified: {
      label: "Verified Fact",
      cls: "bg-emerald-50 text-emerald-900 border-emerald-200",
    },
    observation: {
      label: "Site Observation",
      cls: "bg-sky-50 text-navy border-sky-200",
    },
    assumption: {
      label: "Assumption / Subject to Survey",
      cls: "bg-amber-50 text-amber-950 border-amber-200",
    },
    concept: {
      label: "Preliminary Concept — Not Engineered",
      cls: "bg-[#FEF1E6] text-[#8F3D00] border-[#F58220]/40",
    },
  };
  const cfg = styles[kind];
  return (
    <span
      className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}

const OWNER_SIDE_STEPS = [
  { num: "01", title: "Site & Pedestrian Audit", desc: "Walkthrough, counts & barrier verification" },
  { num: "02", title: "Alternative Concepts", desc: "At-grade, covered & elevated comparison" },
  { num: "03", title: "Specialist Coordination", desc: "Survey, structural & traffic inputs" },
  { num: "04", title: "Authority Pathway", desc: "Metro, municipal & utility interfaces" },
];

export function PrivateProposalView({ token }: { token: string }) {
  const [state, setState] = useState<ProposalApiState | null>(null);
  const [loading, setLoading] = useState(true);
  const [passcode, setPasscode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/proposals/${encodeURIComponent(token)}`, {
          cache: "no-store",
        });
        const json = (await res.json()) as ProposalApiState;
        setState(json);
      } catch {
        setState({ error: "Could not load this private developer proposal." });
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`/api/proposals/${encodeURIComponent(token)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const json = (await res.json()) as ProposalApiState;
      setState(json);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-grey p-6">
        <p className="font-mono text-[13px] text-graphite">
          Loading private VYOMWAY developer presentation...
        </p>
      </div>
    );
  }

  if (state?.passcodeRequired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-grey p-6">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-md bg-white border border-border-grey border-t-4 border-t-navy p-8 space-y-5 shadow-xs"
        >
          <BrandLogo variant="light" showDescriptor size="header" />
          <div className="flex items-center gap-2 text-navy">
            <Lock className="h-4 w-4 text-infra-blue" />
            <h1 className="font-heading text-[18px] font-bold">
              Controlled Proposal Access
            </h1>
          </div>
          <p className="text-[14px] leading-relaxed text-graphite">
            This private Metro connectivity presentation was prepared
            exclusively for{" "}
            <strong className="text-navy">
              {state.recipientOrganisation || "the invited recipient"}
            </strong>
            . Enter the access passcode provided by VYOMWAY.
          </p>
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            required
            placeholder="Enter proposal passcode"
            className="w-full border border-border-grey px-3.5 py-2.5 text-[14px] text-navy focus:border-infra-blue focus:outline-none"
          />
          {state.error && (
            <p className="text-[13px] text-red-700" role="alert">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-navy px-5 py-3 text-[14px] font-semibold text-white hover:bg-infra-blue transition-colors cursor-pointer"
          >
            {submitting ? "Verifying..." : "Open Presentation"}
          </button>
        </form>
      </div>
    );
  }

  if (!state?.proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-grey p-6">
        <div className="max-w-md bg-white border border-border-grey border-t-4 border-t-energy-orange p-8 text-center space-y-4">
          <AlertTriangle className="mx-auto h-7 w-7 text-energy-orange" />
          <h1 className="font-heading text-[20px] font-bold text-navy">
            Private Proposal Unavailable
          </h1>
          <p className="text-[14px] leading-relaxed text-graphite">
            {state?.error ||
              "This controlled proposal link is invalid, expired, or has been revoked."}
          </p>
        </div>
      </div>
    );
  }

  const { proposal } = state;
  const s = proposal.sanitizedSnapshot;
  const hasWalkingMetrics =
    typeof s.walkingDistanceMeters === "number" ||
    typeof s.walkingTimeMinutes === "number";
  const hasDimensions =
    s.approximateDimensions &&
    (typeof s.approximateDimensions.indicativeSpanMeters === "number" ||
      typeof s.approximateDimensions.indicativeWidthMeters === "number" ||
      typeof s.approximateDimensions.indicativeClearHeightMeters === "number");
  const hasVisuals =
    Boolean(s.preliminaryVisualisation?.summary) ||
    (s.preliminaryVisualisation?.visualRefs?.length ?? 0) > 0;
  const hasApprovals =
    (s.approvalDependencies?.length ?? 0) > 0 ||
    Boolean(s.preliminaryFeasibility?.authorityCoordinationSummary);

  return (
    <div className="min-h-screen bg-light-grey py-8 sm:py-12 px-4 sm:px-6 print:bg-white print:p-0">
      <article className="mx-auto max-w-[960px] bg-white border border-border-grey shadow-xs print:border-0 print:shadow-none">
        {/* Top Utility Strip (Hidden on Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-grey bg-light-grey/60 px-6 sm:px-10 py-3.5 print:hidden">
          <span className="inline-flex items-center gap-2 text-[12px] font-medium text-navy">
            <ShieldCheck className="h-4 w-4 text-infra-blue" />
            Private Controlled Presentation &middot; Valid until{" "}
            {proposal.expiresAt.slice(0, 10)}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-navy px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-infra-blue transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>

        {/* Executive Cover Header */}
        <header className="bg-navy text-white px-6 sm:px-10 py-10 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BrandLogo variant="dark" showDescriptor size="header" />
            {s.preparedDate && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/70">
                Prepared {s.preparedDate}
              </span>
            )}
          </div>

          <div className="space-y-2.5 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
              Confidential Metro Connectivity Brief &middot; Prepared for{" "}
              {s.recipientOrganisation}
            </p>
            <h1 className="font-heading text-[28px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              {s.proposalTitle}
            </h1>
            {(s.developmentName || s.metroStationName || s.locationLabel) && (
              <p className="text-[15px] text-white/80">
                {[s.developmentName, s.metroStationName, s.locationLabel]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
            )}
          </div>

          <div className="border-l-4 border-energy-orange bg-white/8 px-4 py-3 text-[12.5px] leading-relaxed text-white/85">
            <strong className="text-white">Owner-Side Positioning: </strong>
            {s.positioningDisclaimer || OWNER_SIDE_POSITIONING_NOTE}
          </div>
        </header>

        {/* Epistemic Clarity Legend */}
        <div className="border-b border-border-grey bg-light-grey/70 px-6 sm:px-10 py-3 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-navy font-semibold mr-1">
            Evidence Labels:
          </span>
          <EpistemicBadge kind="verified" />
          <EpistemicBadge kind="observation" />
          <EpistemicBadge kind="assumption" />
          <EpistemicBadge kind="concept" />
        </div>

        {/* 10-Part Editorial Visual Story */}
        <div className="px-6 sm:px-10 py-10 space-y-12">
          {/* 1. Development & Surrounding Location */}
          {s.developmentOverview && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  01. The Development &amp; Surrounding Location
                </h2>
                <EpistemicBadge kind="verified" />
              </div>
              <p className="text-[15px] leading-[1.75] text-graphite">
                {s.developmentOverview}
              </p>
            </section>
          )}

          {/* 2. Nearby Metro Station, Route & Interactive 2D Map */}
          {(s.metroStationRelationship || s.mapContext) && (
            <section className="border-t border-border-grey pt-9 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  02. Nearby Metro Station &amp; Pedestrian Access Context
                </h2>
                <EpistemicBadge kind="observation" />
              </div>
              {s.metroStationRelationship && (
                <p className="text-[15px] leading-[1.75] text-graphite">
                  {s.metroStationRelationship}
                </p>
              )}
              {s.mapContext && (
                <ProposalRouteMap
                  stationLocation={s.mapContext.stationLocation}
                  developmentLocation={s.mapContext.developmentLocation}
                  stationLabel={s.mapContext.stationLabel || s.metroStationName}
                  developmentLabel={
                    s.mapContext.developmentLabel || s.developmentName
                  }
                  routeCoordinates={s.mapContext.routeCoordinates}
                />
              )}
            </section>
          )}

          {/* 3. Existing Walking Distance, Time, Barriers & Verified Site Photographs */}
          {(s.existingSiteConditions ||
            s.existingPedestrianRoute ||
            hasWalkingMetrics ||
            (s.existingAccessProblems?.length ?? 0) > 0 ||
            (s.verifiedSitePhotographs?.length ?? 0) > 0) && (
            <section className="border-t border-border-grey pt-9 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  03. Existing Walking Route, Barriers &amp; Site Evidence
                </h2>
                <EpistemicBadge kind="observation" />
              </div>

              {hasWalkingMetrics && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {typeof s.walkingDistanceMeters === "number" && (
                    <div className="border border-border-grey border-t-2 border-t-navy bg-light-grey/40 p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-graphite">
                        Observed Walking Distance
                      </p>
                      <p className="mt-1 font-heading text-[26px] font-bold text-navy">
                        {s.walkingDistanceMeters} m
                      </p>
                    </div>
                  )}
                  {typeof s.walkingTimeMinutes === "number" && (
                    <div className="border border-border-grey border-t-2 border-t-infra-blue bg-light-grey/40 p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-graphite">
                        Typical Walking Time
                      </p>
                      <p className="mt-1 font-heading text-[26px] font-bold text-navy">
                        ~{s.walkingTimeMinutes} min
                      </p>
                    </div>
                  )}
                </div>
              )}

              {s.existingSiteConditions && (
                <p className="text-[15px] leading-[1.75] text-graphite">
                  {s.existingSiteConditions}
                </p>
              )}
              {s.existingPedestrianRoute && (
                <p className="text-[15px] leading-[1.75] text-graphite">
                  {s.existingPedestrianRoute}
                </p>
              )}

              {s.existingAccessProblems && s.existingAccessProblems.length > 0 && (
                <div className="border-l-4 border-navy bg-light-grey/60 p-5 space-y-2">
                  <h3 className="font-heading text-[15.5px] font-bold text-navy">
                    Observed Pedestrian Barriers &amp; Limitations
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                    {s.existingAccessProblems.map((prob, i) => (
                      <li key={i}>{prob}</li>
                    ))}
                  </ul>
                </div>
              )}

              {s.verifiedSitePhotographs && s.verifiedSitePhotographs.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[16px] font-bold text-navy">
                      Verified Site Photographs
                    </h3>
                    <EpistemicBadge kind="verified" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {s.verifiedSitePhotographs
                      .filter((ph) => Boolean(ph.url))
                      .map((ph, i) => (
                        <figure
                          key={ph.photoId || i}
                          className="border border-border-grey bg-light-grey/25"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={ph.url}
                            alt={ph.caption}
                            className="h-60 w-full object-cover"
                          />
                          <figcaption className="px-4 py-2.5 text-[12px] text-graphite bg-white border-t border-border-grey space-y-0.5">
                            <span className="block font-medium text-navy">
                              {ph.caption}
                            </span>
                            <span className="block text-[11px] text-graphite/80">
                              {[ph.attribution, ph.capturedDate]
                                .filter(Boolean)
                                .join(" • ")}
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 4 & 5. Connectivity Opportunity & Alternative Solutions */}
          {s.alternativeConnectivityConcepts &&
            s.alternativeConnectivityConcepts.length > 0 && (
              <section className="border-t border-border-grey pt-9 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-[21px] font-bold text-navy">
                    04. Connectivity Opportunity &amp; Alternative Solutions
                  </h2>
                  <EpistemicBadge kind="concept" />
                </div>
                <p className="text-[14.5px] leading-relaxed text-graphite">
                  Every site is evaluated objectively across at-grade, covered,
                  and elevated options — an elevated bridge is considered only
                  where physical barriers and site conditions justify structural
                  intervention.
                </p>

                <div className="grid grid-cols-1 gap-4">
                  {s.alternativeConnectivityConcepts.map((c, i) => (
                    <div
                      key={i}
                      className="border border-border-grey border-l-4 border-l-infra-blue p-5 space-y-2.5 bg-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          {c.conceptType && (
                            <span className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue font-semibold">
                              {c.conceptType.replace(/_/g, " ")}
                            </span>
                          )}
                          <h3 className="font-heading text-[17px] font-bold text-navy">
                            {c.title}
                          </h3>
                        </div>
                        <span className="bg-[#FEF1E6] border border-[#F58220]/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#8F3D00]">
                          {c.mandatoryLabel || ILLUSTRATIVE_CONCEPT_LABEL}
                        </span>
                      </div>
                      <p className="text-[14.5px] leading-relaxed text-graphite">
                        {c.summary}
                      </p>
                      {c.approxLengthNote && (
                        <p className="text-[12.5px] font-medium text-infra-blue">
                          {c.approxLengthNote}
                        </p>
                      )}
                      {c.keyTradeoffs && (
                        <p className="text-[13px] text-graphite/90 border-t border-border-grey pt-2">
                          <strong className="text-navy">
                            Key considerations &amp; trade-offs:
                          </strong>{" "}
                          {c.keyTradeoffs}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* 6. Contextual Architectural Concept Visual */}
          {hasVisuals && (
            <section className="border-t border-border-grey pt-9 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  05. Contextual Architectural Concept Visualisation
                </h2>
                <EpistemicBadge kind="concept" />
              </div>
              {s.preliminaryVisualisation?.summary && (
                <p className="text-[14.5px] leading-relaxed text-graphite">
                  {s.preliminaryVisualisation.summary}
                </p>
              )}
              {(s.preliminaryVisualisation?.visualRefs?.length ?? 0) > 0 && (
                <div className="grid grid-cols-1 gap-4">
                  {s.preliminaryVisualisation?.visualRefs
                    .filter((v) => Boolean(v.url))
                    .map((v, i) => (
                      <figure key={v.photoId || i} className="border border-border-grey">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={v.url}
                          alt={v.title}
                          className="max-h-[420px] w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 bg-light-grey text-[12px] text-graphite border-t border-border-grey">
                          <strong className="block text-navy">{v.title}</strong>
                          {ILLUSTRATIVE_CONCEPT_LABEL}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              )}
            </section>
          )}

          {/* Approximate Indicative Dimensions (Hidden if unavailable) */}
          {hasDimensions && s.approximateDimensions && (
            <section className="border-t border-border-grey pt-9 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[19px] font-bold text-navy">
                  Indicative Dimensions (Unsurveyed)
                </h2>
                <EpistemicBadge kind="assumption" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {typeof s.approximateDimensions.indicativeSpanMeters === "number" && (
                  <div className="border border-border-grey p-4">
                    <p className="font-mono text-[10.5px] uppercase text-graphite">
                      Indicative Span
                    </p>
                    <p className="mt-1 font-heading text-[20px] font-bold text-navy">
                      ~{s.approximateDimensions.indicativeSpanMeters} m
                    </p>
                  </div>
                )}
                {typeof s.approximateDimensions.indicativeWidthMeters === "number" && (
                  <div className="border border-border-grey p-4">
                    <p className="font-mono text-[10.5px] uppercase text-graphite">
                      Indicative Width
                    </p>
                    <p className="mt-1 font-heading text-[20px] font-bold text-navy">
                      ~{s.approximateDimensions.indicativeWidthMeters} m
                    </p>
                  </div>
                )}
                {typeof s.approximateDimensions.indicativeClearHeightMeters ===
                  "number" && (
                  <div className="border border-border-grey p-4">
                    <p className="font-mono text-[10.5px] uppercase text-graphite">
                      Indicative Clear Height
                    </p>
                    <p className="mt-1 font-heading text-[20px] font-bold text-navy">
                      ~{s.approximateDimensions.indicativeClearHeightMeters} m
                    </p>
                  </div>
                )}
              </div>
              {s.approximateDimensions.assumptionBasis && (
                <p className="text-[12.5px] italic text-graphite">
                  Assumption basis: {s.approximateDimensions.assumptionBasis}
                </p>
              )}
            </section>
          )}

          {/* 7. Potential Developer Benefits & Limitations */}
          {s.potentialDeveloperBenefits && s.potentialDeveloperBenefits.length > 0 && (
            <section className="border-t border-border-grey pt-9 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  06. Potential Developer Benefits &amp; Evaluation Basis
                </h2>
                <EpistemicBadge kind="assumption" />
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {s.potentialDeveloperBenefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <p className="border-l-2 border-border-grey pl-3 text-[12.5px] italic text-graphite/85">
                Commercial limitations: Actual tenant, footfall, and asset
                benefits depend on verified pedestrian demand, site geometry,
                and project economics. VYOMWAY does not guarantee leasing
                premiums or property-value appreciation.
              </p>
            </section>
          )}

          {/* 8. Preliminary Feasibility, Unknowns & Statutory Dependencies */}
          {(s.preliminaryFeasibility ||
            hasApprovals ||
            (s.missingInformationAndDependencies?.length ?? 0) > 0) && (
            <section className="border-t border-border-grey pt-9 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-[21px] font-bold text-navy">
                  07. Preliminary Feasibility, Unknowns &amp; Statutory Dependencies
                </h2>
                <EpistemicBadge kind="assumption" />
              </div>

              {s.preliminaryFeasibility?.scopeSummary && (
                <p className="text-[14.5px] leading-relaxed text-graphite">
                  {s.preliminaryFeasibility.scopeSummary}
                </p>
              )}

              {(s.preliminaryFeasibility?.costRanges?.length ?? 0) > 0 && (
                <div className="border border-border-grey overflow-x-auto">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-light-grey text-navy">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Component</th>
                        <th className="px-4 py-2.5 font-semibold">Indicative Range</th>
                        <th className="px-4 py-2.5 font-semibold">Cost Basis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-grey">
                      {s.preliminaryFeasibility?.costRanges.map((cr, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 text-navy font-medium">
                            {cr.component}
                          </td>
                          <td className="px-4 py-2.5 text-graphite">{cr.rangeText}</td>
                          <td className="px-4 py-2.5 font-mono text-[11.5px] text-infra-blue">
                            {cr.basisLabel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {s.preliminaryFeasibility?.costBasisDisclaimer && (
                <p className="border-l-4 border-navy bg-light-grey p-4 text-[12.5px] text-graphite">
                  <strong className="text-navy">Cost Assumption Basis: </strong>
                  {s.preliminaryFeasibility.costBasisDisclaimer}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                {hasApprovals && (
                  <div className="border border-border-grey p-5 space-y-2">
                    <h3 className="font-heading text-[15.5px] font-bold text-navy">
                      Statutory &amp; Authority Dependencies
                    </h3>
                    {s.preliminaryFeasibility?.authorityCoordinationSummary && (
                      <p className="text-[13.5px] leading-relaxed text-graphite">
                        {s.preliminaryFeasibility.authorityCoordinationSummary}
                      </p>
                    )}
                    {(s.approvalDependencies?.length ?? 0) > 0 && (
                      <ul className="list-disc pl-5 space-y-1 text-[13.5px] text-graphite">
                        {s.approvalDependencies.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {(s.missingInformationAndDependencies?.length ?? 0) > 0 && (
                  <div className="border border-border-grey p-5 space-y-2">
                    <h3 className="font-heading text-[15.5px] font-bold text-navy">
                      Key Unknowns &amp; Missing Information
                    </h3>
                    <ul className="list-disc pl-5 space-y-1 text-[13.5px] text-graphite">
                      {s.missingInformationAndDependencies.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 9. VYOMWAY's Proposed Project-Development Role & Paid Feasibility Scope */}
          <section className="border-t border-border-grey pt-9 space-y-5">
            <h2 className="font-heading text-[21px] font-bold text-navy">
              08. VYOMWAY&apos;s Owner-Side Role &amp; Proposed Feasibility Scope
            </h2>

            {/* Clean Architectural Process Diagram Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {OWNER_SIDE_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="border border-border-grey border-t-2 border-t-infra-blue bg-light-grey/40 p-4"
                >
                  <span className="font-mono text-[10.5px] font-bold text-energy-orange">
                    STAGE {st.num}
                  </span>
                  <p className="mt-1 font-heading text-[14.5px] font-bold text-navy">
                    {st.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-graphite">{st.desc}</p>
                </div>
              ))}
            </div>

            {(s.proposedFeasibilityStudyScope?.length ?? 0) > 0 && (
              <ol className="list-decimal pl-5 space-y-1.5 text-[14.5px] text-graphite">
                {s.proposedFeasibilityStudyScope.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
            )}

            {s.commercialEngagementAndNextSteps?.engagementStructure && (
              <p className="text-[14.5px] leading-relaxed text-navy font-medium">
                {s.commercialEngagementAndNextSteps.engagementStructure}
              </p>
            )}
          </section>

          {/* 10. Direct Meeting Request & Next Step */}
          <section className="border-t-2 border-navy pt-9 print:hidden">
            <DeveloperMeetingForm
              defaultDevelopmentName={s.developmentName || s.proposalTitle}
              defaultOrganisation={s.recipientOrganisation}
              defaultMetroStation={s.metroStationName || ""}
              defaultLocation={s.locationLabel || ""}
              defaultIntent="paid_feasibility_proposal"
              proposalReferenceId={proposal.id}
              heading="Request a Meeting on This Presentation"
              subheading="Schedule an introductory leadership review, joint site walkthrough, or paid feasibility proposal directly with the VYOMWAY team."
            />
          </section>
        </div>
      </article>
    </div>
  );
}

import type { Metadata } from "next";
import { Info, TrainFront } from "lucide-react";
import { getPublishedPrecedents } from "@/lib/public-api/precedents";
import {
  AttributionAndDisclaimerBox,
  CatalogEmptyState,
} from "@/components/public/PublicationPrimitives";

export const metadata: Metadata = {
  title: "Documented Connectivity Precedents — Real-World Reference",
  description:
    "Verified, publicly documented third-party urban and Metro connectivity precedents showing how real-estate developments and transit hubs integrate across MMR.",
  alternates: { canonical: "/precedents" },
};

export default async function PrecedentsPage() {
  const res = await getPublishedPrecedents();
  const precedents = res.status === "ok" ? res.data : [];

  return (
    <>
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#79C4EC]">
            Market Reference &middot; Third-Party Precedents Only
          </p>
          <h1 className="mt-3 font-heading text-[34px] sm:text-[46px] font-bold leading-[1.1] text-white">
            Documented Urban Connectivity Precedents
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-white/85">
            Real-world examples implemented by third-party developers and public
            transit agencies that illustrate how dedicated Metro and station
            connections are structured in practice.
          </p>
        </div>
      </section>

      <div className="bg-white border-b border-border-grey">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-4 flex items-start gap-2.5 text-[13.5px] text-graphite">
          <Info
            className="h-4 w-4 text-infra-blue shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>
            <strong className="text-navy">Attribution Notice:</strong> Precedents
            listed on this page are independent third-party projects documented
            from verified public sources for educational and reference context.
            They are <strong>not</strong> VYOMWAY projects.
          </p>
        </div>
      </div>

      <section className="bg-light-grey py-14 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          {res.status !== "ok" ? (
            <CatalogEmptyState
              statusKind={
                res.status === "unconfigured" ? "unconfigured" : "unavailable"
              }
              title="Verified Precedents Feed Pending Connection"
              description="Published third-party precedents are loaded exclusively from VYOMWAY's verified publication catalog."
            />
          ) : precedents.length === 0 ? (
            <CatalogEmptyState
              statusKind="empty"
              title="No Precedents Published Yet"
              description="Verified third-party precedents appear here only after source verification and editorial publication approval."
            />
          ) : (
            <div className="space-y-8">
              {precedents.map((prec) => (
                <article
                  key={prec.slug}
                  className="bg-white border border-border-grey p-7 sm:p-9 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center border border-border-grey bg-light-grey px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                        Third-Party Precedent &middot; {prec.precedentStatus}
                      </span>
                      <h2 className="mt-2.5 font-heading text-[24px] font-bold text-navy">
                        {prec.projectName}
                      </h2>
                      <p className="mt-1 text-[14.5px] text-infra-blue font-medium">
                        {prec.developmentName} &middot; {prec.regionName}
                      </p>
                    </div>
                  </div>

                  <p className="text-[15.5px] leading-[1.72] text-graphite">
                    {prec.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border-grey pt-4 text-[14px]">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase text-graphite/75 block">
                        Implemented / Reported By
                      </span>
                      <strong className="text-navy">
                        {prec.implementedByThirdParty}
                      </strong>
                    </div>
                    <div>
                      <span className="font-mono text-[10.5px] uppercase text-graphite/75 block">
                        Transit Interface
                      </span>
                      <strong className="text-navy inline-flex items-center gap-1">
                        <TrainFront className="h-3.5 w-3.5 text-infra-blue" aria-hidden="true" />
                        {prec.transportConnection}
                      </strong>
                    </div>
                    <div>
                      <span className="font-mono text-[10.5px] uppercase text-graphite/75 block">
                        Reported Funding / Structure
                      </span>
                      <strong className="text-navy">
                        {prec.reportedFundingModel}
                      </strong>
                    </div>
                  </div>

                  <AttributionAndDisclaimerBox
                    sources={prec.sourceAttribution}
                    lastReviewedAt={prec.lastReviewedAt}
                    version={prec.version}
                    disclaimer={prec.disclaimer}
                  />
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

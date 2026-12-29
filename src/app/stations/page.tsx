import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUnifiedPublicAtlasData } from "@/lib/public-catalog";

export const metadata: Metadata = {
  title: "Mumbai Metro Stations — Connectivity Studies",
  description:
    "Explore selected Mumbai Metro stations under pedestrian connectivity assessment by VYOMWAY.",
  alternates: { canonical: "/stations" },
};

export default async function StationsDirectoryPage() {
  const atlas = await getUnifiedPublicAtlasData();

  return (
    <>
      <section className="bg-navy text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              Mumbai Metro Focus Corridors
            </p>
            <h1 className="mt-4 font-heading text-[38px] sm:text-[54px] lg:text-[66px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              Where Mumbai needs better connections.
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.6] text-white/82 max-w-2xl">
              Each station profile summarises verified transit context, observed
              access conditions, and conceptual pedestrian improvements while
              clearly flagging what still requires site assessment.
            </p>
          </div>
          <Link
            href="/atlas"
            className="inline-flex items-center gap-2 bg-energy-orange px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#DC6F12] transition-colors shrink-0"
          >
            View on Connectivity Atlas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-light-grey py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {atlas.showcaseStations.map((st) => (
              <article
                key={st.slug}
                className="group bg-white border border-border-grey hover:border-navy/45 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <Image
                      src={st.imageSrc}
                      alt={`${st.stationName} — ${st.locality}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 bg-white/95 px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-navy">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: st.lineAccent }}
                          aria-hidden="true"
                        />
                        {st.lineBadge}
                      </span>
                      <span className="bg-[#082B55]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white">
                        {st.operationalStatus}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                      {st.locality}
                    </p>
                    <h2 className="font-heading text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-navy group-hover:text-infra-blue transition-colors">
                      {st.stationName}
                    </h2>
                    <p className="text-[13.5px] text-graphite/80">
                      {st.metroLine}
                    </p>
                    <p className="text-[15px] leading-[1.6] text-graphite">
                      {st.observation}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-border-grey flex items-center justify-between gap-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-graphite">
                    {st.publicAssessmentStatus}
                  </span>
                  <Link
                    href={`/stations/${st.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-energy-orange transition-colors"
                  >
                    Explore opportunity
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

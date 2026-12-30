import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseStationItem } from "@/lib/public-catalog";

interface StationStudiesGridProps {
  stations: ShowcaseStationItem[];
  headingTag?: "h2" | "h3";
}

export function StationStudiesGrid({
  stations,
  headingTag = "h2",
}: StationStudiesGridProps) {
  const Heading = headingTag;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {stations.map((st) => (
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
              <Heading className="font-heading text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-navy group-hover:text-infra-blue transition-colors">
                {st.stationName}
              </Heading>
              <p className="text-[13.5px] text-graphite/80">{st.metroLine}</p>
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
  );
}

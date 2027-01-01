import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const METROLINK_ATTRIBUTES = [
  {
    code: "01",
    label: "Modular Structural Architecture",
  },
  {
    code: "02",
    label: "Climate-Responsive Design",
  },
  {
    code: "03",
    label: "Integrated Pedestrian Access",
  },
  {
    code: "04",
    label: "Intelligent Infrastructure Monitoring",
  },
];

export function MetroLinkShowcase() {
  return (
    <section
      aria-labelledby="metrolink-home-heading"
      className="bg-navy-dark text-white py-20 lg:py-28 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Compact Architectural Header Row */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full bg-[#4FB592]"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#8CD9BE]">
                  ENGINEERING PLATFORM &middot; VYOMWAY METROLINK
                </p>
              </div>
              <h2
                id="metrolink-home-heading"
                className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white"
              >
                Modular Engineering Built for Urban Metro Connections.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1 space-y-5">
              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.62] text-white/80">
                Where an elevated pedestrian connection is right for a site,
                VYOMWAY MetroLink provides our modular architectural and
                engineering reference platform — integrating weather protection,
                step-free access, commercial readiness, and digital monitoring.
              </p>
              <Link
                href="/metrolink"
                className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#8CD9BE] hover:text-navy-dark"
              >
                <span>Explore MetroLink</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Dominant ~70% Architectural Hero Showcase Visual */}
        <Reveal delayMs={70}>
          <figure className="mt-10 lg:mt-12">
            <Link
              href="/metrolink"
              className="group block relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full overflow-hidden border border-white/15 bg-navy"
              aria-label="Explore VYOMWAY MetroLink elevated pedestrian connectivity system"
            >
              <Image
                src="/images/metrolink/hero-exterior.webp"
                alt="Architectural rendering of VYOMWAY MetroLink, a modular covered elevated pedestrian skywalk bridge with curved lightweight canopy, structural steel frames, and perforated aluminium facade connecting a Mumbai Metro station to a modern commercial development"
                fill
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#051D3B]/85 via-[#051D3B]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8CD9BE]">
                    Proposed Reference Architecture &middot; Contemporary Mumbai
                  </span>
                  <p className="font-heading text-[18px] sm:text-[22px] font-semibold text-white">
                    VYOMWAY MetroLink &mdash; Modular Elevated Pedestrian System
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 border border-white/40 bg-[#051D3B]/65 backdrop-blur-xs px-4 py-2 text-[13px] font-semibold text-white group-hover:bg-white group-hover:text-navy transition-colors">
                  Explore MetroLink &rarr;
                </span>
              </div>
            </Link>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-white/55">
              <span>
                Proposed architectural concept &mdash; subject to site-specific
                structural engineering and statutory authority approvals.
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Four Concise Product Attributes */}
        <Reveal delayMs={110}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
            {METROLINK_ATTRIBUTES.map((attr) => (
              <div
                key={attr.code}
                className="py-5 sm:pr-6 border-b border-white/10 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-6 lg:first:pl-0 flex items-baseline gap-3.5"
              >
                <span className="font-mono text-[11px] font-semibold text-[#8CD9BE] shrink-0">
                  {attr.code}
                </span>
                <span className="font-heading text-[16.5px] font-semibold leading-snug text-white">
                  {attr.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

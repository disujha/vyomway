import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function EditorialHero() {
  return (
    <section className="relative bg-navy-dark text-white overflow-hidden">
      <div className="relative min-h-[620px] sm:min-h-[700px] lg:min-h-[84vh] max-h-[920px] flex items-end">
        <Image
          src="/images/vw-home-metro-access-hero.webp"
          alt="Conceptual architectural rendering of a contemporary Indian urban metro station connected to surrounding residential and commercial buildings via an elevated covered pedestrian walkway"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[1.04]"
        />

        {/* Controlled directional scrim: crisp readability on mobile/tablet and left desktop column while preserving bright architectural detail on center-right */}
        <div
          className="absolute inset-0 bg-[#051B38]/46 lg:bg-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051B38]/84 via-[#051B38]/44 via-[46%] to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#051B38]/78 via-[#051B38]/24 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-24 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-[1180px]">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="h-[2px] w-7 bg-energy-orange"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.2em] text-[#8CD9BE]">
                {SITE_CONFIG.brand} &mdash; METRO ACCESS INFRASTRUCTURE
              </p>
            </div>

            <h1 className="mt-5 font-heading text-[clamp(35px,9.2vw,46px)] sm:text-[64px] md:text-[74px] lg:text-[88px] xl:text-[102px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_2px_14px_rgba(5,27,56,0.38)]">
              The Metro is only
              <br />
              part of the journey.
            </h1>

            <p className="mt-5 font-heading text-[24px] sm:text-[30px] lg:text-[34px] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
              We connect buildings to the Metro.
            </p>

            <p className="mt-4 max-w-[600px] text-[16.5px] sm:text-[18px] leading-[1.6] text-white/92 font-normal">
              VYOMWAY develops shared pedestrian access infrastructure, bringing
              property owners, developers and public authorities together to
              create better connections to urban transit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
              >
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#vyomway-process"
                className="inline-flex items-center gap-2.5 border border-white/65 bg-[#051B38]/40 backdrop-blur-xs px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-navy"
              >
                Explore Our Approach
              </a>
            </div>
          </div>

          <div className="mt-10 pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] tracking-[0.04em] text-white/75">
            <span>
              Metro Access Infrastructure Development &amp; Management &middot;{" "}
              {SITE_CONFIG.parentAttribution}
            </span>
            <span>
              Concept visualisation &mdash; integrated building-to-metro
              pedestrian access
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

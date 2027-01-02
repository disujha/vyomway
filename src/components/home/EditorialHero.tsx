import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function EditorialHero() {
  return (
    <section className="relative bg-navy-dark text-white overflow-hidden">
      <div className="relative min-h-[640px] sm:min-h-[710px] lg:min-h-[84vh] max-h-[940px] flex items-end">
        <Image
          src="/images/vw-home-metro-access-hero.webp"
          alt="Illustrative architectural visualisation of a contemporary Indian urban metro station connected to surrounding residential and commercial buildings via a shared elevated covered pedestrian walkway"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[1.03]"
        />

        {/* Controlled directional scrim for crisp readability across viewports */}
        <div
          className="absolute inset-0 bg-[#051B38]/48 lg:bg-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051B38]/90 via-[#051B38]/58 via-[52%] to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#051B38]/84 via-[#051B38]/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-24 pb-12 sm:pb-16 lg:pb-18">
          <div className="max-w-[920px]">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span
                className="h-[2px] w-7 bg-energy-orange"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.18em] text-[#8CD9BE]">
                {SITE_CONFIG.tagline} &middot; Urban Connectivity Development Partner
              </p>
            </div>

            <h1 className="mt-5 font-heading text-[clamp(36px,9vw,48px)] sm:text-[62px] md:text-[72px] lg:text-[84px] xl:text-[94px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_2px_14px_rgba(5,27,56,0.38)]">
              Making the Last
              <br />
              Connection Work.
            </h1>

            <p className="mt-5 font-heading text-[20px] sm:text-[24px] lg:text-[27px] font-semibold leading-[1.28] tracking-[-0.02em] text-white max-w-[740px]">
              {SITE_CONFIG.heroSubheading}
            </p>

            <p className="mt-4 max-w-[680px] text-[16px] sm:text-[17.5px] leading-[1.64] text-white/90 font-normal">
              {SITE_CONFIG.positioning}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?route=project_enquiry"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
              >
                Discuss a Connectivity Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-2.5 border border-white/65 bg-[#051B38]/45 backdrop-blur-xs px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-navy"
              >
                Explore the Connectivity Atlas
              </Link>
            </div>
          </div>

          <div className="mt-10 pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] tracking-[0.03em] text-white/75">
            <span>
              VyomWay &middot; {SITE_CONFIG.parentAttribution} Independent private urban connectivity initiative.
            </span>
            <span>
              Images and infrastructure concepts shown are illustrative only &mdash; not approved or delivered projects.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

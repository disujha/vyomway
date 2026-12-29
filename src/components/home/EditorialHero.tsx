import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function EditorialHero() {
  return (
    <section className="relative bg-navy text-white overflow-hidden">
      <div className="relative min-h-[640px] sm:min-h-[720px] lg:min-h-[84vh] max-h-[940px] flex items-end">
        <Image
          src="/images/redesign/hero-mumbai-metro.webp"
          alt="Aerial architectural view of a contemporary elevated Mumbai Metro station surrounded by residential towers, commercial buildings, tree-lined avenues, and pedestrians"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Restrained architectural dark scrim for crisp headline contrast */}
        <div
          className="absolute inset-0 bg-[#051B38]/64"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/94 via-[#051B38]/58 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-24 pb-14 sm:pb-20 lg:pb-24">
          <div className="max-w-[980px]">
            <p className="font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.2em] text-[#79C4EC]">
              {SITE_CONFIG.descriptor} &middot; PROJECT DEVELOPMENT &amp; DELIVERY
            </p>

            <h1 className="mt-5 font-heading text-[44px] sm:text-[64px] lg:text-[84px] xl:text-[96px] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
              The Metro is only part of the journey.
            </h1>

            <p className="mt-7 font-heading text-[22px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
              We build the missing walk.
            </p>

            <p className="mt-4 max-w-[660px] text-[17px] sm:text-[19px] leading-[1.58] text-white/86 font-normal">
              From understanding the pedestrian journey to developing,
              engineering and delivering better Metro connections across Mumbai.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
              >
                Discuss a Connectivity Opportunity
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-2.5 border border-white/55 bg-[#082B55]/45 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
              >
                Explore Connectivity Atlas
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em] text-white/70">
            <span>
              {SITE_CONFIG.tagline} &middot; Urban connectivity
              project-development &amp; delivery partner
            </span>
            <span>
              Illustrative architectural view of Mumbai Metro urban context
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

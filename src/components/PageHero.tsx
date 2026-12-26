import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  headline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function PageHero({
  eyebrow,
  headline,
  description,
  imageSrc,
  imageAlt,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  return (
    <section className="relative bg-navy text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051D3B]/92 via-[#082B55]/82 to-[#082B55]/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-24 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
            <span className="h-[2px] w-7 bg-energy-orange" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-5 font-heading text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            {headline}
          </h1>
          <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.68] text-white/88 max-w-2xl">
            {description}
          </p>

          {(ctaLabel || secondaryLabel) && (
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {ctaLabel && ctaHref && (
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2.5 bg-white px-7 py-4 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-infra-blue hover:text-white"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 border border-white/60 bg-navy/35 px-7 py-4 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

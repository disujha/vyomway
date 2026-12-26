import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  eyebrow?: string;
  headline: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  eyebrow = "Start a Conversation",
  headline,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
              <span className="h-[2px] w-6 bg-energy-orange" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="mt-4 font-heading text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.15] text-white">
              {headline}
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] leading-relaxed text-white/80 max-w-2xl">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-infra-blue hover:text-white"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 border border-white/40 px-7 py-4 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

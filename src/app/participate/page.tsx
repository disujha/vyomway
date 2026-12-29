import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { ParticipationForm } from "@/components/ParticipationForm";
import {
  VISITOR_CATEGORIES,
  type VisitorCategoryValue,
} from "@/lib/participation-schema";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "For Communities — Report a Connectivity Issue",
  description:
    "Tell VYOMWAY where the pedestrian journey to your Mumbai Metro station could be better. Submit observations, optional photographs, or institutional collaboration requests.",
  alternates: { canonical: "/participate" },
};

const MODERATION_PRINCIPLES = [
  {
    level: "01 · Moderated Queue",
    scope:
      "Every resident report enters a private moderation register. Unverified submissions are never published automatically.",
  },
  {
    level: "02 · No Account Required",
    scope:
      "Residents and commuters can describe a difficult walking route without providing an organisation or personal contact details.",
  },
  {
    level: "03 · Non-Binding Input",
    scope:
      "Website submissions never grant housing society committee approvals, landowner easements, or statutory NOCs.",
  },
];

export default async function ParticipatePage(props: {
  searchParams: Promise<{
    category?: string;
    station?: string;
    corridor?: string;
    opportunity?: string;
    title?: string;
  }>;
}) {
  const sp = await props.searchParams;
  const validCat = VISITOR_CATEGORIES.find((c) => c.value === sp.category)
    ?.value as VisitorCategoryValue | undefined;

  return (
    <>
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[400px] sm:min-h-[460px] flex items-end">
          <Image
            src="/images/redesign/human-participation-mumbai.webp"
            alt="Mumbai commuters, families, and senior citizens walking along an urban pedestrian walkway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051B38]/76"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/65 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
                For Communities, Commuters &amp; Public Collaborators
              </p>
              <h1 className="mt-4 font-heading text-[38px] sm:text-[56px] lg:text-[68px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                Know a difficult route? Help us identify it.
              </h1>
              <p className="mt-5 text-[18px] leading-[1.6] text-white/85 max-w-2xl">
                Tell us where the journey to your Metro station could be better
                — missing footpaths, unsafe crossings, long detours, or
                accessibility barriers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-grey py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <ParticipationForm
                defaultCategory={validCat ?? "resident"}
                stationSlug={sp.station ?? ""}
                corridorSlug={sp.corridor ?? ""}
                opportunitySlug={sp.opportunity ?? ""}
                contextTitle={sp.title}
              />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-border-grey border-t-2 border-t-navy p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-navy">
                  <ShieldAlert
                    className="h-4 w-4 text-energy-orange shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-heading text-[18px] font-bold">
                    Privacy &amp; Moderation Guardrails
                  </h2>
                </div>
                <div className="space-y-4 text-[14px] leading-relaxed text-graphite">
                  {MODERATION_PRINCIPLES.map((item) => (
                    <div
                      key={item.level}
                      className="border-t border-border-grey pt-3 first:border-t-0 first:pt-0"
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
                        {item.level}
                      </p>
                      <p className="mt-1">{item.scope}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-navy text-white p-6 sm:p-7 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#79C4EC]">
                  Representing a Development?
                </p>
                <p className="text-[14.5px] leading-relaxed text-white/80">
                  For property owners, developers, and housing societies
                  exploring direct Metro connectivity or a site walkthrough,
                  use our dedicated developer enquiry desk or email{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="underline text-white font-semibold"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                  .
                </p>
                <Link
                  href="/developers"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-energy-orange hover:text-white transition-colors"
                >
                  Go to For Developers
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

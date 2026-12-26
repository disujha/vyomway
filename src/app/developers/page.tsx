import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TrainFront,
  Users,
  Footprints,
  Accessibility,
  Building,
  Compass,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { MetroToTownshipDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "For Developers",
  description:
    "Integrated metro and urban connectivity infrastructure for large residential townships, commercial campuses, and mixed-use real-estate developments.",
  alternates: { canonical: "/developers" },
};

const DEVELOPER_BENEFITS = [
  {
    icon: TrainFront,
    title: "Better metro access",
    body: "Transform physical proximity to an adjacent metro corridor into a genuinely usable, everyday commuter connection.",
  },
  {
    icon: Users,
    title: "Improved resident convenience",
    body: "Reduce dependence on short feeder vehicles and simplify daily journeys to work, schools, and transit hubs.",
  },
  {
    icon: Footprints,
    title: "Better pedestrian connectivity",
    body: "Provide sheltered, grade-separated walking routes separated from congested arterial roads and weather extremes.",
  },
  {
    icon: Accessibility,
    title: "Improved accessibility",
    body: "Incorporate lifts, escalators, and barrier-free transitions so senior citizens, families, and all residents travel comfortably.",
  },
  {
    icon: Building,
    title: "Stronger development proposition",
    body: "Differentiate large residential townships and commercial properties through visible, practical urban infrastructure.",
  },
  {
    icon: Compass,
    title: "Future-ready infrastructure planning",
    body: "Align arrival terminals, podium interfaces, and phased masterplans early for long-term urban growth.",
  },
];

const DEVELOPMENT_TYPOLOGIES = [
  {
    title: "Large Residential Townships",
    description:
      "Multi-tower master-planned communities situated within walking or short transit distance of elevated metro lines where arterial roads or indirect access presently separate residents from stations.",
  },
  {
    title: "Commercial & Business Districts",
    description:
      "IT parks, corporate campuses, and office complexes seeking smooth, sheltered peak-hour commuter dispersion between transit stations and building lobbies.",
  },
  {
    title: "Mixed-Use Urban Destinations",
    description:
      "Integrated retail, hospitality, residential, and civic developments where seamless pedestrian circulation strengthens day-long visitor accessibility.",
  },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHero
        eyebrow="For Real-Estate & Township Developers"
        headline="Make Connectivity Part of the Development Advantage."
        description="For large residential townships, commercial campuses, and mixed-use developments, proximity to metro infrastructure achieves its full potential only when the final connection is safe, sheltered, and effortless."
        imageSrc="/images/township-connectivity.webp"
        imageAlt="Aerial architectural view of a contemporary Indian residential township connected by an elevated walkway to an adjacent metro station"
        ctaLabel="Explore a Connectivity Opportunity"
        ctaHref="/contact?category=developer"
        secondaryLabel="View Infrastructure Solutions"
        secondaryHref="/solutions"
      />

      {/* Strategic Context & Typologies */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Development Context"
                  title="Turning Transit Proximity Into Practical Daily Access."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite">
                  Many well-located developments sit only a few hundred metres
                  from an existing or upcoming metro station — yet remain
                  effectively separated by wide highways, service roads,
                  intersections, or fragmented footpaths.
                </p>
                <p className="mt-4 text-[16px] leading-[1.78] text-graphite">
                  VYOMWAY works alongside developer leadership, project
                  directors, and masterplan architects to evaluate feasible
                  elevated walkways, integrated access terminals, and corridor
                  connectivity tailored to each property&apos;s site geometry
                  and phasing.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {DEVELOPMENT_TYPOLOGIES.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border border-border-grey bg-light-grey p-7 sm:p-8 flex gap-5"
                  >
                    <span className="font-mono text-[13px] font-bold text-infra-blue shrink-0 mt-1">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-[21px] font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-graphite">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Large Architectural Illustration: Metro -> Elevated Connection -> Access Terminal -> Residential Community */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="System Architecture"
              title="Metro Station to Township: A Continuous Connected Journey."
              description="An illustrative architectural sequence showing how a metro station concourse links across an urban roadway to a dedicated township access terminal and directly into the residential community."
            />
          </Reveal>
          <Reveal delayMs={80}>
            <div className="mt-10">
              <MetroToTownshipDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Potential Benefits Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Potential Development Benefits"
              title="Why Leading Developments Evaluate Dedicated Transit Connectivity."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {DEVELOPER_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="border-t-2 border-navy pt-6"
                  >
                    <Icon className="h-6 w-6 text-infra-blue" aria-hidden="true" />
                    <h3 className="mt-4 font-heading text-[20px] font-bold text-navy">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-graphite">
                      {benefit.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Visual Split */}
      <section className="bg-light-grey border-t border-border-grey">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[480px]">
            <Image
              src="/images/integrated-access-terminal.webp"
              alt="Modern passenger access terminal with lifts, escalators, and covered pedestrian corridor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Structured Developer Collaboration
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                From Early Masterplan Screening to Coordinated Delivery.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                Whether your township is in early land planning, active
                construction, or seeking to upgrade access for existing phases,
                early technical evaluation clarifies structural feasibility,
                statutory interfaces, capital phasing, and long-term maintenance
                planning before major design commitments are locked in.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact?category=developer"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  Explore a Connectivity Opportunity
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Developer Desk"
        headline="Evaluating Connectivity for an Upcoming or Existing Development?"
        description="Connect with our project team to review site geometry, station proximity, and feasible infrastructure pathways."
        primaryLabel="Explore a Connectivity Opportunity"
        primaryHref="/contact?category=developer"
        secondaryLabel="Review Our Approach"
        secondaryHref="/approach"
      />
    </>
  );
}

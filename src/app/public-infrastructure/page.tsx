import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TrainFront,
  Footprints,
  GitMerge,
  Waypoints,
  Landmark,
  Compass,
  FileCheck2,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ConnectivityAssessmentFlowDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Public Infrastructure — Urban Transport & Last-Mile Connectivity",
  description:
    "VYOMWAY explores metro station last-mile connectivity, pedestrian infrastructure, multimodal access, and structured private-sector participation with public infrastructure stakeholders.",
  alternates: { canonical: "/public-infrastructure" },
};

const PUBLIC_FOCUS_AREAS = [
  {
    icon: TrainFront,
    title: "Metro station access and last-mile connectivity",
    body: "Strengthening safe, direct physical connections between metro concourses and adjoining urban residential or employment catchments.",
  },
  {
    icon: Footprints,
    title: "Pedestrian infrastructure",
    body: "Evaluating continuous, shaded, grade-separated walking environments across congested arterial roadways and intersections.",
  },
  {
    icon: GitMerge,
    title: "Multimodal passenger access",
    body: "Supporting clearer physical transitions between metro rail stations, bus corridors, commuter hubs, and neighbourhood pedestrian networks.",
  },
  {
    icon: Waypoints,
    title: "Integrated urban mobility",
    body: "Assessing how pedestrian infrastructure, vertical access terminals, and specialised mobility options fit surrounding urban networks.",
  },
  {
    icon: Landmark,
    title: "Private-sector participation in connectivity infrastructure",
    body: "Exploring structured frameworks where adjacent developments can participate responsibly in connected station-area pedestrian interfaces.",
  },
  {
    icon: Compass,
    title: "Site-specific infrastructure development",
    body: "Tailoring structural geometry, clearances, accessibility, and maintenance plans to the specific constraints of each corridor.",
  },
];

const TARGET_STAKEHOLDERS = [
  "Metro rail organisations",
  "Urban development authorities",
  "Municipal corporations",
  "Infrastructure development agencies",
  "Public-sector project teams",
];

export default function PublicInfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Public Infrastructure"
        headline="Supporting Better Connections Across Urban Infrastructure."
        description="VYOMWAY explores infrastructure opportunities that can improve pedestrian connectivity, support multimodal integration and connect important urban destinations."
        imageSrc="/images/hero-urban-connectivity.webp"
        imageAlt="Modern elevated Indian metro station connected to an urban neighbourhood via a covered pedestrian skywalk"
        ctaLabel="Discuss Public Infrastructure"
        ctaHref="/contact?orgType=government_public_authority&requirement=metro_connectivity"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />

      {/* Focus Areas */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Civic Connectivity Priorities"
                  title="Extending the Practical Reach of Rapid Transit Networks."
                  accentDot
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.75] text-graphite">
                  Mass rapid transit stations deliver greater everyday value
                  when commuters can cross arterial roads safely, avoid severe
                  weather exposure, and navigate level changes comfortably.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PUBLIC_FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="border border-border-grey bg-light-grey/70 p-7 sm:p-8"
                  >
                    <Icon
                      className="h-6 w-6 text-infra-blue"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-heading text-[20px] font-bold text-navy leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
                      {area.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stakeholders Visual Split */}
      <section className="bg-light-grey border-y border-border-grey">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[500px]">
            <Image
              src="/images/people-connected-city.webp"
              alt="Diverse Indian commuters, families, and senior citizens travelling through an accessible elevated pedestrian walkway"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Institutional Stakeholders
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                Open to Technical Discussions With Public Agencies &amp; Project Teams.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                VYOMWAY welcomes preliminary technical discussions around
                station-area connectivity, accessible pedestrian corridors, and
                private-sector interface models with:
              </p>

              <ul className="mt-6 space-y-3">
                {TARGET_STAKEHOLDERS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-navy font-medium"
                  >
                    <span
                      className="h-1.5 w-1.5 bg-energy-orange shrink-0 mt-2.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/contact?orgType=government_public_authority&requirement=metro_connectivity"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  Discuss Public Infrastructure
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Flow + Institutional Governance Notice */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <ConnectivityAssessmentFlowDiagram />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="border border-border-grey border-l-4 border-l-navy bg-light-grey p-7 sm:p-9 flex flex-col sm:flex-row gap-5 items-start">
              <FileCheck2
                className="h-6 w-6 text-navy shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-[18px] font-bold text-navy">
                  Institutional Clarity Notice
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-graphite">
                  VYOMWAY is an independent urban infrastructure and mobility
                  venture of Rethela Technology. References to metro rail
                  organisations, urban development authorities, or municipal
                  corporations reflect the public-sector stakeholder context of
                  urban connectivity work and do not imply existing government
                  partnerships, approvals, empanelments, or commissioned
                  projects. Any public-interface opportunity is evaluated
                  strictly in compliance with applicable statutory, procurement,
                  and safety procedures.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Public Infrastructure Desk"
        headline="Exploring Last-Mile Pedestrian or Multimodal Connectivity?"
        description="Connect with VYOMWAY to initiate an objective technical conversation around station-area connectivity and urban pedestrian infrastructure."
        primaryLabel="Discuss Public Infrastructure"
        primaryHref="/contact?orgType=government_public_authority&requirement=metro_connectivity"
        secondaryLabel="About VYOMWAY"
        secondaryHref="/about"
      />
    </>
  );
}

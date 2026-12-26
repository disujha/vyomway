import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TrainFront,
  Footprints,
  Waypoints,
  Layers,
  Compass,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import {
  MetroToTownshipDiagram,
  StakeholderEcosystemDiagram,
} from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "For Developers — Township & Commercial Connectivity Solutions",
  description:
    "Make urban transit connectivity part of your residential township, commercial property, or mixed-use development strategy with problem-first infrastructure planning.",
  alternates: { canonical: "/developers" },
};

const FIVE_BENEFITS = [
  {
    icon: TrainFront,
    title: "Better Access to Public Transport",
    body: "Explore infrastructure that can create more convenient connections to metro stations and transport hubs.",
  },
  {
    icon: Footprints,
    title: "Improved Pedestrian Experience",
    body: "Evaluate safe, accessible and weather-protected routes between important destinations.",
  },
  {
    icon: Waypoints,
    title: "Stronger Development Connectivity",
    body: "Address physical barriers and disconnected access routes around large developments.",
  },
  {
    icon: Layers,
    title: "Integrated Project Planning",
    body: "Consider connectivity infrastructure alongside the broader development and surrounding transport network.",
  },
  {
    icon: Compass,
    title: "Future-Ready Infrastructure",
    body: "Explore solutions that can respond to changing mobility requirements and long-term urban development.",
  },
];

const POTENTIAL_SITUATIONS = [
  "Residential township near an operational or planned metro station",
  "Commercial development separated from transit by a major road",
  "Large development requiring improved pedestrian access",
  "Township with fragmented access to surrounding transport infrastructure",
  "Mixed-use development requiring integrated pedestrian movement",
];

const DEVELOPMENT_TYPOLOGIES = [
  {
    code: "01",
    title: "Large Residential Townships",
    description:
      "Multi-phase communities where an arterial highway, service corridor, or fragmented footpath separates thousands of households from nearby rapid transit stations.",
  },
  {
    code: "02",
    title: "Commercial & Corporate Developments",
    description:
      "Business districts, IT campuses, and Grade-A office parks seeking sheltered, high-efficiency commuter movement between metro concourses and workplace lobbies.",
  },
  {
    code: "03",
    title: "Mixed-Use Urban Destinations",
    description:
      "Retail, hospitality, residential, and civic developments where direct pedestrian integration supports comfortable, all-weather access throughout the day.",
  },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHero
        eyebrow="For Real-Estate & Township Developers"
        headline="Make Connectivity Part of Your Development Strategy."
        description="A well-connected development is not defined only by what exists within its boundaries, but also by how easily people can reach it."
        imageSrc="/images/township-connectivity.webp"
        imageAlt="Aerial architectural visualisation of a large Indian residential township connected to a metro station by an elevated pedestrian walkway"
        ctaLabel="Explore a Connectivity Opportunity"
        ctaHref="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
        secondaryLabel="Compare Solutions"
        secondaryHref="/solutions"
      />

      {/* Strategic Positioning & Potential Project Situations */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Connected Urban Context"
                  title="Your Development. Its Surrounding City. One Connected Experience."
                  accentDot
                />
                <p className="mt-6 text-[16px] leading-[1.78] text-graphite">
                  Large developments do not operate in isolation. Their
                  accessibility is shaped by the surrounding road network,
                  public transport infrastructure and pedestrian connections.
                </p>
                <p className="mt-4 text-[16px] leading-[1.78] text-graphite">
                  VYOMWAY works with developers to explore connectivity
                  opportunities between their developments and the wider urban
                  transport network — assessing site geometry, physical
                  barriers, approvals, and specialist execution early.
                </p>

                <div className="mt-8 border-t border-border-grey pt-6">
                  <h3 className="font-heading text-[12.5px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                    Potential Project Situations
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {POTENTIAL_SITUATIONS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] font-medium text-navy"
                      >
                        <span
                          className="h-1.5 w-1.5 bg-energy-orange shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                {DEVELOPMENT_TYPOLOGIES.map((item) => (
                  <div
                    key={item.code}
                    className="border border-border-grey bg-light-grey p-7 flex gap-5"
                  >
                    <span className="font-mono text-[13px] font-bold text-infra-blue shrink-0 mt-1">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-heading text-[20px] font-bold text-navy">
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

      {/* Architectural Diagram 01 */}
      <section className="bg-light-grey border-y border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Connectivity Architecture"
              title="Linking Metro Stations to Township and Commercial Arrival Plazas."
              description="An illustrative elevation showing how a grade-separated corridor and integrated vertical access terminal connect rapid transit directly to a development boundary."
            />
          </Reveal>
          <Reveal delayMs={80}>
            <div className="mt-10">
              <MetroToTownshipDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Five Strategic Developer Benefits */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Strategic Value"
              title="Five Practical Reasons Developers Evaluate Dedicated Connectivity."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FIVE_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="border-t-2 border-navy pt-6"
                  >
                    <Icon
                      className="h-6 w-6 text-infra-blue"
                      aria-hidden="true"
                    />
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

      {/* Visual Split + Stakeholder Diagram */}
      <section className="bg-light-grey border-t border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-border-grey">
              <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[420px]">
                <Image
                  src="/images/integrated-access-terminal.webp"
                  alt="Modern passenger access terminal with lifts, escalators, and covered pedestrian corridor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-12">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                  Coordinated Execution
                </p>
                <h2 className="mt-3 font-heading text-[26px] sm:text-[32px] font-bold leading-[1.18] text-navy">
                  Navigating Land, Authority, and Engineering Interfaces Together.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-graphite">
                  Because external connectivity extends beyond a private plot
                  boundary, early planning must account for municipal right-of-way,
                  transit agency station interfaces, specialist engineering, and
                  long-term upkeep. VYOMWAY helps structure these interfaces into
                  an orderly development path.
                </p>
                <div className="mt-7">
                  <Link
                    href="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
                    className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                  >
                    Discuss Your Development
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <StakeholderEcosystemDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Developer Enquiries"
        headline="Exploring Connectivity for a Planned or Existing Development?"
        description="Initiate a confidential technical discussion around site alignment, transit interfaces, and feasible infrastructure options."
        primaryLabel="Discuss Your Development"
        primaryHref="/contact?orgType=real_estate_developer&requirement=metro_connectivity"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />
    </>
  );
}

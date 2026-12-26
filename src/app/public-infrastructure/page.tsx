import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TrainFront,
  Footprints,
  GitMerge,
  Accessibility,
  Waypoints,
  Landmark,
  FileCheck2,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { PassengerJourneyDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Public Infrastructure",
  description:
    "Supporting urban transport networks through metro last-mile connectivity, accessible pedestrian infrastructure, multimodal integration, and structured private-sector participation.",
  alternates: { canonical: "/public-infrastructure" },
};

const PUBLIC_FOCUS_AREAS = [
  {
    icon: TrainFront,
    title: "Metro station last-mile connectivity",
    body: "Strengthening the physical reach of elevated and underground metro stations into adjoining residential, institutional, and employment catchments.",
  },
  {
    icon: Footprints,
    title: "Pedestrian infrastructure",
    body: "Developing continuous, weather-protected, well-lit pedestrian corridors that reduce conflict between daily foot traffic and high-volume vehicular lanes.",
  },
  {
    icon: GitMerge,
    title: "Multimodal integration",
    body: "Supporting smoother physical transitions across metro stations, bus bays, commuter rail hubs, and neighbourhood pedestrian networks.",
  },
  {
    icon: Accessibility,
    title: "Accessible urban infrastructure",
    body: "Prioritising universal accessibility through lifts, escalators, tactile guidance, clear signage zones, and barrier-free elevation transitions.",
  },
  {
    icon: Waypoints,
    title: "Elevated pedestrian connections",
    body: "Evaluating steel and concrete skywalk links across congested arterial roads, railway boundaries, and high-density urban intersections.",
  },
  {
    icon: Landmark,
    title: "Private-sector infrastructure participation",
    body: "Structuring practical frameworks through which adjoining real-estate and commercial developments can co-fund and maintain connected public interfaces.",
  },
];

const INSTITUTIONAL_STAKEHOLDERS = [
  "Metro rail corporations and transit network operators",
  "Metropolitan regional development authorities (such as MMRDA and equivalent bodies)",
  "Municipal corporations and civic engineering departments",
  "Urban development authorities and smart-city planning teams",
  "Public transport planning agencies and multimodal mobility directorates",
];

export default function PublicInfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Public Infrastructure & Transit Networks"
        headline="Supporting Better Connections Across Urban Transport Networks."
        description="As metropolitan cities expand rapid transit corridors, safe and accessible station-area pedestrian connections become essential civic infrastructure. VYOMWAY welcomes technical discussions with public authorities and urban planning agencies."
        imageSrc="/images/hero-urban-connectivity.webp"
        imageAlt="Modern elevated metro station connected to an urban neighbourhood via a covered pedestrian walkway"
        ctaLabel="Initiate an Institutional Discussion"
        ctaHref="/contact?category=government"
        secondaryLabel="Review Our Methodology"
        secondaryHref="/approach"
      />

      {/* Core Public Infrastructure Focus */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Civic Connectivity Focus"
                  title="Extending the Practical Utility of Public Transit Investments."
                  accentDot
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.75] text-graphite">
                  Public rapid transit systems perform best when commuters can
                  enter and exit stations safely without navigating hazardous
                  road crossings or exposed footpaths. Thoughtful last-mile
                  pedestrian infrastructure helps more citizens rely on public
                  transport daily.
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
                    <Icon className="h-6 w-6 text-infra-blue" aria-hidden="true" />
                    <h3 className="mt-5 font-heading text-[20px] font-bold text-navy">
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

      {/* Visual Split: People & Universal Accessibility */}
      <section className="bg-light-grey border-y border-border-grey">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[500px]">
            <Image
              src="/images/people-connected-city.webp"
              alt="Commuters, families, and senior citizens using a wide, accessible, shaded elevated pedestrian walkway"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
                Institutional Dialogue
              </p>
              <h2 className="mt-4 font-heading text-[28px] sm:text-[34px] font-bold leading-[1.18] text-navy">
                Technical Engagement With Authorities &amp; Urban Agencies.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-graphite">
                VYOMWAY invites preliminary technical discussions, site
                walkthroughs, and feasibility exchanges with public-sector
                planning and engineering teams exploring station-area
                connectivity improvements:
              </p>

              <ul className="mt-6 space-y-3">
                {INSTITUTIONAL_STAKEHOLDERS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14.5px] text-navy font-medium"
                  >
                    <span
                      className="h-1.5 w-1.5 bg-energy-orange shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/contact?category=government"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-infra-blue"
                >
                  Initiate an Institutional Discussion
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Passenger Journey Diagram & Transparent Institutional Notice */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <PassengerJourneyDiagram />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="border border-border-grey border-l-4 border-l-navy bg-light-grey p-7 sm:p-9 flex flex-col sm:flex-row gap-5 items-start">
              <FileCheck2
                className="h-6 w-6 text-navy shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-[18px] font-bold text-navy">
                  Institutional Transparency &amp; Governance Note
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-graphite">
                  VYOMWAY is an independent urban infrastructure and mobility
                  solutions initiative of Rethela Technology. References to
                  metro organisations, municipal bodies, or regional planning
                  authorities describe the institutional context of urban
                  connectivity work and do not imply existing government
                  approvals, endorsements, empanelments, or formal public-sector
                  partnerships. Every public-interface project is pursued in
                  strict accordance with applicable statutory procedures, safety
                  codes, and authority approvals.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Public Infrastructure Desk"
        headline="Exploring Station-Area or Corridor Pedestrian Connectivity?"
        description="Connect with our institutional desk to initiate a technical discussion on last-mile transit connectivity and multimodal access."
        primaryLabel="Initiate an Institutional Discussion"
        primaryHref="/contact?category=government"
        secondaryLabel="About VYOMWAY"
        secondaryHref="/about"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { DeveloperMeetingForm } from "@/components/DeveloperMeetingForm";
import { EDITORIAL_MUMBAI_STATIONS } from "@/lib/editorial-stations";

export const metadata: Metadata = {
  title: "For Developers — Metro Connectivity Opportunities",
  description:
    "Explore practical pedestrian connections between your property and Mumbai Metro stations — from initial site walkthroughs to feasibility coordination.",
  alternates: { canonical: "/developers" },
};

const DEVELOPER_BENEFITS = [
  {
    index: "01",
    title: "Better access for residents, employees and visitors.",
    detail:
      "Turn proximity on a map into a safe, legible, weather-protected everyday walk between the Metro concourse and your building entrance.",
  },
  {
    index: "02",
    title: "Improved integration with public transport.",
    detail:
      "Evaluate direct Metro tie-ins, covered walkways, foot overbridges, or upgraded streetscape approaches objectively for your exact site.",
  },
  {
    index: "03",
    title: "A structured path from concept to feasibility.",
    detail:
      "Coordinate licensed structural engineers, architects, traffic planners, and statutory approval pathways before major capital commitment.",
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Property and access assessment",
    detail:
      "Inspect your development, nearest Metro station exits, walking routes, road crossings, and frontage constraints on the ground.",
  },
  {
    step: "02",
    title: "Connectivity alternatives",
    detail:
      "Compare upgraded streets, covered walkways, direct Metro links, FOBs, and skywalks objectively — without assuming every site needs a bridge.",
  },
  {
    step: "03",
    title: "Preliminary design and feasibility",
    detail:
      "Develop architectural concepts, preliminary engineering briefs, demand context, and realistic cost frameworks with qualified specialists.",
  },
  {
    step: "04",
    title: "Engineering and authority coordination",
    detail:
      "Coordinate licensed structural engineers, surveyors, and the applicable Metro, municipal, and traffic approval pathway.",
  },
  {
    step: "05",
    title: "Delivery planning and implementation coordination",
    detail:
      "Structure tender preparation, modular fabrication evaluation where suitable, quality control, and implementation coordination with qualified EPC partners.",
  },
];

export default async function DevelopersPage(props: {
  searchParams: Promise<{ station?: string; name?: string }>;
}) {
  const sp = await props.searchParams;
  const matchedStation = sp.station
    ? EDITORIAL_MUMBAI_STATIONS.find((s) => s.slug === sp.station)
    : undefined;
  const defaultStationName =
    sp.name || matchedStation?.stationName || "";
  const defaultLocation = matchedStation?.locality || "";

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="relative min-h-[520px] sm:min-h-[600px] flex items-end">
          <Image
            src="/images/redesign/connectivity-possibilities.webp"
            alt="Conceptual architectural visualization of a commercial development linked directly to an elevated Mumbai Metro station"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051B38]/72"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#051B38]/95 via-[#051B38]/65 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#79C4EC]">
              For Developers, Builders &amp; Housing Societies
            </p>
            <h1 className="font-heading text-[40px] sm:text-[58px] lg:text-[74px] font-extrabold leading-[1.01] tracking-[-0.03em] text-white max-w-4xl">
              Your development can be part of the Metro journey.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.58] text-white/88 max-w-2xl">
              VYOMWAY works with developers and property owners to identify,
              assess and develop suitable pedestrian connections to Metro
              infrastructure.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#developer-enquiry"
                className="inline-flex items-center gap-2 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
              >
                Discuss a Connectivity Opportunity
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-2 border border-white/45 px-6 py-4 text-[15px] font-semibold text-white hover:bg-white hover:text-navy transition-colors"
              >
                Explore Connectivity Atlas
              </Link>
            </div>
            <p className="pt-4 border-t border-white/15 font-mono text-[11px] text-white/65">
              Conceptual architectural visualization — subject to site survey,
              licensed engineering feasibility, and statutory approvals.
            </p>
          </div>
        </div>
      </section>

      {/* Station Context Banner when linked from a Station Case Study */}
      {defaultStationName && (
        <div className="bg-[#FFF8F1] border-b border-energy-orange/35">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4 text-[14.5px] text-navy">
            <p>
              Exploring a property connection near{" "}
              <strong>{defaultStationName}</strong>
              {defaultLocation ? ` (${defaultLocation})` : ""}. Your Metro
              station has been pre-filled below.
            </p>
            <a
              href="#developer-enquiry"
              className="font-semibold text-energy-orange hover:text-navy transition-colors"
            >
              Jump to discussion form &darr;
            </a>
          </div>
        </div>
      )}

      {/* Three Core Benefits */}
      <section className="bg-white py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              Commercial &amp; Functional Clarity
            </p>
            <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
              Turn Metro proximity into everyday usability.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 border-t border-border-grey">
            {DEVELOPER_BENEFITS.map((item) => (
              <div key={item.index} className="space-y-3">
                <span className="font-mono text-[12px] font-semibold text-energy-orange">
                  {item.index}
                </span>
                <h3 className="font-heading text-[24px] font-bold leading-[1.15] text-navy">
                  {item.title}
                </h3>
                <p className="text-[15.5px] leading-[1.68] text-graphite">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Grounded Commercial Disclaimer */}
          <div className="border-l-4 border-navy bg-light-grey p-5 flex items-start gap-3">
            <Info
              className="h-5 w-5 text-navy shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[14px] leading-relaxed text-graphite">
              <strong className="text-navy">Evidence-first assessment:</strong>{" "}
              VYOMWAY does not promise guaranteed rental uplift, leasing
              premiums, or property value appreciation. Every connection is
              evaluated against actual walking demand, site geometry, capital
              realism, and statutory approval pathways.
            </p>
          </div>
        </div>
      </section>

      {/* Four-Step Developer Journey */}
      <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
                Owner-Side Coordination
              </p>
              <h2 className="mt-4 font-heading text-[34px] sm:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                From initial site walk to structured feasibility.
              </h2>
            </div>
            <Link
              href="/project-development"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
            >
              Read full six-stage development framework
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ENGAGEMENT_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-white border border-border-grey border-t-2 border-t-navy p-6 space-y-3"
              >
                <span className="font-mono text-[11.5px] font-bold text-energy-orange">
                  STAGE {s.step}
                </span>
                <h3 className="font-heading text-[20px] font-bold text-navy">
                  {s.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-graphite">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Enquiry Workflow */}
      <section id="developer-enquiry" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-[940px] px-5 sm:px-8">
          <DeveloperMeetingForm
            defaultMetroStation={defaultStationName}
            defaultLocation={defaultLocation}
            heading="Discuss Your Development With VYOMWAY"
            subheading="Share your property and nearest Metro station to arrange an initial conversation, site walkthrough, preliminary assessment, or feasibility proposal. Detailed property-specific assessments are shared privately via dedicated proposal links."
          />
        </div>
      </section>
    </>
  );
}

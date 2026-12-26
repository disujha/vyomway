import type { Metadata } from "next";
import Image from "next/image";
import {
  Users,
  ShieldCheck,
  Lightbulb,
  Handshake,
  Scale,
  Clock3,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us — Urban Infrastructure & Mobility Project Development",
  description:
    "VYOMWAY, a venture of Rethela Technology, develops and integrates practical urban connectivity solutions linking transport networks, residential townships, and commercial destinations.",
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    icon: Users,
    title: "People-first infrastructure",
    description:
      "Designing connectivity around how residents, commuters, families, and senior citizens actually move through cities every day.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering integrity",
    description:
      "Grounding every recommendation in sound structural, civil, accessibility, and safety engineering principles.",
  },
  {
    icon: Lightbulb,
    title: "Purposeful innovation",
    description:
      "Evaluating modern pedestrian, vertical access, and guided mobility technologies only where they solve genuine site problems.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    description:
      "Coordinating constructively across real-estate developers, public authorities, engineering consultants, and EPC contractors.",
  },
  {
    icon: Scale,
    title: "Responsible development",
    description:
      "Communicating realistic project assumptions, transparent feasibility boundaries, and honest delivery roles.",
  },
  {
    icon: Clock3,
    title: "Long-term thinking",
    description:
      "Weighing durability, maintainability, weather resilience, and lifecycle operations alongside initial capital cost.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VYOMWAY"
        headline="Developing Connections That Make Cities More Accessible."
        description="VYOMWAY is an urban infrastructure and mobility solutions initiative focused on developing better connections between transport networks, residential developments, commercial destinations and important urban locations."
        imageSrc="/images/urban-infrastructure-future.webp"
        imageAlt="Integrated contemporary Indian urban district combining transit hub access, covered skywalks, and landscaped pedestrian plazas"
        ctaLabel="Discuss a Project"
        ctaHref="/contact"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />

      {/* Institutional Narrative */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Who We Are"
                  title="An Integrated Approach to Urban Connectivity Infrastructure."
                  accentDot
                />
                <div className="mt-8 border-t border-border-grey pt-6 space-y-2">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                    Parent Organisation
                  </p>
                  <p className="font-heading text-[20px] font-bold text-navy">
                    {SITE_CONFIG.parentAttribution}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-graphite">
                    VYOMWAY operates under {SITE_CONFIG.parentCompany} as a
                    focused project-development and infrastructure integration
                    organisation for urban connectivity.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 text-[16.5px] leading-[1.82] text-graphite">
                <p>
                  VYOMWAY is an urban infrastructure and mobility solutions
                  initiative focused on developing better connections between
                  transport networks, residential developments, commercial
                  destinations and important urban locations.
                </p>
                <p>
                  We approach connectivity as an integrated infrastructure
                  challenge — bringing together site assessment, solution
                  feasibility, engineering coordination and implementation
                  partnerships.
                </p>
                <p>
                  Our focus is on identifying practical infrastructure solutions
                  that respond to the needs of each location and the people who
                  use it — never assuming that a single product fits every site.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-navy text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/15 border border-white/15">
              <div className="bg-navy p-9 sm:p-12 lg:p-14">
                <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  <span
                    className="h-[2px] w-6 bg-energy-orange"
                    aria-hidden="true"
                  />
                  <span>Mission</span>
                </div>
                <h2 className="mt-6 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.35] text-white">
                  To develop practical infrastructure solutions that make urban
                  destinations more accessible, connected and convenient.
                </h2>
              </div>

              <div className="bg-navy p-9 sm:p-12 lg:p-14">
                <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  <span
                    className="h-[2px] w-6 bg-infra-blue"
                    aria-hidden="true"
                  />
                  <span>Vision</span>
                </div>
                <h2 className="mt-6 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.35] text-white">
                  To contribute to cities where transport networks, residential
                  communities and commercial destinations are connected through
                  thoughtfully planned infrastructure.
                </h2>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Context Strip */}
      <section className="bg-light-grey border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden border border-border-grey">
              <Image
                src="/images/engineering-integration.webp"
                alt="Engineers and architects evaluating infrastructure drawings and site plans"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto overflow-hidden border border-border-grey">
              <Image
                src="/images/people-connected-city.webp"
                alt="Commuters, families, and senior citizens using an accessible covered pedestrian walkway"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our Values"
              title="Principles Guiding Every Site Assessment and Partnership."
              description="Credible infrastructure development depends on practical engineering judgement, honest assumptions, and respect for everyday urban commuters."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {CORE_VALUES.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="border border-border-grey bg-light-grey/55 p-8"
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-infra-blue"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[12px] font-semibold text-graphite/60">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-[20px] font-bold text-navy">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-graphite">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Initiate a Discussion"
        headline="Connecting Places. Moving Cities."
        description="Speak with VYOMWAY regarding residential or commercial connectivity opportunities, public infrastructure discussions, or specialist partnerships."
        primaryLabel="Discuss a Project"
        primaryHref="/contact"
        secondaryLabel="Engineering Partnerships"
        secondaryHref="/partnerships"
      />
    </>
  );
}

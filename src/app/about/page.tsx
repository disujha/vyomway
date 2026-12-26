import type { Metadata } from "next";
import Image from "next/image";
import {
  Users,
  ShieldCheck,
  Lightbulb,
  Handshake,
  Clock3,
  Scale,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "VYOMWAY is an urban infrastructure and mobility solutions initiative of Rethela Technology focused on improving physical connections between public transport networks and urban destinations.",
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    icon: Users,
    title: "People First",
    description:
      "Infrastructure should improve the everyday journey of residents, commuters and visitors.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering Integrity",
    description:
      "Solutions must be based on sound engineering and appropriate safety requirements.",
  },
  {
    icon: Lightbulb,
    title: "Purposeful Innovation",
    description:
      "Technology should solve real problems.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    description:
      "Complex infrastructure requires coordination between developers, authorities, consultants and contractors.",
  },
  {
    icon: Clock3,
    title: "Long-term Thinking",
    description:
      "Consider accessibility, maintainability and lifecycle performance.",
  },
  {
    icon: Scale,
    title: "Responsible Development",
    description:
      "Use realistic assumptions and transparent project planning.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VYOMWAY"
        headline="Building Better Connections for Better Urban Living."
        description="An urban infrastructure and mobility solutions initiative focused on improving physical connections between public transport networks and the communities, developments, and destinations they serve."
        imageSrc="/images/urban-infrastructure-future.webp"
        imageAlt="Integrated contemporary Indian urban district with elevated transit hub, covered skywalks, and landscaped plazas"
        ctaLabel="Discuss a Project"
        ctaHref="/contact"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />

      {/* Institutional Overview */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Who We Are"
                  title="A Structured Approach to Urban Connectivity Infrastructure."
                  accentDot
                />
                <div className="mt-8 border-t border-border-grey pt-6 space-y-2">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                    Parent Organisation
                  </p>
                  <p className="font-heading text-[20px] font-bold text-navy">
                    {SITE_CONFIG.parentCompany}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-graphite">
                    VYOMWAY operates as an urban infrastructure and mobility
                    solutions initiative under {SITE_CONFIG.parentCompany},
                    dedicated to developing and integrating practical last-mile
                    and corridor connectivity infrastructure.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 text-[16.5px] leading-[1.82] text-graphite">
                <p>
                  VYOMWAY is an urban infrastructure and mobility solutions
                  initiative focused on improving physical connections between
                  public transport networks and the communities, developments
                  and destinations they serve.
                </p>
                <p>
                  As cities expand and transport networks evolve, the quality of
                  the connection between a transit station and its surrounding
                  development becomes increasingly important. A short distance
                  can still involve an inconvenient journey because of road
                  crossings, disconnected pedestrian routes, weather exposure,
                  inaccessible entrances and fragmented infrastructure.
                </p>
                <p>
                  VYOMWAY addresses these challenges through a structured
                  approach to infrastructure development. We begin by
                  understanding the site, evaluating movement requirements,
                  assessing possible technologies and coordinating the
                  engineering expertise required to develop an appropriate
                  solution.
                </p>
                <p>
                  Our approach combines urban connectivity planning,
                  infrastructure engineering, technology integration and
                  specialist project-delivery partnerships — working alongside
                  real-estate developers, urban planners, consultants, EPC
                  contractors, and public-sector stakeholders.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision (Deep Navy Architectural Band) */}
      <section className="bg-navy text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/15 border border-white/15">
              <div className="bg-navy p-9 sm:p-12 lg:p-14">
                <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  <span className="h-[2px] w-6 bg-energy-orange" aria-hidden="true" />
                  <span>Our Mission</span>
                </div>
                <h2 className="mt-6 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.35] text-white">
                  To develop and integrate practical infrastructure solutions
                  that make urban destinations more accessible, connected and
                  convenient.
                </h2>
              </div>

              <div className="bg-navy p-9 sm:p-12 lg:p-14">
                <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#79C4EC]">
                  <span className="h-[2px] w-6 bg-infra-blue" aria-hidden="true" />
                  <span>Our Vision</span>
                </div>
                <h2 className="mt-6 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.35] text-white">
                  To contribute to cities where public transport, residential
                  communities and commercial destinations are connected through
                  thoughtfully planned infrastructure.
                </h2>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Architectural Photography Band */}
      <section className="bg-light-grey border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/engineering-integration.webp"
                alt="Multidisciplinary engineers and urban architects reviewing bridge plans and architectural models"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              <Image
                src="/images/people-connected-city.webp"
                alt="Commuters and families travelling across a bright, accessible elevated walkway"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our Values"
              title="The Principles That Guide Every Assessment and Project."
              description="Credible urban infrastructure requires disciplined engineering judgement, candid assumptions, and respect for the people who rely on it daily."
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
                      <Icon className="h-6 w-6 text-infra-blue" aria-hidden="true" />
                      <span className="font-mono text-[12px] font-semibold text-graphite/60">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-[21px] font-bold text-navy">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-graphite">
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
        eyebrow="Work With Us"
        headline="Connecting Places. Moving Cities."
        description="Speak with our team regarding developer connectivity planning, institutional discussions, or specialist engineering partnerships."
        primaryLabel="Discuss a Project"
        primaryHref="/contact"
        secondaryLabel="Engineering Partnerships"
        secondaryHref="/partnerships"
      />
    </>
  );
}

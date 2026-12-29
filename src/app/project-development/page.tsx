import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Project Development — Owner-Side Role & Six-Stage Process",
  description:
    "Understand VYOMWAY's six-stage owner-side project development role for Metro pedestrian connectivity and how responsibilities are separated across licensed engineers, authorities, and EPC contractors.",
  alternates: { canonical: "/project-development" },
};

const SIX_STAGES = [
  {
    stage: "Stage 1",
    title: "Opportunity Screening",
    description:
      "Review Metro station proximity, development scale, expansion or redevelopment plans, and obvious physical barriers to determine whether a connectivity gap warrants on-site examination.",
    outputs: [
      "Transparent screening brief separating verified facts from assumptions",
      "Identification of key physical, land, and authority questions",
    ],
  },
  {
    stage: "Stage 2",
    title: "Preliminary Site Assessment",
    description:
      "Inspect actual station entrances, existing FOBs or footpaths, road widths, pedestrian crossings, level differences, and property entry geometry directly on site.",
    outputs: [
      "Verified site walkthrough observations and site photography",
      "Measured or documented pedestrian route conditions and safety issues",
    ],
  },
  {
    stage: "Stage 3",
    title: "Concept Development",
    description:
      "Frame and compare alternative connectivity concepts — including at-grade improvements, covered walkways, elevated links, FOBs, and skywalks — clearly marked as preliminary concepts.",
    outputs: [
      "Comparative concept options (structural and non-structural)",
      "Preliminary landing, accessibility, and interface trade-off matrix",
    ],
  },
  {
    stage: "Stage 4",
    title: "Feasibility and Cost Assessment",
    description:
      "Coordinate topographic surveys, preliminary structural inputs, pedestrian assessments, authority requirement mapping, and realistic order-of-magnitude cost ranges with explicit cost bases.",
    outputs: [
      "Structured feasibility report distinguishing estimates from quotes",
      "Risk register, missing-information tracker, and go/no-go decision inputs",
    ],
  },
  {
    stage: "Stage 5",
    title: "Consultant and Authority Coordination",
    description:
      "Help the development owner align licensed structural engineers, architects, traffic specialists, Metro agencies, municipal bodies, and utility owners around coherent submissions.",
    outputs: [
      "Coordinated technical consultant briefs and interface schedules",
      "Authority requirement tracker linked to verified policy documents",
    ],
  },
  {
    stage: "Stage 6",
    title: "Project Implementation Coordination",
    description:
      "Support owner-side coordination across EPC tender preparation, contractor onboarding, site interface management, and commissioning milestones alongside appointed specialists.",
    outputs: [
      "Owner-side coordination across civil, bridge, lift/escalator, and station interfaces",
      "Progress, risk, and handover governance tracking",
    ],
  },
];

const ROLE_BOUNDARIES = [
  {
    party: "VYOMWAY (Owner-Side Project Development)",
    responsibility:
      "Opportunity identification, preliminary concept framing, feasibility coordination, stakeholder alignment, specialist brief coordination, and owner-side project progression.",
    boundary:
      "Does not act as a statutory approval authority, licensed structural engineering firm of record, or EPC construction contractor.",
  },
  {
    party: "Licensed Structural Engineers",
    responsibility:
      "Geotechnical interpretation, structural load calculations, bridge/walkway design, seismic/wind compliance, structural drawings, and statutory stability certifications.",
    boundary:
      "Appointed independently for project-specific design and sign-off.",
  },
  {
    party: "Architects",
    responsibility:
      "Building podium integration, façade aesthetics, public-realm design, accessibility detailing, and architectural plan submissions.",
    boundary:
      "Coordinate closely with the developer's masterplan and building architect.",
  },
  {
    party: "Traffic & Transport Consultants",
    responsibility:
      "Pedestrian flow surveys, junction safety analysis, traffic management plans during erection, and multimodal interchange assessments.",
    boundary:
      "Provide independent quantitative inputs for feasibility and traffic NOCs.",
  },
  {
    party: "Statutory & Metro Authorities",
    responsibility:
      "Reviewing direct-connectivity applications, granting right-of-way/structural NOCs, setting station interface rules, and statutory oversight.",
    boundary:
      "Retain sole approval authority; no concept is approved without formal documentary NOC.",
  },
  {
    party: "EPC Contractors & Fabricators",
    responsibility:
      "Detailed shop drawings, steel/concrete fabrication, civil foundations, crane erection, vertical transport installation, and construction warranty.",
    boundary:
      "Competitively tendered or formally contracted by the project sponsor.",
  },
  {
    party: "Safety & Inspection Professionals",
    responsibility:
      "Independent design proof-checking, construction quality audits, load testing, electrical/lift safety certification, and operational safety sign-off.",
    boundary:
      "Provide independent third-party verification prior to public use.",
  },
];

export default function ProjectDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Owner-Side Project Development"
        headline="Disciplined Progression From Access Gap to Implementable Project."
        description="Metro pedestrian connections fail when treated as quick sketches or generic construction tenders. VYOMWAY manages the owner-side development path across six structured stages."
        imageSrc="/images/engineering-integration.webp"
        imageAlt="Illustrative architectural concept of structured pedestrian infrastructure integration"
      />

      {/* Six Stages */}
      <section className="bg-white py-20 lg:py-24 border-b border-border-grey">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
              Six-Stage Development Framework
            </p>
            <h2 className="mt-2 font-heading text-[30px] sm:text-[36px] font-bold text-navy">
              VYOMWAY&apos;s Owner-Side Role Across Every Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIX_STAGES.map((st) => (
              <div
                key={st.stage}
                className="border border-border-grey border-t-4 border-t-navy bg-light-grey/30 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-energy-orange">
                    {st.stage}
                  </span>
                  <h3 className="font-heading text-[19px] font-bold text-navy">
                    {st.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-graphite">
                    {st.description}
                  </p>
                </div>
                <div className="border-t border-border-grey pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-infra-blue font-semibold">
                    Typical Stage Outputs
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[13px] text-graphite list-disc pl-4">
                    {st.outputs.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strict Role Distinction Matrix */}
      <section className="bg-light-grey py-20 lg:py-24 border-b border-border-grey">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-infra-blue">
              Clear Professional &amp; Statutory Boundaries
            </p>
            <h2 className="font-heading text-[30px] sm:text-[36px] font-bold text-navy">
              Distinction Between Project Development, Engineering, Authority &amp; EPC Roles
            </h2>
            <p className="text-[15px] leading-relaxed text-graphite">
              VYOMWAY coordinates appropriately qualified engineering and
              delivery specialists on a project-by-project basis. We do not
              imply pre-appointed consultant or EPC partnerships unless formally
              agreed and confirmed for a specific engagement.
            </p>
          </div>

          <div className="bg-white border border-border-grey overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-5 py-3.5 font-heading font-semibold w-1/4">
                    Discipline / Party
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold w-2/5">
                    Core Responsibility
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Governance Boundary
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-grey">
                {ROLE_BOUNDARIES.map((row) => (
                  <tr key={row.party} className="align-top hover:bg-light-grey/40">
                    <td className="px-5 py-4 font-heading font-bold text-navy">
                      {row.party}
                    </td>
                    <td className="px-5 py-4 text-graphite leading-relaxed">
                      {row.responsibility}
                    </td>
                    <td className="px-5 py-4 text-graphite/90 leading-relaxed">
                      {row.boundary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-start gap-2.5 text-[13px] text-graphite">
            <ShieldCheck className="h-4 w-4 text-infra-blue shrink-0 mt-0.5" />
            <span>
              Looking to introduce structural, bridge, survey, traffic, or EPC
              capabilities for future assignments?{" "}
              <Link
                href="/partnerships"
                className="font-semibold text-navy hover:text-infra-blue underline"
              >
                Explore Specialist &amp; EPC Collaboration
              </Link>
              .
            </span>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Commission a Feasibility Scope"
        headline="Ready to Assess Metro Connectivity for Your Property?"
        description="Schedule an introductory discussion or site walkthrough to define an objective preliminary assessment or paid feasibility scope."
        primaryLabel="Discuss a Development"
        primaryHref="/contact"
        secondaryLabel="For Developers"
        secondaryHref="/developers"
      />
    </>
  );
}

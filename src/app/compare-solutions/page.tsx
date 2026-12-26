import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { SolutionComparisonFramework } from "@/components/SolutionComparisonFramework";
import { SolutionSelectionDiagram } from "@/components/diagrams/TechnicalDiagrams";

export const metadata: Metadata = {
  title: "Compare Solutions — Choosing the Right Connectivity Approach",
  description:
    "Objective engineering comparison of elevated pedestrian walkways, integrated access infrastructure, exploratory automated passenger systems, and hybrid connectivity options.",
  alternates: { canonical: "/compare-solutions" },
};

export default function CompareSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solution Comparison"
        headline="Choosing the Right Connectivity Approach."
        description="No single infrastructure model fits every site. Compare pedestrian walkways, integrated access systems, exploratory automated mobility concepts, and hybrid infrastructure against real site conditions."
        imageSrc="/images/urban-infrastructure-future.webp"
        imageAlt="Illustrative architectural visualisation of integrated urban transit and pedestrian infrastructure"
        ctaLabel="Request a Connectivity Discussion"
        ctaHref="/contact"
        secondaryLabel="View Solutions Overview"
        secondaryHref="/solutions"
      />

      <section className="bg-light-grey border-b border-border-grey py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Comparative Evaluation"
              title="Four Infrastructure Pathways Evaluated Without Product Bias."
              description="Final suitability depends on geography, corridor distance, passenger demand, right-of-way availability, existing transit geometry, approvals, and lifecycle cost."
            />
          </Reveal>

          <Reveal delayMs={60}>
            <SolutionComparisonFramework />
          </Reveal>

          <Reveal delayMs={100}>
            <SolutionSelectionDiagram />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Site-Specific Feasibility"
        headline="Unsure Which Pathway Fits Your Site?"
        description="Share your site location and transit context for an objective initial review of feasible infrastructure options."
        primaryLabel="Request a Connectivity Discussion"
        primaryHref="/contact"
        secondaryLabel="Our Approach"
        secondaryHref="/approach"
      />
    </>
  );
}

import { ArrowDown } from "lucide-react";

interface SharedInfrastructureModelDiagramProps {
  title?: string;
  subtitle?: string;
  variant?: "light" | "dark";
  showOperationsFlow?: boolean;
}

const BENEFICIARIES = [
  { code: "A", label: "Developer A", role: "Anchor or neighbouring residential tower" },
  { code: "B", label: "Developer B", role: "Adjacent commercial or mixed-use plot" },
  { code: "C", label: "Developer C", role: "Neighbouring campus or society" },
  {
    code: "D",
    label: "Other Beneficiary Property Owners",
    role: "Additional frontages sharing access benefit",
  },
];

const VYOMWAY_COORDINATION = [
  "Opportunity identification",
  "Stakeholder aggregation",
  "Project structuring",
  "Engineering coordination",
  "Delivery management",
  "Operations planning",
];

/**
 * Reusable architectural business-model diagram explaining
 * "The VYOMWAY Shared Infrastructure Model" across the Homepage,
 * For Developers page, and For Public Authorities page.
 */
export function SharedInfrastructureModelDiagram({
  title = "The VYOMWAY Shared Infrastructure Model",
  subtitle = "How multiple neighbouring developments, public regulatory stakeholders, and long-term operations are structured around one shared metro-access connection.",
  variant = "light",
  showOperationsFlow = true,
}: SharedInfrastructureModelDiagramProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`border ${
        isDark
          ? "border-white/15 bg-[#062042] text-white"
          : "border-border-grey bg-white text-navy"
      }`}
    >
      {/* Architectural Diagram Title Block */}
      <div
        className={`px-6 sm:px-8 py-5 border-b flex flex-col md:flex-row md:items-end justify-between gap-4 ${
          isDark ? "border-white/12 bg-[#051833]" : "border-border-grey bg-light-grey/70"
        }`}
      >
        <div className="space-y-1.5 max-w-3xl">
          <p
            className={`font-mono text-[10.5px] uppercase tracking-[0.18em] ${
              isDark ? "text-[#79C4EC]" : "text-infra-blue"
            }`}
          >
            Commercial &amp; Institutional Architecture &middot; Proposed Framework
          </p>
          <h3
            className={`font-heading text-[24px] sm:text-[30px] font-bold leading-[1.12] tracking-[-0.025em] ${
              isDark ? "text-white" : "text-navy"
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-[14.5px] leading-relaxed ${
              isDark ? "text-white/75" : "text-graphite"
            }`}
          >
            {subtitle}
          </p>
        </div>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border shrink-0 self-start md:self-auto ${
            isDark
              ? "border-white/20 text-white/75"
              : "border-navy/20 bg-white text-navy"
          }`}
        >
          Illustrative Structuring Model
        </span>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 space-y-6">
        {/* TIER 1 — TOP: PROJECT BENEFICIARIES + PUBLIC AUTHORITY STAKEHOLDER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Participating Beneficiaries & Capital Contributions */}
          <div
            className={`lg:col-span-8 border p-5 sm:p-6 space-y-4 ${
              isDark
                ? "border-white/15 bg-white/[0.03]"
                : "border-navy/20 bg-light-grey/50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] ${
                  isDark ? "text-energy-orange" : "text-energy-orange"
                }`}
              >
                01 &middot; Project Beneficiaries &amp; Capital Contributions
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                  isDark ? "text-white/60" : "text-steel-grey"
                }`}
              >
                Benefit-Assessed Shares
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BENEFICIARIES.map((b) => (
                <div
                  key={b.code}
                  className={`p-3.5 border border-t-2 border-t-energy-orange ${
                    isDark
                      ? "border-white/15 bg-[#082B55]"
                      : "border-border-grey bg-white"
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold text-energy-orange">
                    BENEFICIARY {b.code}
                  </span>
                  <p
                    className={`mt-1 font-heading text-[14.5px] font-bold leading-snug ${
                      isDark ? "text-white" : "text-navy"
                    }`}
                  >
                    {b.label}
                  </p>
                  <p
                    className={`mt-1 text-[12px] leading-snug ${
                      isDark ? "text-white/70" : "text-graphite"
                    }`}
                  >
                    {b.role}
                  </p>
                </div>
              ))}
            </div>

            <div
              className={`px-4 py-2.5 border text-[13px] flex flex-wrap items-center justify-between gap-2 ${
                isDark
                  ? "border-[#79C4EC]/30 bg-[#082B55]/80 text-white/90"
                  : "border-infra-blue/30 bg-white text-navy"
              }`}
            >
              <span className="font-semibold">
                Common Project Structure &amp; Contribution Agreement
              </span>
              <span
                className={`font-mono text-[10.5px] ${
                  isDark ? "text-[#79C4EC]" : "text-infra-blue"
                }`}
              >
                Anchor or multi-developer participation established pre-implementation
              </span>
            </div>
          </div>

          {/* Public Authority — Explicitly Regulatory & Interface, NOT automatic financial contributor */}
          <div
            className={`lg:col-span-4 border border-dashed p-5 sm:p-6 flex flex-col justify-between gap-4 ${
              isDark
                ? "border-[#8CD9BE]/45 bg-[#1E6B52]/12"
                : "border-urban-green/45 bg-urban-green-soft/60"
            }`}
          >
            <div className="space-y-2.5">
              <span
                className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] ${
                  isDark ? "text-[#8CD9BE]" : "text-urban-green"
                }`}
              >
                Regulatory &amp; Interface Stakeholder
              </span>
              <h4
                className={`font-heading text-[19px] font-bold leading-snug ${
                  isDark ? "text-white" : "text-navy"
                }`}
              >
                Public Authority &amp; Metro Agency
              </h4>
              <p
                className={`text-[13.5px] leading-relaxed ${
                  isDark ? "text-white/80" : "text-graphite"
                }`}
              >
                Retains statutory jurisdiction over right-of-way clearances,
                station concourse tie-ins, safety standards, and any separate
                commercial permissions.
              </p>
            </div>
            <p
              className={`pt-3 border-t font-mono text-[10.5px] leading-relaxed ${
                isDark
                  ? "border-white/15 text-[#8CD9BE]"
                  : "border-urban-green/25 text-urban-green"
              }`}
            >
              Statutory oversight &amp; interface role — not assumed as a
              financial contributor.
            </p>
          </div>
        </div>

        {/* Architectural Flow Arrows (Tier 1 -> Tier 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex items-center justify-center gap-3">
            <ArrowDown
              className="h-5 w-5 text-energy-orange shrink-0"
              aria-hidden="true"
            />
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                isDark ? "text-white/75" : "text-navy font-medium"
              }`}
            >
              Pooled capital commitments &amp; stakeholder agreements
            </span>
          </div>
          <div className="lg:col-span-4 flex items-center justify-center gap-2">
            <ArrowDown
              className={`h-5 w-5 shrink-0 ${
                isDark ? "text-[#8CD9BE]" : "text-urban-green"
              }`}
              aria-hidden="true"
            />
            <span
              className={`font-mono text-[10.5px] uppercase tracking-[0.12em] ${
                isDark ? "text-[#8CD9BE]" : "text-urban-green"
              }`}
            >
              Approvals, NOCs &amp; technical standards
            </span>
          </div>
        </div>

        {/* TIER 2 — MIDDLE: VYOMWAY DEVELOPMENT & COORDINATION PLATFORM */}
        <div
          className={`border-2 p-6 sm:p-7 space-y-5 ${
            isDark
              ? "border-[#79C4EC]/60 bg-[#082B55]"
              : "border-navy bg-navy text-white"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/15">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#79C4EC]">
                02 &middot; Development &amp; Management Coordinator
              </span>
              <h4 className="mt-1 font-heading text-[22px] sm:text-[26px] font-bold text-white">
                VYOMWAY &mdash; Metro Access Infrastructure
              </h4>
            </div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/70">
              Technical, Commercial &amp; Operational Alignment
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {VYOMWAY_COORDINATION.map((item, idx) => (
              <div
                key={item}
                className="border border-white/15 bg-white/[0.05] px-3.5 py-3 space-y-1.5"
              >
                <span className="font-mono text-[10px] font-semibold text-energy-orange">
                  0{idx + 1}
                </span>
                <p className="font-heading text-[13.5px] font-semibold leading-snug text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Architectural Flow Arrow (Tier 2 -> Tier 3) */}
        <div className="flex items-center justify-center gap-3">
          <ArrowDown
            className={`h-5 w-5 shrink-0 ${
              isDark ? "text-[#79C4EC]" : "text-infra-blue"
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              isDark ? "text-white/75" : "text-navy font-medium"
            }`}
          >
            Engineered with licensed specialists &amp; built with qualified EPC partners
          </span>
        </div>

        {/* TIER 3 — BOTTOM: SHARED METRO ACCESS INFRASTRUCTURE SCHEMATIC */}
        <div
          className={`border p-5 sm:p-6 ${
            isDark
              ? "border-white/15 bg-[#051833]"
              : "border-border-grey bg-light-grey/60"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span
              className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] ${
                isDark ? "text-[#79C4EC]" : "text-infra-blue"
              }`}
            >
              03 &middot; Shared Metro Access Infrastructure
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                isDark ? "text-white/60" : "text-steel-grey"
              }`}
            >
              One Coordinated Asset &middot; Multiple Connected Properties
            </span>
          </div>

          <svg
            viewBox="0 0 920 128"
            role="img"
            aria-label="Schematic diagram of multiple neighbouring properties connected by one shared elevated pedestrian infrastructure link to a metro station"
            className="w-full h-auto"
          >
            {/* Properties on left */}
            <rect
              x="12"
              y="14"
              width="126"
              height="32"
              fill={isDark ? "#0B3769" : "#FFFFFF"}
              stroke={isDark ? "#79C4EC" : "#082B55"}
              strokeWidth="1.5"
            />
            <text
              x="75"
              y="34"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={isDark ? "#FFFFFF" : "#082B55"}
              fontFamily="var(--font-heading), sans-serif"
            >
              Property A
            </text>

            <rect
              x="12"
              y="52"
              width="126"
              height="32"
              fill={isDark ? "#0B3769" : "#FFFFFF"}
              stroke={isDark ? "#79C4EC" : "#082B55"}
              strokeWidth="1.5"
            />
            <text
              x="75"
              y="72"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={isDark ? "#FFFFFF" : "#082B55"}
              fontFamily="var(--font-heading), sans-serif"
            >
              Property B
            </text>

            <rect
              x="12"
              y="90"
              width="126"
              height="32"
              fill={isDark ? "#0B3769" : "#FFFFFF"}
              stroke={isDark ? "#79C4EC" : "#082B55"}
              strokeWidth="1.5"
            />
            <text
              x="75"
              y="110"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={isDark ? "#FFFFFF" : "#082B55"}
              fontFamily="var(--font-heading), sans-serif"
            >
              Property C
            </text>

            {/* Convergence lines */}
            <path
              d="M 138 30 L 205 30 L 240 68 M 138 68 L 240 68 M 138 106 L 205 106 L 240 68"
              fill="none"
              stroke="#F58220"
              strokeWidth="2.2"
            />

            {/* Shared pedestrian spine */}
            <rect
              x="240"
              y="34"
              width="436"
              height="68"
              fill="#0879B9"
              fillOpacity={isDark ? "0.28" : "0.12"}
              stroke="#0879B9"
              strokeWidth="2"
            />
            <text
              x="458"
              y="62"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill={isDark ? "#FFFFFF" : "#082B55"}
              fontFamily="var(--font-heading), sans-serif"
            >
              SHARED PEDESTRIAN ACCESS INFRASTRUCTURE
            </text>
            <text
              x="458"
              y="84"
              textAnchor="middle"
              fontSize="9.8"
              fill={isDark ? "#A7CBE4" : "#454B54"}
              fontFamily="var(--font-mono), monospace"
            >
              Covered walkway · Step-free lifts · Public access · Monitoring
            </text>

            {/* Link to Metro Station */}
            <line
              x1="676"
              y1="68"
              x2="736"
              y2="68"
              stroke="#1E6B52"
              strokeWidth="2.5"
            />
            <polygon points="736,62 748,68 736,74" fill="#1E6B52" />

            {/* Metro Station Block */}
            <rect
              x="748"
              y="26"
              width="160"
              height="84"
              fill="#1E6B52"
              stroke={isDark ? "#8CD9BE" : "#1E6B52"}
              strokeWidth="1.5"
            />
            <text
              x="828"
              y="63"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FFFFFF"
              fontFamily="var(--font-heading), sans-serif"
            >
              METRO STATION
            </text>
            <text
              x="828"
              y="83"
              textAnchor="middle"
              fontSize="10"
              fill="#D4EFE5"
              fontFamily="var(--font-mono), monospace"
            >
              Concourse / Entry Link
            </text>
          </svg>
        </div>

        {/* TIER 4 — CONTINUING OPERATIONS & MAINTENANCE SUPPORT */}
        {showOperationsFlow && (
          <div
            className={`border-t pt-6 space-y-4 ${
              isDark ? "border-white/15" : "border-border-grey"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] ${
                  isDark ? "text-[#8CD9BE]" : "text-urban-green"
                }`}
              >
                04 &middot; Continuing Operations &amp; Maintenance Funding Structure
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                  isDark ? "text-white/55" : "text-steel-grey"
                }`}
              >
                Commercial Rights Subject to Separate Statutory Approvals
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
              <div
                className={`md:col-span-3 p-4 border text-center ${
                  isDark
                    ? "border-white/15 bg-white/[0.04]"
                    : "border-border-grey bg-light-grey/70"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-energy-orange">
                  Base Commitment
                </p>
                <p
                  className={`mt-1 font-heading text-[14.5px] font-bold ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Contracted developer contributions
                </p>
              </div>

              <div className="md:col-span-1 text-center font-heading text-[22px] font-bold text-infra-blue">
                +
              </div>

              <div
                className={`md:col-span-3 p-4 border border-dashed text-center ${
                  isDark
                    ? "border-[#79C4EC]/45 bg-white/[0.03]"
                    : "border-infra-blue/40 bg-white"
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    isDark ? "text-[#79C4EC]" : "text-infra-blue"
                  }`}
                >
                  Where Permitted
                </p>
                <p
                  className={`mt-1 font-heading text-[14.5px] font-bold ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Permitted advertising income
                </p>
              </div>

              <div className="md:col-span-1 text-center font-heading text-[22px] font-bold text-infra-blue">
                +
              </div>

              <div
                className={`md:col-span-3 p-4 border border-dashed text-center ${
                  isDark
                    ? "border-[#79C4EC]/45 bg-white/[0.03]"
                    : "border-infra-blue/40 bg-white"
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    isDark ? "text-[#79C4EC]" : "text-infra-blue"
                  }`}
                >
                  Where Permitted
                </p>
                <p
                  className={`mt-1 font-heading text-[14.5px] font-bold ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Permitted retail income
                </p>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown
                className={`h-5 w-5 ${
                  isDark ? "text-[#8CD9BE]" : "text-urban-green"
                }`}
              />
            </div>

            <div
              className={`p-4 sm:p-5 border-l-4 border-l-urban-green flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isDark
                  ? "bg-[#1E6B52]/20 border border-white/15"
                  : "bg-urban-green-soft/75 border border-urban-green/25"
              }`}
            >
              <div>
                <p
                  className={`font-heading text-[18px] font-bold ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Long-Term Operations &amp; Maintenance
                </p>
                <p
                  className={`text-[13.5px] mt-0.5 ${
                    isDark ? "text-white/80" : "text-graphite"
                  }`}
                >
                  Lift uptime, lighting, structural inspections, monsoon
                  drainage, housekeeping, security monitoring, and owner
                  reporting.
                </p>
              </div>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.12em] shrink-0 ${
                  isDark ? "text-[#8CD9BE]" : "text-urban-green font-semibold"
                }`}
              >
                Lifecycle Governance
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mandatory Disclosure Strip */}
      <div
        className={`px-6 sm:px-8 py-4 border-t text-[12px] leading-relaxed ${
          isDark
            ? "border-white/12 bg-[#051833] text-white/65"
            : "border-border-grey bg-light-grey/70 text-graphite"
        }`}
      >
        <strong className={isDark ? "text-white/90" : "text-navy"}>
          Structuring &amp; commercial disclosure:
        </strong>{" "}
        Every project&apos;s capital contribution structure, benefit allocation,
        and statutory approvals are project-specific. Advertising, retail, and
        sponsorship rights are never automatic and must be separately approved
        by relevant authorities; commercial income is not guaranteed to fully
        self-finance operations.
      </div>
    </div>
  );
}

/**
 * Streamlined homepage financial-stage & 3-step shared-infrastructure summary
 * (Section 3 of refined homepage): clearly separates Initial Capital from
 * Long-Term Operations in one immediately scannable visual.
 */
export function SharedInfrastructureSimpleModel() {
  const steps = [
    {
      step: "Step 1",
      title: "Identify Beneficiaries",
      detail:
        "Identify nearby residential and commercial developments that could benefit from the same metro connection.",
    },
    {
      step: "Step 2",
      title: "Structure Participation",
      detail:
        "Bring interested property owners together and develop project-specific capital contribution arrangements based on their respective benefits and requirements.",
    },
    {
      step: "Step 3",
      title: "Develop and Manage",
      detail:
        "Coordinate infrastructure planning, approvals, delivery and long-term operating arrangements.",
    },
  ];

  return (
    <div className="bg-white border border-border-grey">
      {/* Part A: How Shared Infrastructure Works (3 concise steps) */}
      <div className="p-6 sm:p-8 lg:p-10 space-y-6 border-b border-border-grey">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-infra-blue font-semibold">
              Collaborative Development Process
            </p>
            <h3 className="mt-1.5 font-heading text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-navy">
              How Shared Infrastructure Works
            </h3>
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-steel-grey">
            Multi-Beneficiary Structuring
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-2">
          {steps.map((s) => (
            <div
              key={s.step}
              className="border-t-2 border-t-navy pt-4 space-y-2"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-energy-orange">
                {s.step}
              </span>
              <h4 className="font-heading text-[20px] font-bold text-navy leading-snug">
                {s.title}
              </h4>
              <p className="text-[14.5px] leading-[1.65] text-graphite">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Three Explicit Roles & Two Separate Financial Stages */}
      <div className="p-6 sm:p-8 lg:p-10 bg-light-grey/50 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy font-semibold">
            Capital, Coordination &amp; Long-Term Operations
          </p>
          <span className="font-mono text-[10.5px] text-steel-grey">
            Initial development capital and recurring operations are structured separately
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 1: Initial Capital */}
          <div className="bg-white border border-border-grey border-t-3 border-t-navy p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-navy">
                01 &middot; Initial Development
              </span>
              <h4 className="font-heading text-[20px] font-bold text-navy">
                Initial Capital
              </h4>
              <p className="text-[14px] leading-[1.62] text-graphite">
                Participating developers and property owners contribute towards
                agreed shared infrastructure costs.
              </p>
            </div>
            <div className="pt-3 border-t border-border-grey flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-navy">
              <span className="bg-light-grey border border-border-grey px-2 py-1 font-semibold">
                Participating owners
              </span>
              <span className="text-energy-orange font-bold" aria-hidden="true">
                &rarr;
              </span>
              <span className="bg-navy text-white px-2 py-1 font-semibold">
                Shared build
              </span>
            </div>
          </div>

          {/* 2: VYOMWAY Coordination */}
          <div className="bg-navy text-white border border-navy p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8CD9BE]">
                02 &middot; Development &amp; Management
              </span>
              <h4 className="font-heading text-[20px] font-bold text-white">
                VYOMWAY
              </h4>
              <p className="text-[14px] leading-[1.62] text-white/82">
                Coordinates opportunity identification, project structuring,
                engineering, delivery arrangements and operating frameworks.
              </p>
            </div>
            <p className="pt-3 border-t border-white/15 font-mono text-[10.5px] text-[#79C4EC]">
              Technical, commercial &amp; statutory alignment
            </p>
          </div>

          {/* 3: Long-Term Operations */}
          <div className="bg-white border border-border-grey border-t-3 border-t-urban-green p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-urban-green">
                03 &middot; Recurring Lifecycle Care
              </span>
              <h4 className="font-heading text-[20px] font-bold text-navy">
                Long-Term Operations
              </h4>
              <p className="text-[14px] leading-[1.62] text-graphite">
                Contracted maintenance contributions, supplemented where
                permitted by advertising and retail revenues, may support
                ongoing operations.
              </p>
            </div>
            <div className="pt-3 border-t border-border-grey flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-navy">
              <span className="bg-light-grey border border-border-grey px-2 py-1 font-semibold">
                Maintenance base
              </span>
              <span className="text-infra-blue font-bold">+</span>
              <span className="border border-dashed border-infra-blue/60 px-2 py-1">
                Permitted commercial
              </span>
              <span className="text-urban-green font-bold" aria-hidden="true">
                &rarr;
              </span>
              <span className="bg-urban-green text-white px-2 py-1 font-semibold">
                Operations
              </span>
            </div>
          </div>
        </div>

        <p className="text-[12px] leading-relaxed text-graphite">
          <strong className="text-navy">Proposed operating framework:</strong>{" "}
          Commercial permissions, advertising rights, and retail revenues are
          not automatic or guaranteed. VYOMWAY does not claim existing
          concessions, statutory commercial permissions, or executed operating
          agreements.
        </p>
      </div>
    </div>
  );
}

/**
 * Compact editable financial relationship diagram for Section 6
 * ("Built to Connect. Planned to Sustain.") clearly distinguishing Initial
 * Development from Annual Operations.
 */
export function CommercialOperationsSupportDiagram({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";

  return (
    <div
      className={`border p-6 sm:p-8 space-y-6 ${
        isDark
          ? "border-white/15 bg-navy-dark text-white"
          : "border-border-grey bg-white text-navy"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
            isDark ? "text-[#79C4EC]" : "text-infra-blue"
          }`}
        >
          Financial Structure &middot; Development vs. Annual Operations
        </p>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
            isDark ? "text-white/60" : "text-steel-grey"
          }`}
        >
          Commercial income is supplementary &amp; subject to permissions
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Initial Development */}
        <div
          className={`lg:col-span-5 border p-5 flex flex-col justify-between gap-4 ${
            isDark
              ? "border-white/15 bg-white/[0.04]"
              : "border-border-grey bg-light-grey/60"
          }`}
        >
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-energy-orange">
            Initial Development
          </span>
          <div className="space-y-3">
            <div
              className={`px-4 py-3 border text-center ${
                isDark
                  ? "border-white/20 bg-[#082B55]"
                  : "border-navy/25 bg-white"
              }`}
            >
              <p className="font-heading text-[16px] font-bold">
                Developer contributions
              </p>
            </div>
            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="h-4 w-4 text-energy-orange" />
            </div>
            <div
              className={`px-4 py-3 text-center ${
                isDark ? "bg-white text-navy" : "bg-navy text-white"
              }`}
            >
              <p className="font-heading text-[16px] font-bold">
                Shared infrastructure development
              </p>
            </div>
          </div>
        </div>

        {/* Annual Operations */}
        <div
          className={`lg:col-span-7 border p-5 flex flex-col justify-between gap-4 ${
            isDark
              ? "border-[#8CD9BE]/30 bg-white/[0.03]"
              : "border-urban-green/30 bg-urban-green-soft/35"
          }`}
        >
          <span
            className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
              isDark ? "text-[#8CD9BE]" : "text-urban-green"
            }`}
          >
            Annual Operations
          </span>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center">
              <div
                className={`sm:col-span-3 px-3 py-3 border text-center ${
                  isDark
                    ? "border-white/20 bg-[#082B55]"
                    : "border-navy/25 bg-white"
                }`}
              >
                <p className="font-heading text-[13.5px] font-bold leading-snug">
                  Contracted maintenance contributions
                </p>
              </div>
              <div className="sm:col-span-1 text-center font-heading text-[20px] font-bold text-[#79C4EC]">
                +
              </div>
              <div
                className={`sm:col-span-3 px-3 py-3 border border-dashed text-center ${
                  isDark
                    ? "border-[#79C4EC]/50 bg-[#082B55]/60"
                    : "border-infra-blue/50 bg-white"
                }`}
              >
                <p className="font-heading text-[13.5px] font-bold leading-snug">
                  Permitted advertising income
                </p>
              </div>
              <div className="sm:col-span-1 text-center font-heading text-[20px] font-bold text-[#79C4EC]">
                +
              </div>
              <div
                className={`sm:col-span-3 px-3 py-3 border border-dashed text-center ${
                  isDark
                    ? "border-[#79C4EC]/50 bg-[#082B55]/60"
                    : "border-infra-blue/50 bg-white"
                }`}
              >
                <p className="font-heading text-[13.5px] font-bold leading-snug">
                  Permitted retail income
                </p>
              </div>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown
                className={`h-4 w-4 ${
                  isDark ? "text-[#8CD9BE]" : "text-urban-green"
                }`}
              />
            </div>

            <div className="bg-urban-green text-white px-5 py-3.5 text-center">
              <p className="font-heading text-[17px] font-bold">
                Infrastructure operations and maintenance
              </p>
            </div>
          </div>
        </div>
      </div>

      <p
        className={`text-[12.5px] leading-relaxed ${
          isDark ? "text-white/68" : "text-graphite"
        }`}
      >
        Commercial permissions for advertising and retail must be secured
        separately under applicable regulations and are not automatic.
        Commercial revenue is supplementary, is not guaranteed to cover all
        annual operating expenses, and VYOMWAY does not claim existing
        concessions or operating agreements.
      </p>
    </div>
  );
}

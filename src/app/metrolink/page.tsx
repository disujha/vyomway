import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  HardHat,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MetroLinkInteractiveExperience } from "@/components/metrolink/MetroLinkInteractiveExperience";
import { TechnicalDrawingsViewer } from "@/components/metrolink/TechnicalDrawingsViewer";
import { ChallengeComparison } from "@/components/metrolink/ChallengeComparison";
import { AccessibleJourneyDiagram } from "@/components/metrolink/AccessibleJourneyDiagram";
import { MetroInterfaceDiagram } from "@/components/metrolink/MetroInterfaceDiagram";
import { MaterialScheduleSection } from "@/components/metrolink/MaterialScheduleSection";
import { VyomwayInsightDashboard } from "@/components/metrolink/VyomwayInsightDashboard";
import { FabricationSequenceDiagram } from "@/components/metrolink/FabricationSequenceDiagram";
import { ImplementationWorkflow } from "@/components/metrolink/ImplementationWorkflow";
import { EngineeringDocumentCentre } from "@/components/metrolink/EngineeringDocumentCentre";
import { DownloadableResources } from "@/components/DownloadableResources";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute:
      "VYOMWAY MetroLink | Interactive 3D Engineering & Modular Pedestrian Skywalk",
  },
  description:
    "Explore VYOMWAY MetroLink ML-01 in interactive 3D — inspect modular structural assemblies, technical CAD drawings, structural span alternatives, preliminary materials, station interfaces, and project delivery workflow.",
  keywords: [
    "VYOMWAY MetroLink",
    "Metro connectivity infrastructure",
    "Pedestrian skywalk design",
    "Metro station direct connectivity",
    "Foot over bridge engineering",
    "Elevated pedestrian bridges",
    "Covered pedestrian walkways",
    "Urban pedestrian infrastructure",
    "Modular steel skywalk",
  ],
  alternates: {
    canonical: "/metrolink",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_CONFIG.url}/metrolink`,
    siteName: `${SITE_CONFIG.brand} — ${SITE_CONFIG.descriptor}`,
    title:
      "VYOMWAY MetroLink | Interactive 3D Engineering & Modular Pedestrian Skywalk",
    description:
      "Explore VYOMWAY MetroLink ML-01 — an interactive 3D architectural and preliminary engineering showcase for modular elevated pedestrian connectivity.",
    images: [
      {
        url: "/images/metrolink/og-metrolink.jpg",
        width: 1200,
        height: 630,
        alt: "VYOMWAY MetroLink ML-01 — Modular elevated covered pedestrian skywalk connecting a contemporary Mumbai Metro station to a commercial development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "VYOMWAY MetroLink | Interactive 3D Engineering & Modular Pedestrian Skywalk",
    description:
      "Explore VYOMWAY MetroLink ML-01 in interactive 3D — modular structural assemblies, CAD technical drawings, material schedule, and project workflow.",
    images: ["/images/metrolink/og-metrolink.jpg"],
  },
};

const QUICK_JUMP_LINKS = [
  { href: "#interactive-3d-experience", label: "3D Model Viewer" },
  { href: "#design-configurator", label: "Configurator" },
  { href: "#structural-alternatives", label: "Span Options" },
  { href: "#technical-drawings", label: "CAD Drawings" },
  { href: "#commercial-planning", label: "Commercial Planning" },
  { href: "#vyomway-insight", label: "Lifecycle & Insight" },
  { href: "#material-schedule", label: "Materials" },
  { href: "#implementation-workflow", label: "Workflow" },
  { href: "#document-centre", label: "Documents" },
];

const ARCHITECTURAL_ELEMENTS = [
  {
    code: "01",
    title: "Signature Canopy",
    detail:
      "Lightweight curved roof, integrated rainwater drainage and daylighting.",
    imageSrc: "/images/metrolink/canopy-detail.webp",
    imageAlt:
      "Close-up architectural view of the VYOMWAY MetroLink curved standing-seam aluminium roof canopy, tapered dark steel ribs, perimeter rainwater gutter, and translucent daylighting strip",
    caption: "Curved canopy profile & concealed drainage",
  },
  {
    code: "02",
    title: "Responsive Facade",
    detail:
      "Perforated aluminium screens, selective glazing and natural ventilation.",
    imageSrc: "/images/metrolink/facade-detail.webp",
    imageAlt:
      "Close-up architectural detail of precision-perforated silver-grey anodized aluminium facade screens with selective clear laminated glass panels and stainless-steel fasteners",
    caption: "Perforated sun-shading & natural airflow",
  },
  {
    code: "03",
    title: "Integrated Lighting",
    detail:
      "Architectural LED lighting, safe pedestrian visibility and understated night identity.",
    imageSrc: "/images/metrolink/night-render.webp",
    imageAlt:
      "Evening architectural view of VYOMWAY MetroLink with warm continuous linear LED illumination glowing softly along the curved bridge soffit and perforated facade",
    caption: "Warm linear soffit lighting & evening legibility",
  },
];

const MUMBAI_CONDITIONS = [
  {
    letter: "A",
    title: "MONSOON READY",
    imageSrc: "/images/metrolink/monsoon-performance.webp",
    imageAlt:
      "Elevated covered pedestrian skywalk operating in heavy Mumbai monsoon rainfall with continuous roof shelter and protected walkway interior",
    features: [
      "Continuous weather-protected canopy",
      "Proper roof drainage",
      "Covered entrances",
      "Anti-skid walking surface",
      "Controlled water runoff",
    ],
  },
  {
    letter: "B",
    title: "COASTAL DURABILITY",
    imageSrc: "/images/metrolink/coastal-durability.webp",
    imageAlt:
      "Close-up engineering view of protective-coated structural steel bridge girders, bolted splice plates, corrosion-resistant fasteners, and elastomeric bearing seat",
    features: [
      "Hot-dip galvanizing where appropriate",
      "Compatible protective coating systems",
      "Corrosion-resistant fasteners",
      "Accessible inspection points",
      "Replaceable external panels",
    ],
  },
  {
    letter: "C",
    title: "NATURAL VENTILATION",
    imageSrc: "/images/metrolink/interior-perspective.webp",
    imageAlt:
      "Airy daylight-filled interior perspective of VYOMWAY MetroLink showing open-sided perforated aluminium facade panels, selective clear glazing, and cross-ventilated corridor",
    features: [
      "Open-sided architecture",
      "Daylight penetration",
      "Reduced heat accumulation",
      "Selective glazing",
    ],
  },
  {
    letter: "D",
    title: "PEDESTRIAN COMFORT",
    imageSrc: "/images/metrolink/pedestrian-comfort.webp",
    imageAlt:
      "Senior citizens, a parent with a child, office commuters, and a wheelchair user walking comfortably along the wide, sunlit MetroLink deck with tactile paving and stainless handrails",
    features: [
      "Accessible walking width",
      "Safe handrails",
      "Tactile pathways",
      "Weather protection",
      "Integrated lighting",
    ],
  },
];

const VERTICAL_ACCESS_MODULES = [
  {
    code: "01",
    title: "Passenger Lift",
    badge: "Core Provision",
    summary:
      "Glazed panoramic vertical lift core with weather-protected street landings, supporting wheelchair users, senior citizens, and strollers.",
    imageSrc: "/images/metrolink/vertical-lift.webp",
    imageAlt:
      "Glazed vertical passenger lift shaft framed in structural steel arriving at a shaded barrier-free street plaza beneath an elevated pedestrian bridge",
  },
  {
    code: "02",
    title: "Covered Staircase",
    badge: "Core Provision",
    summary:
      "Sheltered architectural steel staircase with continuous canopy protection, anti-skid step nosings, dual handrails, and intermediate landings.",
    imageSrc: "/images/metrolink/vertical-staircase.webp",
    imageAlt:
      "Covered architectural pedestrian staircase integrated with a glazed lift shaft descending from an elevated Mumbai Metro skywalk to a landscaped public footpath",
  },
  {
    code: "03",
    title: "Escalator",
    badge: "Optional · Demand-Driven",
    summary:
      "Optional weather-protected outdoor-rated escalator module incorporated selectively where sustained peak passenger demand justifies lifecycle O&M.",
    imageSrc: "/images/metrolink/vertical-escalator.webp",
    imageAlt:
      "Weather-protected covered pedestrian escalator module with glass balustrades ascending from a shaded street plaza to an elevated skywalk deck",
  },
];

const ACCESSIBILITY_FEATURES = [
  "Wheelchair accessibility",
  "Tactile navigation",
  "Accessible landings",
  "Handrails",
  "Emergency lighting",
  "CCTV",
  "Clear wayfinding",
];

const METROLINK_MODELS = [
  {
    code: "MODEL A",
    name: "METROLINK DIRECT",
    subtitle: "Direct metro-to-development connection",
    detail:
      "Links an elevated Metro station concourse straight across a carriageway into a commercial tower, business park, or mixed-use podium lobby.",
    imageSrc: "/images/metrolink/model-direct.webp",
    imageAlt:
      "Architectural visualization of MetroLink Direct spanning a single Mumbai arterial carriageway directly from an elevated Metro station concourse into a Grade-A commercial glass podium",
  },
  {
    code: "MODEL B",
    name: "METROLINK URBAN",
    subtitle: "Elevated public pedestrian crossing or neighbourhood skywalk",
    detail:
      "Multi-span public pedestrian infrastructure crossing wide arterial highways with twin street-level lift and covered stair cores serving dense urban precincts.",
    imageSrc: "/images/metrolink/model-urban.webp",
    imageAlt:
      "Architectural visualization of MetroLink Urban, a two-span public elevated pedestrian skywalk crossing a six-lane Mumbai arterial avenue with glazed lift towers and covered staircases",
  },
  {
    code: "MODEL C",
    name: "METROLINK ESTATE",
    subtitle:
      "Elevated connection between multiple commercial or residential development blocks",
    detail:
      "Connects multi-tower townships, IT campuses, and institutional estates cleanly across internal boulevards and landscaped green courtyards.",
    imageSrc: "/images/metrolink/model-estate.webp",
    imageAlt:
      "Architectural visualization of MetroLink Estate linking two modern residential and commercial township towers over a sunlit landscaped green courtyard and rain garden",
  },
];

const ENGINEERING_PILLARS = [
  {
    icon: HardHat,
    code: "01",
    title: "Structural and Geotechnical Engineering",
    detail:
      "Site-specific soil investigation, wind and seismic load analysis, and footbridge structural engineering developed with licensed structural consultants in accordance with applicable Indian engineering standards (such as relevant IRC and IS codes, subject to authority specification).",
  },
  {
    icon: Landmark,
    code: "02",
    title: "Metro and Station Interface Coordination",
    detail:
      "Early interface review with the relevant metro rail operator covering concourse tie-in geometry, structural load isolation, unpaid/paid fare-gate separation, security shutters, and station operational rules.",
  },
  {
    icon: Building2,
    code: "03",
    title: "Municipal and Road Authority Permissions",
    detail:
      "Right-of-way alignment, minimum vertical road clearance compliance, underground utility shifting coordination, tree preservation review, and traffic-police construction staging clearances.",
  },
  {
    icon: ShieldCheck,
    code: "04",
    title: "Fire, Safety and Accessibility",
    detail:
      "Integration of egress widths, non-combustible material selection where required, fire-tender clearance envelopes, emergency illumination, CCTV visibility, and project-specific universal accessibility compliance.",
  },
  {
    icon: FileCheck2,
    code: "05",
    title: "Fabrication Quality and Lifecycle Inspection",
    detail:
      "Factory weld NDT, coating thickness verification, independent proof checking, and structured periodic inspection schedules aligned with a preliminary 50+ year structural design-life aspiration — subject to applicable design standards, material selection, inspection, and maintenance provisions.",
  },
];

export default function MetroLinkPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "VYOMWAY MetroLink",
        item: `${SITE_CONFIG.url}/metrolink`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* =====================================================================
          01 — HERO (DARK, FULL-WIDTH CINEMATIC ARCHITECTURAL RENDER)
      ===================================================================== */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative min-h-[660px] sm:min-h-[740px] lg:min-h-[86vh] max-h-[960px] flex flex-col justify-between">
          <Image
            src="/images/metrolink/hero-exterior.webp"
            alt="Architectural rendering of VYOMWAY MetroLink ML-01 — a modular elevated covered pedestrian skywalk connecting a modern Mumbai Metro station directly to a commercial development"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-gradient-to-b from-[#051D3B]/72 via-[#051D3B]/40 to-[#051D3B]/95"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051D3B]/84 via-[#051D3B]/38 to-transparent"
            aria-hidden="true"
          />

          {/* Top Breadcrumb Bar */}
          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight
                className="h-3.5 w-3.5 text-white/45"
                aria-hidden="true"
              />
              <span className="text-[#8CD9BE] font-medium">
                VYOMWAY MetroLink ML-01
              </span>
            </nav>
          </div>

          {/* Hero Foreground Copy & CTAs */}
          <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-16 pb-12 sm:pb-16 lg:pb-18">
            <div className="max-w-[860px]">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full bg-[#4FB592]"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                  VYOMWAY Engineering Platform &middot; Reference Concept ML-01
                </p>
              </div>

              <h1 className="mt-4 font-heading text-[46px] sm:text-[68px] lg:text-[88px] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
                VYOMWAY MetroLink
              </h1>

              <p className="mt-5 font-heading text-[22px] sm:text-[28px] lg:text-[34px] font-semibold leading-[1.18] tracking-[-0.02em] text-white/95">
                Modular Engineering for Shared Metro Access.
              </p>

              <p className="mt-4 max-w-[660px] text-[16.5px] sm:text-[18.5px] leading-[1.6] text-white/84">
                MetroLink is VYOMWAY&apos;s modular elevated pedestrian
                engineering platform — deployed where site conditions warrant a
                grade-separated connection linking buildings, public streets,
                and metro concourses with lifecycle maintainability built in.
              </p>

              <p className="mt-3 font-mono text-[12px] tracking-[0.06em] text-[#8CD9BE]">
                Engineered for integration. Designed for everyday movement.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#interactive-3d-experience"
                  className="inline-flex items-center gap-2.5 bg-white px-7 py-4 text-[15px] font-semibold text-navy transition-colors duration-200 hover:bg-[#8CD9BE] hover:text-navy-dark"
                >
                  Explore 3D Model (ML-01)
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
                >
                  Discuss a Connectivity Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Bottom Section Jump Nav & Concept Disclosure */}
            <div className="mt-10 pt-5 border-t border-white/18 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {QUICK_JUMP_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 hover:text-[#8CD9BE] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <span className="font-mono text-[10.5px] text-[#FFE0BF] font-semibold">
                Conceptual reference platform. Not a certified, construction-ready or site-specific design.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Conceptual Reference Platform Disclosure Strip */}
      <div className="bg-[#FFF8F1] border-b border-energy-orange/35">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13.5px] text-navy">
          <p>
            <strong>Conceptual reference platform.</strong> Not a certified,
            construction-ready or site-specific design. All monitoring values
            below are sample data and do not imply live monitored assets.
          </p>
          <a
            href="/downloads/VyomWay-MetroLink-ML01-Reference-Overview-v2.0.pdf"
            download
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-navy underline decoration-energy-orange underline-offset-4 hover:text-infra-blue shrink-0"
          >
            Download ML-01 Overview (PDF)
          </a>
        </div>
      </div>

          {/* =====================================================================
          01B — ARCHITECTURAL PERSPECTIVES (EXTERIOR · PEDESTRIAN · AERIAL)
      ===================================================================== */}
      <section className="bg-white py-16 lg:py-20 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                Architectural Perspectives &middot; Station, Street &amp; Corridor Context
              </p>
              <h2 className="mt-2 font-heading text-[28px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.025em] text-navy">
                Three views of an integrated metro-access structure.
              </h2>
            </div>
            <p className="font-mono text-[11px] text-steel-grey shrink-0">
              Concept visualisations &mdash; complementary to the interactive 3D
              model below
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <figure className="border border-border-grey bg-light-grey/40 overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/metrolink/hero-exterior.webp"
                  alt="Overall architectural rendering showing an integrated metro-linked elevated pedestrian structure connecting a metro station to a commercial building"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-infra-blue">
                  01 &middot; Overall Architectural View
                </span>
                <p className="text-[13.5px] text-graphite">
                  Slender curved canopy and modular steel framing spanning cleanly
                  from station concourse to building frontage.
                </p>
              </figcaption>
            </figure>

            <figure className="border border-border-grey bg-light-grey/40 overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/metrolink/interior-perspective.webp"
                  alt="Pedestrian-eye-level architectural rendering showing daylight, natural ventilation, tactile paving, and comfortable commuter movement inside MetroLink"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-urban-green">
                  02 &middot; Pedestrian-Eye-Level Experience
                </span>
                <p className="text-[13.5px] text-graphite">
                  Daylight-filled, cross-ventilated walking deck with tactile
                  paving, monsoon protection, and clear sightlines.
                </p>
              </figcaption>
            </figure>

            <figure className="border border-border-grey bg-light-grey/40 overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/metrolink/aerial-view.webp"
                  alt="Aerial architectural rendering showing the spatial relationship between a metro station, arterial road, surrounding buildings, and elevated pedestrian infrastructure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-energy-orange">
                  03 &middot; Aerial Urban Integration
                </span>
                <p className="text-[13.5px] text-graphite">
                  Spatial relationship uniting the metro station, street-level
                  vertical access cores, and surrounding urban plots.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 & 03 — INTERACTIVE 3D ENGINEERING VIEWER + CONFIGURATOR (LIGHT)
          AND STRUCTURAL ALTERNATIVE COMPARISON OPTION A vs. B (DARK)
      ===================================================================== */}
      <MetroLinkInteractiveExperience />

      {/* =====================================================================
          04 — INTERACTIVE TECHNICAL DRAWINGS (7 CAD SHEETS) (LIGHT)
      ===================================================================== */}
      <section
        id="technical-drawings"
        className="bg-white py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Interactive Technical Drawings &middot; Common ML-01 Design Basis
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Seven Reference Drawings. Zoom, Pan &amp; Inspect.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[16.5px] leading-[1.62] text-graphite">
                  Vector schematic drawings prepared on a shared preliminary
                  reference basis &mdash; covering general arrangement,
                  elevation, cross-section, exploded structure, station and
                  building interfaces, and foundation concepts.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <TechnicalDrawingsViewer />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          05 — THE ARCHITECTURAL IDENTITY (DARK)
      ===================================================================== */}
      <section className="bg-navy-dark text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                  The Architectural Identity
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                  Architecture That Belongs to the City.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[17px] leading-[1.62] text-white/80">
                  MetroLink combines a distinctive architectural language with
                  repeatable construction details, practical materials and
                  maintainable components.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ARCHITECTURAL_ELEMENTS.map((item, idx) => (
              <Reveal key={item.code} delayMs={idx * 60}>
                <figure className="group border border-white/15 bg-navy h-full flex flex-col">
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#051428]">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-4 left-4 bg-[#051D3B]/88 border border-white/15 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8CD9BE]">
                      {item.code}
                    </span>
                  </div>
                  <figcaption className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <h3 className="font-heading text-[24px] font-bold text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-white/78">
                        {item.detail}
                      </p>
                    </div>
                    <p className="pt-3 border-t border-white/10 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/50">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 — THE CONNECTIVITY CHALLENGE (LIGHT)
      ===================================================================== */}
      <section
        id="connectivity-challenge"
        className="bg-white py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                  The Connectivity Challenge
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
                  A Metro Station Is Only as Accessible as Its Last Connection.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:pb-1">
                <p className="text-[16.5px] leading-[1.6] text-graphite">
                  Better connectivity begins with understanding the complete
                  pedestrian journey.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <ChallengeComparison />
          </Reveal>

          <Reveal delayMs={100}>
            <div className="border-l-3 border-navy bg-light-grey px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[14.5px] leading-relaxed text-graphite max-w-4xl">
                <strong className="text-navy">
                  Site-appropriate selection first:
                </strong>{" "}
                Elevated pedestrian infrastructure is evaluated only where
                arterial highways, grade separations, or physical barriers
                genuinely justify it. At-grade footpath improvements, upgraded
                crossings, and covered street-level pedestrian links remain
                valid primary alternatives wherever surface streets can carry
                the walk safely.
              </p>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-infra-blue transition-colors shrink-0"
              >
                Compare all typologies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          07 — DESIGNED FOR MUMBAI (DARK)
      ===================================================================== */}
      <section className="bg-navy text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                  Climate &amp; Coastal Performance
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                  Designed for the Conditions That Define Mumbai.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[17px] leading-[1.62] text-white/80">
                  Climate-responsive design is not an optional feature. It is
                  fundamental to infrastructure that must perform reliably
                  throughout the year.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MUMBAI_CONDITIONS.map((cond, idx) => (
              <Reveal key={cond.letter} delayMs={idx * 55}>
                <article className="border border-white/15 bg-navy-dark h-full flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#051428]">
                    <Image
                      src={cond.imageSrc}
                      alt={cond.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#051D3B] via-[#051D3B]/45 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-baseline gap-3">
                      <span className="font-mono text-[12px] font-bold text-[#8CD9BE] border border-[#8CD9BE]/40 bg-[#051D3B]/80 px-2.5 py-0.5">
                        {cond.letter}
                      </span>
                      <h3 className="font-heading text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-white">
                        {cond.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {cond.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14.5px] text-white/85"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4FB592] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          08 — ACCESSIBILITY AND MOVEMENT (LIGHT)
      ===================================================================== */}
      <section className="bg-light-grey py-20 lg:py-28 border-b border-border-grey">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                  Accessibility and Movement
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Every Journey Should Be Accessible.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <div className="flex flex-wrap gap-2">
                  {ACCESSIBILITY_FEATURES.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 border border-border-grey bg-white px-3 py-1.5 font-mono text-[11px] text-navy"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-urban-green shrink-0"
                        aria-hidden="true"
                      />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {VERTICAL_ACCESS_MODULES.map((mod, idx) => (
              <Reveal key={mod.code} delayMs={idx * 60}>
                <figure className="border border-border-grey bg-white h-full flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <Image
                      src={mod.imageSrc}
                      alt={mod.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-navy/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                      {mod.code} &middot; {mod.badge}
                    </span>
                  </div>
                  <figcaption className="p-6 space-y-2 flex-1">
                    <h3 className="font-heading text-[22px] font-bold text-navy">
                      {mod.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-graphite">
                      {mod.summary}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={80}>
            <AccessibleJourneyDiagram />
          </Reveal>

          <p className="font-mono text-[11.5px] leading-relaxed text-steel-grey max-w-4xl">
            Illustrative vertical access arrangement. Actual lift capacities,
            ramp gradients, landing dimensions, escalator warrants, and
            accessibility provisions are project-specific and must be engineered
            to satisfy applicable statutory accessibility codes for each site.
          </p>
        </div>
      </section>

      {/* =====================================================================
          09 — SEAMLESS METRO INTEGRATION (DARK)
      ===================================================================== */}
      <section className="bg-navy-dark text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                  Seamless Metro Integration
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                  More Than a Bridge. A Carefully Engineered Interface.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[17px] leading-[1.62] text-white/80">
                  Every station connection requires coordinated engineering,
                  structural assessment, security planning and approval from the
                  relevant transport operator.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <MetroInterfaceDiagram />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          10 — PRELIMINARY MATERIAL SCHEDULE (LIGHT)
      ===================================================================== */}
      <section
        id="material-schedule"
        className="bg-white py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                  Preliminary Material Schedule
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Materials Selected for Coastal Longevity &amp; Maintainability.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[16.5px] leading-[1.62] text-graphite">
                  A structured overview of proposed structural, roofing, facade,
                  deck, fastener, drainage, and lighting systems &mdash; all
                  subject to final project-specific engineering specification.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <MaterialScheduleSection />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          11 — MODULAR BY DESIGN (DARK)
      ===================================================================== */}
      <section className="bg-navy text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                  Modular by Design
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                  One Engineering Platform. Multiple Urban Applications.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[17px] leading-[1.62] text-white/80">
                  Common engineering principles, configurable architectural
                  elements and site-specific structural design allow MetroLink
                  to adapt to different urban environments.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-10">
            {METROLINK_MODELS.map((model, idx) => (
              <Reveal key={model.code} delayMs={idx * 55}>
                <article className="border border-white/15 bg-navy-dark overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div
                      className={`lg:col-span-8 relative aspect-[16/9] w-full overflow-hidden bg-[#051428] ${
                        idx === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={model.imageSrc}
                        alt={model.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover"
                      />
                    </div>
                    <div
                      className={`lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                        idx === 1
                          ? "lg:order-1 lg:border-r border-white/12"
                          : "lg:border-l border-white/12"
                      }`}
                    >
                      <div className="space-y-3">
                        <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8CD9BE]">
                          {model.code}
                        </span>
                        <h3 className="font-heading text-[28px] sm:text-[32px] font-bold text-white leading-tight">
                          {model.name}
                        </h3>
                        <p className="font-heading text-[17px] font-medium text-white/90 leading-snug">
                          {model.subtitle}
                        </p>
                        <p className="text-[14.5px] leading-[1.68] text-white/75 pt-1">
                          {model.detail}
                        </p>
                      </div>
                      <p className="pt-4 border-t border-white/12 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/50">
                        Proposed configuration &middot; Site-specific design
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          11B — COMMERCIAL INFRASTRUCTURE PLANNING (WHITE)
      ===================================================================== */}
      <section
        id="commercial-planning"
        className="bg-white py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Commercial Infrastructure Planning &middot; Engineering &amp; O&amp;M Alignment
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Engineering That Accounts for Permitted Commercial Interfaces.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[16.5px] leading-[1.62] text-graphite">
                  Where separately permitted by relevant authorities, discreet
                  advertising surfaces and compact landing retail zones are
                  planned into the architectural envelope early — never bolted
                  onto pedestrian walkways after construction.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal delayMs={50}>
              <figure className="border border-border-grey bg-light-grey/40 overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/vw-commercial-advertising.webp"
                    alt="Concept visualisation of recessed architectural advertising panels and a clean vertical digital display integrated into an elevated metro walkway"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    Concept visualisation &middot; Integrated media bay
                  </span>
                </div>
                <figcaption className="p-6 space-y-2 flex-1">
                  <h3 className="font-heading text-[22px] font-bold text-navy">
                    Structural &amp; Electrical Readiness for Urban Media
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-graphite">
                    Recessed panel mounts, concealed power/data conduits, and
                    wind-load allowances protect walkway width, sightlines, and
                    daylighting while avoiding post-handover retrofits.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delayMs={85}>
              <figure className="border border-border-grey bg-light-grey/40 overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/integrated-access-terminal.webp"
                    alt="Concept visualisation of a spacious covered metro landing interface separating primary pedestrian movement from perimeter convenience retail zones"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#051D3B]/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                    Concept visualisation &middot; Landing interface zoning
                  </span>
                </div>
                <figcaption className="p-6 space-y-2 flex-1">
                  <h3 className="font-heading text-[22px] font-bold text-navy">
                    Safety-First Circulation &amp; Retail Zoning
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-graphite">
                    Any proposed retail kiosk is strictly confined to widened
                    landings or private building interfaces — preserving full
                    fire-egress widths, barrier-free accessible routes, and
                    unobstructed peak commuter flow.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border-grey pt-8 text-[14px]">
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy">
                01 &middot; Passenger Flow &amp; Safety First
              </p>
              <p className="text-graphite leading-relaxed">
                Emergency exits, lift approaches, tactile strips, and peak
                directional walkways remain strictly clear of commercial
                fixtures.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-infra-blue">
                02 &middot; Regulatory &amp; Policy Compliance
              </p>
              <p className="text-graphite leading-relaxed">
                Advertising and retail rights depend on separate municipal and
                metro-agency permissions and are never assumed automatically.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-urban-green">
                03 &middot; Linked to Lifecycle Upkeep
              </p>
              <p className="text-graphite leading-relaxed">
                Where approved, supplementary commercial revenue is structured
                alongside contracted owner contributions to support long-term
                operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12 — LIFECYCLE AND OPERATIONS: VYOMWAY INSIGHT (LIGHT)
      ===================================================================== */}
      <section
        id="vyomway-insight"
        className="bg-light-grey py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                  Lifecycle &amp; Operations &middot; VYOMWAY INSIGHT
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Infrastructure That Can Be Monitored Throughout Its Life.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[16.5px] leading-[1.62] text-graphite">
                  Connecting structural engineering, commercial planning, and
                  long-term asset care — bringing structural condition
                  monitoring, footfall analytics, lift availability, lighting,
                  drainage, maintenance inspections, and operational reporting
                  into one disciplined lifecycle view.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={50}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-border-grey p-5 sm:p-6">
              <div className="lg:col-span-5 relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/vw-operations-monitoring.webp"
                  alt="Infrastructure operations engineers monitoring pedestrian walkway status maps, lift uptime, lighting, and inspection logs in a contemporary studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-urban-green font-semibold">
                  Engineering &rarr; Commercial Planning &rarr; Managed Operations
                </span>
                <h3 className="font-heading text-[24px] font-bold text-navy leading-snug">
                  Operations Designed Into the Structure From Day One
                </h3>
                <p className="text-[15px] leading-relaxed text-graphite">
                  Every structural inspection hatch, sensor conduit, lift
                  telemetry contact, and concealed drainage cleanout on ML-01 is
                  coordinated so ongoing maintenance remains predictable,
                  auditable, and transparent to participating property owners
                  and authorities.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <VyomwayInsightDashboard />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          13 — ENGINEERING AND APPROVALS (DARK)
      ===================================================================== */}
      <section className="bg-navy-dark text-white py-20 lg:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-14">
          <Reveal>
            <div className="max-w-[880px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8CD9BE]">
                Engineering Governance &amp; Statutory Pathway
              </p>
              <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                Designed Around Real-World Engineering and Approval
                Requirements.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ENGINEERING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.code} delayMs={idx * 45}>
                  <div className="h-full border border-white/15 bg-navy/85 p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11.5px] font-semibold text-[#8CD9BE]">
                          {pillar.code}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#79C4EC]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-heading text-[19px] font-bold leading-snug text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.65] text-white/75">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={80}>
            <div className="border-l-4 border-[#4FB592] bg-navy p-6 sm:p-8 space-y-3">
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-white">
                All dimensions, structural configurations, materials and
                construction methods are subject to detailed site
                investigations, engineering design, independent checking and
                applicable statutory approvals.
              </p>
              <p className="font-mono text-[11.5px] leading-relaxed text-white/60">
                VYOMWAY MetroLink is a proposed architectural and engineering
                reference concept developed by {SITE_CONFIG.brand} (
                {SITE_CONFIG.parentCompany}). VYOMWAY does not claim or hold
                approval, certification, partnership, or endorsement from MMRDA,
                MMMOCL, MMRC, BMC, or any metro rail or municipal authority.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          14 — MODULAR FABRICATION & 8-STEP PROJECT IMPLEMENTATION WORKFLOW (LIGHT)
      ===================================================================== */}
      <section
        id="implementation-workflow"
        className="bg-white py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16">
          {/* 8-Step Implementation Workflow */}
          <div className="space-y-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-urban-green font-semibold">
                    Project Implementation Workflow &middot; Feasibility to Handover
                  </p>
                  <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                    How a Real Connectivity Project Proceeds.
                  </h2>
                </div>
                <div className="lg:col-span-5 lg:pb-1">
                  <p className="text-[16.5px] leading-[1.62] text-graphite">
                    Eight structured stages clearly separating VYOMWAY&apos;s
                    project-development coordination from work requiring
                    licensed consultants, appointed EPC contractors, and
                    statutory authorities.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <ImplementationWorkflow />
            </Reveal>
          </div>

          {/* Modular Fabrication & Crane-Assisted Delivery */}
          <div className="pt-12 border-t border-border-grey space-y-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                    Modular Fabrication and Delivery
                  </p>
                  <h3 className="mt-3 font-heading text-[30px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                    Designed for Fabrication. Planned for Efficient Installation.
                  </h3>
                </div>
                <div className="lg:col-span-5 lg:pb-1">
                  <p className="text-[16px] leading-[1.62] text-graphite">
                    Where site conditions permit, factory fabrication and bolted
                    modular assemblies can help improve quality control and
                    reduce on-site construction activity.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={65}>
              <FabricationSequenceDiagram />
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          15 — ENGINEERING DOCUMENT CENTRE (LIGHT-GREY)
      ===================================================================== */}
      <section
        id="document-centre"
        className="bg-light-grey py-20 lg:py-28 scroll-mt-20 border-b border-border-grey"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue font-semibold">
                  Engineering Document Centre &middot; ML-01 Technical Register
                </p>
                <h2 className="mt-4 font-heading text-[36px] sm:text-[50px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-navy">
                  Transparent Technical Documentation.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="text-[16.5px] leading-[1.62] text-graphite">
                  Inspect published concept briefs with explicit design
                  assumptions and see which detailed engineering dossiers are
                  prepared once a specific site enters feasibility.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <EngineeringDocumentCentre />
          </Reveal>

          <div className="pt-8 border-t border-border-grey">
            <DownloadableResources
              variant="light"
              filterIds={["metrolink-reference-overview"]}
              heading="Downloadable MetroLink ML-01 Overview"
              subheading="Print-ready versioned summary of the conceptual MetroLink ML-01 reference platform."
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          16 — FINAL CALL TO ACTION (DRAMATIC FULL-WIDTH EVENING RENDER)
      ===================================================================== */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="relative py-28 sm:py-36 lg:py-44">
          <Image
            src="/images/metrolink/night-render.webp"
            alt="Evening architectural rendering of VYOMWAY MetroLink illuminated with warm recessed lighting connecting a Mumbai Metro station to a contemporary commercial development"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#051D3B]/74"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#051D3B]/92 via-transparent to-[#051D3B]/55"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-[820px] space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CD9BE]">
                Project Feasibility &amp; Technical Discussions
              </p>
              <h2 className="font-heading text-[42px] sm:text-[62px] lg:text-[76px] font-extrabold leading-[1.0] tracking-[-0.035em] text-white">
                Let&apos;s Build Better Connections.
              </h2>
              <p className="text-[18px] sm:text-[20px] leading-[1.6] text-white/86 max-w-[660px]">
                Have a development, metro station or urban corridor that needs
                better pedestrian connectivity? Let&apos;s explore the
                engineering and implementation possibilities together.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-energy-orange px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#DC6F12]"
                >
                  Discuss a MetroLink Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2.5 border border-white/50 bg-[#051D3B]/45 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  Explore All Connectivity Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

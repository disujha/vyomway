"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ClipboardCheck,
  CloudRain,
  Lightbulb,
  Users,
  Wrench,
} from "lucide-react";

type TelemetryTab = "structural" | "operations" | "maintenance";

const HOURLY_FOOTFALL = [
  { hour: "06", pct: 22 },
  { hour: "08", pct: 74 },
  { hour: "09", pct: 95 },
  { hour: "10", pct: 82 },
  { hour: "12", pct: 44 },
  { hour: "14", pct: 38 },
  { hour: "16", pct: 52 },
  { hour: "18", pct: 92 },
  { hour: "19", pct: 88 },
  { hour: "21", pct: 41 },
];

const INSPECTION_HISTORY = [
  {
    date: "Illustrative · Q4",
    scope: "Elastomeric bearing & movement joint visual check",
    status: "Scheduled",
  },
  {
    date: "Illustrative · Q3",
    scope: "Monsoon roof gutter, downpipe & drainage flushing",
    status: "Logged",
  },
  {
    date: "Illustrative · Q2",
    scope: "Protective steel coating & fastener corrosion audit",
    status: "Logged",
  },
  {
    date: "Illustrative · Q1",
    scope: "Lift safety interlock, handrail & emergency lighting test",
    status: "Logged",
  },
];

const ARCHITECTURE_LAYERS = [
  {
    tier: "01",
    label: "FIELD SENSORS",
    detail: "Accelerometers, strain gauges, optical counters, gutter & lift telemetry",
  },
  {
    tier: "02",
    label: "EDGE GATEWAY",
    detail: "Weatherproof industrial enclosure with local buffering & anomaly filtering",
  },
  {
    tier: "03",
    label: "CLOUD PLATFORM",
    detail: "Time-series asset ledger, threshold alerts & inspection document store",
  },
  {
    tier: "04",
    label: "VYOMWAY OPERATIONS DASHBOARD",
    detail: "Preventive maintenance scheduling & asset-owner operational visibility",
  },
];

export function VyomwayInsightDashboard() {
  const [tab, setTab] = useState<TelemetryTab>("structural");

  return (
    <div className="space-y-8">
      {/* Main Grid: Realistic Operations Dashboard UI (Left) + Hardware & Data Flow (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Restrained Infrastructure Operations Console */}
        <div className="lg:col-span-8 bg-[#071B36] text-white border border-navy shadow-[0_18px_42px_rgba(8,43,85,0.12)] overflow-hidden">
          {/* Console Top Status Bar */}
          <div className="px-5 sm:px-6 py-4 bg-[#051428] border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#4FB592]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white">
                VYOMWAY INSIGHT &middot; Asset Operations Interface
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] border border-energy-orange/60 bg-energy-orange/15 px-2.5 py-1 text-[#FFD6AE]">
              Sample Data Only &middot; Proposed Capability (Not Live Monitored Assets)
            </span>
          </div>

          {/* Sub-Navigation Tabs */}
          <div className="px-5 sm:px-6 py-3 border-b border-white/10 flex flex-wrap items-center gap-2 bg-[#081F3D]">
            {(
              [
                { id: "structural", label: "Structural & Footfall" },
                { id: "operations", label: "Lighting, Lift & Drainage" },
                { id: "maintenance", label: "Inspection & Maintenance" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  tab === item.id
                    ? "bg-white text-navy font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/8"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* KPI Summary Strip (Explicitly Labelled Sample Data) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/10 border-b border-white/10 bg-[#071B36]">
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-white/60 font-mono text-[10px] uppercase tracking-[0.1em]">
                <Activity className="h-3.5 w-3.5 text-[#8CD9BE]" aria-hidden="true" />
                Structural Trend
              </div>
              <p className="mt-1.5 font-mono text-[15px] font-semibold text-white">
                Nominal (Sample)
              </p>
              <p className="text-[11px] text-white/55">Illustrative sample data</p>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-white/60 font-mono text-[10px] uppercase tracking-[0.1em]">
                <Lightbulb className="h-3.5 w-3.5 text-[#8CD9BE]" aria-hidden="true" />
                Lighting Availability
              </div>
              <p className="mt-1.5 font-mono text-[15px] font-semibold text-white">
                Zone OK (Sample)
              </p>
              <p className="text-[11px] text-white/55">Illustrative sample data</p>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-white/60 font-mono text-[10px] uppercase tracking-[0.1em]">
                <Users className="h-3.5 w-3.5 text-[#79C4EC]" aria-hidden="true" />
                Lift Status
              </div>
              <p className="mt-1.5 font-mono text-[15px] font-semibold text-white">
                In Service (Sample)
              </p>
              <p className="text-[11px] text-white/55">Illustrative sample data</p>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-white/60 font-mono text-[10px] uppercase tracking-[0.1em]">
                <CloudRain className="h-3.5 w-3.5 text-[#79C4EC]" aria-hidden="true" />
                Drainage Alerts
              </div>
              <p className="mt-1.5 font-mono text-[15px] font-semibold text-white">
                Clear Flow (Sample)
              </p>
              <p className="text-[11px] text-white/55">Illustrative sample data</p>
            </div>
          </div>

          {/* Dynamic Tab Body */}
          <div className="p-5 sm:p-6 space-y-6">
            {tab === "structural" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Structural Movement & Vibration Trend Chart */}
                <div className="border border-white/12 bg-[#051428] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8CD9BE]">
                      Structural Movement &amp; Vibration Trends
                    </span>
                    <span className="font-mono text-[10px] text-white/50">
                      Illustrative Envelope
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 320 130"
                    role="img"
                    aria-label="Illustrative structural vibration and thermal movement trend curve within normal operating threshold"
                    className="w-full h-auto"
                  >
                    {/* Upper/Lower Nominal Envelope */}
                    <rect
                      x="10"
                      y="28"
                      width="300"
                      height="68"
                      fill="#1E6B52"
                      fillOpacity="0.14"
                    />
                    <line
                      x1="10"
                      y1="28"
                      x2="310"
                      y2="28"
                      stroke="#4FB592"
                      strokeWidth="0.9"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="10"
                      y1="96"
                      x2="310"
                      y2="96"
                      stroke="#4FB592"
                      strokeWidth="0.9"
                      strokeDasharray="4 3"
                    />
                    {/* Midline */}
                    <line
                      x1="10"
                      y1="62"
                      x2="310"
                      y2="62"
                      stroke="#FFFFFF"
                      strokeOpacity="0.12"
                      strokeWidth="0.8"
                    />
                    {/* Trend Curve 1: Thermal Joint Displacement */}
                    <polyline
                      fill="none"
                      stroke="#79C4EC"
                      strokeWidth="2"
                      points="14,72 48,66 84,58 122,49 160,44 198,48 236,56 272,64 306,69"
                    />
                    {/* Trend Curve 2: Peak Pedestrian Deck Vibration */}
                    <polyline
                      fill="none"
                      stroke="#8CD9BE"
                      strokeWidth="1.8"
                      points="14,82 48,74 84,54 122,68 160,72 198,66 236,50 272,58 306,79"
                    />
                    <text
                      x="14"
                      y="21"
                      fontSize="8.5"
                      fontFamily="var(--font-mono), monospace"
                      fill="#8CD9BE"
                    >
                      NOMINAL DESIGN ENVELOPE
                    </text>
                    <text
                      x="14"
                      y="118"
                      fontSize="8.5"
                      fontFamily="var(--font-mono), monospace"
                      fill="#94A3B8"
                    >
                      00:00 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 08:00 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 16:00 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 23:59
                    </text>
                  </svg>
                  <p className="text-[12px] text-white/65 leading-relaxed">
                    Tracks diurnal thermal expansion at movement joints and
                    peak-hour deck vibration patterns to flag abnormal drift for
                    engineering review.
                  </p>
                </div>

                {/* Footfall Analytics */}
                <div className="border border-white/12 bg-[#051428] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#79C4EC]">
                      Footfall Analytics (Anonymised)
                    </span>
                    <span className="font-mono text-[10px] text-white/50">
                      Hourly Flow Profile
                    </span>
                  </div>
                  <div className="h-[130px] flex items-end justify-between gap-1.5 pt-4 pb-1 px-1">
                    {HOURLY_FOOTFALL.map((bar) => (
                      <div
                        key={bar.hour}
                        className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                      >
                        <div
                          className={`w-full transition-all ${
                            bar.pct >= 80 ? "bg-[#79C4EC]" : "bg-[#2C598A]"
                          }`}
                          style={{ height: `${bar.pct}%` }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[9px] text-white/55">
                          {bar.hour}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[12px] text-white/65 leading-relaxed">
                    Privacy-preserving overhead optical counting informs
                    housekeeping schedules, lighting dimming, and vertical
                    access demand planning.
                  </p>
                </div>
              </div>
            )}

            {tab === "operations" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-white/12 bg-[#051428] p-4 space-y-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8CD9BE]">
                    Lighting Availability
                  </span>
                  <p className="text-[13.5px] text-white/85 font-medium">
                    Circuit-level LED health &amp; emergency backup readiness
                  </p>
                  <p className="text-[12px] text-white/60 leading-relaxed">
                    Monitors luminaire drivers across canopy bays, landings, and
                    staircases so dark zones are flagged immediately.
                  </p>
                </div>
                <div className="border border-white/12 bg-[#051428] p-4 space-y-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#79C4EC]">
                    Lift Status
                  </span>
                  <p className="text-[13.5px] text-white/85 font-medium">
                    Uptime alerts, trip counters &amp; AMC response tracking
                  </p>
                  <p className="text-[12px] text-white/60 leading-relaxed">
                    Interfaces with elevator controller dry contacts to notify
                    facility teams promptly of any service interruption.
                  </p>
                </div>
                <div className="border border-white/12 bg-[#051428] p-4 space-y-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8CD9BE]">
                    Drainage Alerts
                  </span>
                  <p className="text-[13.5px] text-white/85 font-medium">
                    Monsoon gutter blockage &amp; downpipe overflow sensors
                  </p>
                  <p className="text-[12px] text-white/60 leading-relaxed">
                    Early high-water level detection inside perimeter roof
                    gutters supports rapid pre-storm clearing.
                  </p>
                </div>
              </div>
            )}

            {tab === "maintenance" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8CD9BE] inline-flex items-center gap-2">
                    <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Asset Inspection History &amp; Maintenance Records
                  </span>
                  <span className="font-mono text-[10px] text-white/55 inline-flex items-center gap-1.5">
                    <Wrench className="h-3 w-3" aria-hidden="true" />
                    Illustrative Lifecycle Log
                  </span>
                </div>
                <div className="border border-white/12 divide-y divide-white/10 bg-[#051428]">
                  {INSPECTION_HISTORY.map((row) => (
                    <div
                      key={row.scope}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13px]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-[#79C4EC] shrink-0">
                          {row.date}
                        </span>
                        <span className="text-white/90">{row.scope}</span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border border-white/20 text-[#8CD9BE]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Field Hardware Visual + 4-Tier Architecture Flow */}
        <div className="lg:col-span-4 space-y-5">
          <figure className="border border-border-grey bg-white overflow-hidden">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/metrolink/smart-monitoring.webp"
                alt="Discreet IP67 weatherproof structural health sensor module mounted neatly on a dark steel bridge girder alongside recessed LED lighting, dome CCTV, and overhead pedestrian counter"
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 font-mono text-[10.5px] text-steel-grey border-t border-border-grey">
              Proposed field instrumentation &mdash; discreet girder-mounted
              telemetry and overhead soffit sensors.
            </figcaption>
          </figure>

          {/* 4-Tier Telemetry Architecture Diagram */}
          <div className="border border-border-grey bg-light-grey/70 p-5 space-y-2.5">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy">
              Proposed Telemetry Architecture
            </p>
            <div className="space-y-1.5">
              {ARCHITECTURE_LAYERS.map((layer, idx) => (
                <div key={layer.tier}>
                  <div className="bg-white border border-border-grey px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-urban-green">
                        {layer.tier}
                      </span>
                      <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-navy">
                        {layer.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-graphite leading-snug">
                      {layer.detail}
                    </p>
                  </div>
                  {idx < ARCHITECTURE_LAYERS.length - 1 && (
                    <div className="flex justify-center py-0.5" aria-hidden="true">
                      <ArrowDown className="h-3.5 w-3.5 text-infra-blue" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Operational Qualification */}
      <div className="border-l-3 border-energy-orange bg-[#FFF8F1] border border-energy-orange/30 px-5 py-4 text-[14px] leading-relaxed text-graphite">
        <strong className="text-navy">Sample data &amp; proposed capability:</strong>{" "}
        All telemetry indicators, charts, and inspection log entries above are{" "}
        <strong className="text-navy">illustrative sample data</strong> showing
        a proposed lifecycle monitoring concept and do not represent live
        monitored infrastructure assets. Digital monitoring complements, and
        never replaces, statutory inspections and professional structural
        assessments.
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowRight, MapPin, Search, TrainFront, Compass } from "lucide-react";
import type {
  PublicCorridor,
  PublicOpportunity,
  PublicStation,
  PublicStationStatus,
} from "@/lib/public-api/schemas";
import {
  ProjectStatusBadge,
  StationStatusBadge,
} from "@/components/public/PublicationPrimitives";
import { MUMBAI_METRO_CORRIDOR_LINES } from "@/lib/public-catalog";

interface MetroAtlasMapProps {
  stations: PublicStation[];
  corridors: PublicCorridor[];
  opportunities: PublicOpportunity[];
  initialCenter?: { lat: number; lng: number };
  initialZoom?: number;
  compact?: boolean;
}

const STATUS_COLORS: Record<PublicStationStatus, string> = {
  Operational: "#082B55",
  "Under construction": "#0879B9",
  Proposed: "#6366F1",
  Planned: "#64748B",
  Unverified: "#64748B",
};

// Default OpenStreetMap raster tiles (overridden by NEXT_PUBLIC_ATLAS_TILE_URL e.g. CARTO Voyager)
const DEFAULT_ATLAS_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors (ODbL 1.0)';
const CARTO_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank" rel="noreferrer">CARTO</a>';

type SelectedEntity =
  | { kind: "station"; item: PublicStation }
  | { kind: "opportunity"; item: PublicOpportunity };

export function MetroAtlasMap({
  stations,
  corridors,
  opportunities,
  initialCenter = { lat: 19.145, lng: 72.885 },
  initialZoom = 11,
  compact = false,
}: MetroAtlasMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const overlayLayerRef = useRef<LeafletNS.LayerGroup | null>(null);

  const [query, setQuery] = useState("");
  const [showMetroNetwork, setShowMetroNetwork] = useState(true);
  const [showExistingConnections, setShowExistingConnections] = useState(true);
  const [showOpportunities, setShowOpportunities] = useState(true);
  const [selected, setSelected] = useState<SelectedEntity | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const visibleStations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stations.filter((s) => {
      if (!q) return true;
      return (
        s.stationName.toLowerCase().includes(q) ||
        s.metroLine.toLowerCase().includes(q) ||
        s.regionName.toLowerCase().includes(q)
      );
    });
  }, [stations, query]);

  const visibleOpportunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (!q) return true;
      return (
        o.title.toLowerCase().includes(q) ||
        o.metroStationName.toLowerCase().includes(q) ||
        o.locationLabel.toLowerCase().includes(q) ||
        o.regionName.toLowerCase().includes(q)
      );
    });
  }, [opportunities, query]);

  const tileUrl =
    process.env.NEXT_PUBLIC_ATLAS_TILE_URL?.trim() || DEFAULT_ATLAS_TILE_URL;
  const isCartoTile = tileUrl.includes("cartocdn.com");

  // Initialize clean 2D Leaflet map
  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [initialCenter.lat, initialCenter.lng],
        zoom: Math.round(initialZoom),
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.control.zoom({ position: "topright" }).addTo(map);

      L.tileLayer(tileUrl, {
        maxZoom: 20,
        attribution: isCartoTile ? CARTO_ATTRIBUTION : OSM_ATTRIBUTION,
      }).addTo(map);

      const overlayGroup = L.layerGroup().addTo(map);

      leafletRef.current = L;
      mapRef.current = map;
      overlayLayerRef.current = overlayGroup;
      setMapReady(true);
    })();

    return () => {
      cancelled = true;
      overlayLayerRef.current?.clearLayers();
      overlayLayerRef.current = null;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      setMapReady(false);
    };
  }, [initialCenter.lat, initialCenter.lng, initialZoom, tileUrl, isCartoTile]);

  // Render corridors, stations, existing links, and opportunities
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const overlayGroup = overlayLayerRef.current;
    if (!L || !map || !overlayGroup || !mapReady) return;

    overlayGroup.clearLayers();

    // 1. Metro Network Corridor Lines
    if (showMetroNetwork) {
      for (const line of MUMBAI_METRO_CORRIDOR_LINES) {
        L.polyline(
          line.coordinates.map((c) => [c.lat, c.lng] as [number, number]),
          {
            color: line.color,
            weight: compact ? 2.5 : 3,
            opacity: line.status === "Operational" ? 0.72 : 0.55,
            dashArray: line.status === "Under construction" ? "6, 6" : undefined,
          }
        )
          .bindTooltip(`${line.name} (${line.status})`)
          .addTo(overlayGroup);
      }

      for (const s of visibleStations) {
        if (s.lineCoordinates && s.lineCoordinates.length >= 2) {
          L.polyline(
            s.lineCoordinates.map((c) => [c.lat, c.lng] as [number, number]),
            {
              color: "#082B55",
              weight: 3,
              opacity: 0.75,
            }
          )
            .bindTooltip(s.metroLine)
            .addTo(overlayGroup);
        }
      }
    }

    // 2. Existing Pedestrian Connections & Approved Concept Routes
    const addRoutePolyline = (
      kind: "existing_pedestrian" | "proposed_preliminary" | "supporting_transit",
      label: string,
      coords: Array<{ lat: number; lng: number }>
    ) => {
      if (coords.length < 2) return;
      if (kind === "existing_pedestrian" && !showExistingConnections) return;
      if (kind === "proposed_preliminary" && !showOpportunities) return;

      const latLngs = coords.map((pt) => [pt.lat, pt.lng] as [number, number]);
      const style: LeafletNS.PolylineOptions =
        kind === "proposed_preliminary"
          ? { color: "#F58220", weight: 4, opacity: 0.95 }
          : kind === "existing_pedestrian"
            ? { color: "#0F766E", weight: 3, dashArray: "6, 6", opacity: 0.9 }
            : { color: "#454B54", weight: 2, dashArray: "4, 4", opacity: 0.65 };

      L.polyline(latLngs, style).bindTooltip(label).addTo(overlayGroup);
    };

    for (const c of corridors) {
      for (const r of c.routes) {
        addRoutePolyline(r.kind, r.label, r.coordinates);
      }
    }

    for (const o of visibleOpportunities) {
      for (const r of o.routes) {
        addRoutePolyline(r.kind, r.label, r.coordinates);
      }
    }

    // 3. Metro Station Nodes
    if (showMetroNetwork) {
      for (const st of visibleStations) {
        const isSelected =
          selected?.kind === "station" && selected.item.slug === st.slug;
        const size = isSelected ? 18 : 14;
        const bg = isSelected ? "#F58220" : STATUS_COLORS[st.operationalStatus];

        const icon = L.divIcon({
          className: "vyomway-station-marker",
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:9999px;background:${bg};border:2.5px solid #FFFFFF;box-shadow:0 2px 6px rgba(8,43,85,0.42);cursor:pointer;"></span>`,
        });

        const marker = L.marker([st.location.lat, st.location.lng], {
          icon,
          title: `${st.stationName} (${st.operationalStatus})`,
          alt: `${st.stationName}, ${st.metroLine}`,
        });

        marker.bindTooltip(`${st.stationName} · ${st.operationalStatus}`, {
          direction: "top",
          offset: [0, -8],
        });

        marker.on("click", () => {
          setSelected({ kind: "station", item: st });
          map.flyTo(
            [st.location.lat, st.location.lng],
            Math.max(map.getZoom(), 14),
            { duration: 0.55 }
          );
        });

        marker.addTo(overlayGroup);
      }
    }

    // 4. Published Connectivity Opportunity Markers
    if (showOpportunities) {
      for (const opp of visibleOpportunities) {
        const icon = L.divIcon({
          className: "vyomway-opportunity-marker",
          iconSize: [16, 16],
          iconAnchor: [8, 8],
          html: `<span style="display:block;width:16px;height:16px;transform:rotate(45deg);background:#F58220;border:2px solid #082B55;box-shadow:0 2px 6px rgba(8,43,85,0.45);cursor:pointer;"></span>`,
        });

        const marker = L.marker([opp.location.lat, opp.location.lng], {
          icon,
          title: `Opportunity: ${opp.title}`,
          alt: `Connectivity opportunity: ${opp.title}`,
        });

        marker.bindTooltip(opp.title, { direction: "top", offset: [0, -10] });

        marker.on("click", () => {
          setSelected({ kind: "opportunity", item: opp });
          map.flyTo(
            [opp.location.lat, opp.location.lng],
            Math.max(map.getZoom(), 15),
            { duration: 0.55 }
          );
        });

        marker.addTo(overlayGroup);
      }
    }
  }, [
    mapReady,
    compact,
    showMetroNetwork,
    showExistingConnections,
    showOpportunities,
    visibleStations,
    corridors,
    visibleOpportunities,
    selected,
  ]);

  return (
    <div className="space-y-4">
      {/* Clean Layer Toggles & Search (Full Atlas Mode) */}
      {!compact && (
        <div className="bg-white border border-border-grey p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMetroNetwork((v) => !v)}
              aria-pressed={showMetroNetwork}
              className={`px-3.5 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                showMetroNetwork
                  ? "border-navy bg-navy text-white"
                  : "border-border-grey bg-white text-graphite hover:border-navy/40"
              }`}
            >
              Metro network
            </button>
            <button
              type="button"
              onClick={() => setShowExistingConnections((v) => !v)}
              aria-pressed={showExistingConnections}
              className={`px-3.5 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                showExistingConnections
                  ? "border-navy bg-navy text-white"
                  : "border-border-grey bg-white text-graphite hover:border-navy/40"
              }`}
            >
              Existing connections
            </button>
            <button
              type="button"
              onClick={() => setShowOpportunities((v) => !v)}
              aria-pressed={showOpportunities}
              className={`px-3.5 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                showOpportunities
                  ? "border-energy-orange bg-energy-orange text-white"
                  : "border-border-grey bg-white text-graphite hover:border-navy/40"
              }`}
            >
              Opportunities
            </button>
          </div>

          <div className="relative w-full lg:w-[320px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-graphite/55"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a Mumbai Metro station or area..."
              aria-label="Search Metro stations or opportunities"
              className="w-full border border-border-grey bg-light-grey/50 pl-9 pr-3 py-2 text-[14px] text-navy placeholder:text-graphite/55 focus:border-infra-blue focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive Map Canvas */}
        <div
          className={`${
            compact ? "lg:col-span-12" : "lg:col-span-8"
          } relative border border-border-grey bg-light-grey overflow-hidden`}
        >
          <div
            ref={containerRef}
            className={`w-full z-0 ${isCartoTile ? "" : "atlas-osm-fallback"} ${
              compact
                ? "h-[410px] sm:h-[440px] min-h-[410px]"
                : "h-[460px] sm:h-[540px] lg:h-[600px] min-h-[460px]"
            }`}
            aria-label="Interactive Mumbai Metro Connectivity Atlas"
          />

          {/* Compact Mode Selected Station Micro-Bar */}
          {compact && selected && (
            <div className="border-t border-border-grey bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-infra-blue block">
                  {selected.kind === "station" ? "Selected Station" : "Selected Opportunity"}
                </span>
                <strong className="font-heading text-[15px] text-navy">
                  {selected.kind === "station"
                    ? `${selected.item.stationName} · ${selected.item.metroLine}`
                    : selected.item.title}
                </strong>
              </div>
              <Link
                href={
                  selected.kind === "station"
                    ? `/stations/${selected.item.slug}`
                    : `/opportunities/${selected.item.slug}`
                }
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-energy-orange transition-colors"
              >
                Inspect profile
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Simple Minimal Legend */}
          <div className="border-t border-border-grey bg-white px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-graphite">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-navy inline-block" />
              Station: Operational
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-infra-blue inline-block" />
              Station: Under construction
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#64748B] inline-block" />
              Station: Planned / approved
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rotate-45 bg-energy-orange border border-navy inline-block" />
              Published opportunity
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[2px] w-4 bg-[#0F766E] inline-block" />
              Evidence-verified link
            </span>
          </div>
        </div>

        {/* Clean Station / Opportunity Inspection Panel */}
        {!compact && (
          <aside className="lg:col-span-4 bg-white border border-border-grey p-6 flex flex-col justify-between gap-6">
            {selected ? (
              selected.kind === "station" ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-infra-blue flex items-center gap-1.5">
                        <TrainFront className="h-3.5 w-3.5" aria-hidden="true" />
                        Metro Station
                      </p>
                      <h3 className="mt-1.5 font-heading text-[24px] font-bold leading-[1.15] text-navy">
                        {selected.item.stationName}
                      </h3>
                      <p className="mt-1 text-[13.5px] text-graphite">
                        {selected.item.metroLine}
                      </p>
                    </div>
                    <StationStatusBadge
                      status={selected.item.operationalStatus}
                    />
                  </div>

                  <p className="text-[14.5px] leading-[1.65] text-graphite">
                    {selected.item.surroundingContext}
                  </p>

                  <div className="border-t border-border-grey pt-4 space-y-1.5 text-[13px] text-graphite">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
                        Locality:{" "}
                      </span>
                      <span className="font-medium text-navy">
                        {selected.item.regionName}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite/70">
                        Coordinates:{" "}
                      </span>
                      <span className="font-mono text-[12px] text-navy">
                        {selected.item.location.lat.toFixed(4)}° N,{" "}
                        {selected.item.location.lng.toFixed(4)}° E
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1">
                    <Link
                      href={`/stations/${selected.item.slug}`}
                      className="inline-flex items-center justify-center gap-2 bg-navy px-5 py-3 text-[14px] font-semibold text-white hover:bg-infra-blue transition-colors"
                    >
                      Open Station Study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/developers?station=${encodeURIComponent(selected.item.slug)}&name=${encodeURIComponent(selected.item.stationName)}`}
                      className="inline-flex items-center justify-center border border-navy px-5 py-2.5 text-[13.5px] font-semibold text-navy hover:bg-light-grey transition-colors"
                    >
                      Discuss a Nearby Development
                    </Link>
                    <Link
                      href={`/participate?station=${encodeURIComponent(selected.item.slug)}&title=${encodeURIComponent(selected.item.stationName)}`}
                      className="inline-flex items-center justify-center text-[13px] font-semibold text-infra-blue hover:text-navy pt-1"
                    >
                      Report an access issue here
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-energy-orange flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      Published Opportunity
                    </p>
                    <h3 className="font-heading text-[22px] font-bold leading-[1.2] text-navy">
                      {selected.item.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <ProjectStatusBadge status={selected.item.projectStatus} />
                      <StationStatusBadge status={selected.item.stationStatus} />
                    </div>
                  </div>
                  <p className="text-[14.5px] leading-[1.65] text-graphite">
                    {selected.item.connectivityProblem}
                  </p>
                  <div className="bg-light-grey border border-border-grey p-3.5 text-[13px]">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-infra-blue">
                      Preliminary Concept
                    </div>
                    <div className="font-semibold text-navy mt-0.5">
                      {selected.item.proposedPreliminarySolution.solutionType}
                    </div>
                  </div>
                  <Link
                    href={`/opportunities/${selected.item.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 bg-energy-orange px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#DC6F12] transition-colors"
                  >
                    Explore Opportunity
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )
            ) : (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-infra-blue flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Mumbai Focus Stations
                  </p>
                  <h3 className="mt-1.5 font-heading text-[22px] font-bold text-navy">
                    Select a station to inspect
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-graphite">
                    Choose any tracked Metro station on the map or below to view
                    its locality context, open its station study, or report a
                    pedestrian access problem.
                  </p>
                </div>

                {visibleStations.length > 0 && (
                  <ul className="divide-y divide-border-grey border-y border-border-grey max-h-[300px] overflow-y-auto">
                    {visibleStations.slice(0, 8).map((st) => (
                      <li key={st.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelected({ kind: "station", item: st });
                            mapRef.current?.flyTo(
                              [st.location.lat, st.location.lng],
                              14,
                              { duration: 0.55 }
                            );
                          }}
                          className="w-full py-3 px-2 text-left hover:bg-light-grey transition-colors flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div>
                            <div className="font-heading text-[15px] font-bold text-navy">
                              {st.stationName}
                            </div>
                            <div className="text-[12.5px] text-graphite">
                              {st.regionName} &middot; {st.operationalStatus}
                            </div>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 text-graphite/50 shrink-0"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="border-t border-border-grey pt-4 space-y-2 text-[12px] text-graphite">
              <p className="leading-relaxed">
                Station status reflects verified transit operations and is
                separate from VyomWay&apos;s preliminary connectivity
                assessment stage. Entries do not imply government approval.
              </p>
              <Link
                href="/participate"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-energy-orange transition-colors"
              >
                Submit a connectivity observation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

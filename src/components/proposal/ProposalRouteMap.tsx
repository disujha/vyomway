"use client";

import { useEffect, useRef } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";

interface ProposalRouteMapProps {
  stationLocation: { lat: number; lng: number };
  developmentLocation: { lat: number; lng: number };
  stationLabel?: string;
  developmentLabel?: string;
  routeCoordinates?: Array<{ lat: number; lng: number }>;
}

export function ProposalRouteMap({
  stationLocation,
  developmentLocation,
  stationLabel = "Metro Station",
  developmentLabel = "Development Site",
  routeCoordinates,
}: ProposalRouteMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!containerRef.current || mapRef.current) return;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const midLat = (stationLocation.lat + developmentLocation.lat) / 2;
      const midLng = (stationLocation.lng + developmentLocation.lng) / 2;

      const map = L.map(containerRef.current, {
        center: [midLat, midLng],
        zoom: 16,
        attributionControl: true,
      });

      const tileUrl =
        process.env.NEXT_PUBLIC_ATLAS_TILE_URL?.trim() ||
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
      const isCarto = tileUrl.includes("cartocdn.com");

      L.tileLayer(tileUrl, {
        maxZoom: 20,
        attribution: isCarto
          ? '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank" rel="noreferrer">CARTO</a>'
          : "&copy; OpenStreetMap contributors (ODbL 1.0)",
      }).addTo(map);

      const stationIcon = L.divIcon({
        className: "vyomway-proposal-station",
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        html: `<span style="display:block;width:16px;height:16px;border-radius:9999px;background:#0879B9;border:2px solid #FFFFFF;box-shadow:0 1px 4px rgba(8,43,85,0.5);"></span>`,
      });

      const devIcon = L.divIcon({
        className: "vyomway-proposal-dev",
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        html: `<span style="display:block;width:16px;height:16px;transform:rotate(45deg);background:#F58220;border:2px solid #082B55;box-shadow:0 1px 4px rgba(8,43,85,0.5);"></span>`,
      });

      L.marker([stationLocation.lat, stationLocation.lng], { icon: stationIcon })
        .bindTooltip(stationLabel, { permanent: true, direction: "top" })
        .addTo(map);

      L.marker([developmentLocation.lat, developmentLocation.lng], {
        icon: devIcon,
      })
        .bindTooltip(developmentLabel, { permanent: true, direction: "bottom" })
        .addTo(map);

      if (routeCoordinates && routeCoordinates.length >= 2) {
        L.polyline(
          routeCoordinates.map((pt) => [pt.lat, pt.lng] as [number, number]),
          { color: "#F58220", weight: 4, dashArray: "6, 6" }
        ).addTo(map);
      }

      const bounds = L.latLngBounds([
        [stationLocation.lat, stationLocation.lng],
        [developmentLocation.lat, developmentLocation.lng],
      ]);
      map.fitBounds(bounds.pad(0.35));
      mapRef.current = map;
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [
    stationLocation,
    developmentLocation,
    stationLabel,
    developmentLabel,
    routeCoordinates,
  ]);

  return (
    <div className="border border-border-grey bg-light-grey">
      <div
        ref={containerRef}
        className="h-[340px] w-full z-0"
        aria-label="Indicative Metro station to development site map"
      />
      <p className="px-4 py-2 text-[11.5px] text-graphite bg-white border-t border-border-grey">
        Indicative site relationship map (&copy; OpenStreetMap contributors, ODbL
        1.0). Exact alignment and property boundaries require topographic survey.
      </p>
    </div>
  );
}

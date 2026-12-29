"use client";

import { useEffect, useRef, useState } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import { LocateFixed, MapPin, X } from "lucide-react";

interface LocationPinPickerProps {
  center: { lat: number; lng: number };
  value: { lat: number; lng: number } | null;
  onChange: (
    coords: { lat: number; lng: number } | null,
    source: "manual" | "map_pin" | "gps_explicit"
  ) => void;
  label?: string;
}

const DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

export function LocationPinPicker({
  center,
  value,
  onChange,
  label = "Pin the exact street, crossing, or exit (optional)",
}: LocationPinPickerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const markerRef = useRef<LeafletNS.Marker | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);

  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const tileUrl =
    process.env.NEXT_PUBLIC_ATLAS_TILE_URL?.trim() || DEFAULT_TILE_URL;
  const isCarto = tileUrl.includes("cartocdn.com");

  useEffect(() => {
    let cancelled = false;
    if (!containerRef.current || mapRef.current) return;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [value?.lat ?? center.lat, value?.lng ?? center.lng],
        zoom: 16,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.tileLayer(tileUrl, {
        maxZoom: 20,
        attribution: isCarto
          ? "&copy; OpenStreetMap contributors &copy; CARTO"
          : "&copy; OpenStreetMap contributors (ODbL 1.0)",
      }).addTo(map);

      map.on("click", (ev: LeafletNS.LeafletMouseEvent) => {
        const lat = Number(ev.latlng.lat.toFixed(6));
        const lng = Number(ev.latlng.lng.toFixed(6));
        onChange({ lat, lng }, "map_pin");
        setGeoStatus(null);
      });

      leafletRef.current = L;
      mapRef.current = map;
    })();

    return () => {
      cancelled = true;
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // Initialize once per picker mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (!value) {
      markerRef.current?.remove();
      markerRef.current = null;
      return;
    }

    const icon = L.divIcon({
      className: "vyomway-pin-marker",
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      html: `<span style="display:block;width:18px;height:18px;border-radius:9999px;background:#F58220;border:3px solid #082B55;box-shadow:0 2px 6px rgba(8,43,85,0.45);"></span>`,
    });

    if (markerRef.current) {
      markerRef.current.setLatLng([value.lat, value.lng]);
    } else {
      markerRef.current = L.marker([value.lat, value.lng], { icon }).addTo(map);
    }
    map.panTo([value.lat, value.lng]);
  }, [value]);

  function handleExplicitGeolocation() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoStatus("Location services are not available in this browser.");
      return;
    }
    setLocating(true);
    setGeoStatus("Requesting browser permission for your current location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        // Validate MMR bounding box
        if (lat < 18.5 || lat > 19.8 || lng < 72.5 || lng > 73.6) {
          setGeoStatus(
            "Detected location appears outside the Mumbai Metropolitan Region. Tap the map instead to place a pin."
          );
          return;
        }
        onChange({ lat, lng }, "gps_explicit");
        setGeoStatus("Current street location pinned. You can adjust it by clicking the map.");
      },
      () => {
        setLocating(false);
        setGeoStatus(
          "Location permission was declined or unavailable. Tap anywhere on the map to place a pin."
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  return (
    <div className="space-y-2.5 border border-border-grey bg-light-grey/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy">
          <MapPin className="h-4 w-4 text-energy-orange" aria-hidden="true" />
          {label}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExplicitGeolocation}
            disabled={locating}
            className="inline-flex items-center gap-1.5 border border-navy bg-white px-3 py-1.5 text-[12px] font-semibold text-navy hover:bg-navy hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
          >
            <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
            {locating ? "Locating..." : "Use current GPS location"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange(null, "manual")}
              aria-label="Clear pinned location"
              className="inline-flex items-center gap-1 border border-border-grey bg-white px-2.5 py-1.5 text-[12px] text-graphite hover:text-navy cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear pin
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className={`h-[220px] min-h-[220px] w-full border border-border-grey z-0 ${
          isCarto ? "" : "atlas-osm-fallback"
        }`}
        aria-label="Click map to pin the pedestrian issue or suggestion location"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-graphite">
        <span>
          {value ? (
            <span className="font-mono text-navy font-medium">
              Pinned: {value.lat.toFixed(5)}° N, {value.lng.toFixed(5)}° E
            </span>
          ) : (
            "Tap anywhere on the map to pin the crossing or street segment."
          )}
        </span>
        <span className="text-[11.5px] text-graphite/75">
          Location is optional and never requested automatically. Avoid pinning
          a private home address.
        </span>
      </div>
      {geoStatus && (
        <p className="text-[12px] text-infra-blue font-medium">{geoStatus}</p>
      )}
    </div>
  );
}

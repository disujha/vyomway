"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ShowcaseStationItem } from "@/lib/public-catalog";

interface HorizontalMetroShowcaseProps {
  stations: ShowcaseStationItem[];
}

export function HorizontalMetroShowcase({
  stations,
}: HorizontalMetroShowcaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(stations.length > 1);
  const [progress, setProgress] = useState(0);

  const dragState = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
    didDrag: boolean;
  }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    setProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 0);

    const firstCard = el.querySelector<HTMLElement>("[data-station-card]");
    if (firstCard) {
      const cardStride = firstCard.offsetWidth + 28;
      const idx = Math.round(el.scrollLeft / Math.max(1, cardStride));
      setActiveIndex(Math.min(stations.length - 1, Math.max(0, idx)));
    }
  }, [stations.length]);

  useEffect(() => {
    updateScrollMetrics();
    window.addEventListener("resize", updateScrollMetrics);
    return () => window.removeEventListener("resize", updateScrollMetrics);
  }, [updateScrollMetrics]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-station-card]");
    const distance = firstCard ? firstCard.offsetWidth + 28 : el.clientWidth * 0.7;
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByCard(-1);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const el = trackRef.current;
    if (!el) return;
    const delta = e.clientX - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.didDrag = true;
      setIsDragging(true);
    }
    if (dragState.current.didDrag) {
      el.scrollLeft = dragState.current.startScrollLeft - delta;
    }
  };

  const endPointerDrag = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    setTimeout(() => {
      setIsDragging(false);
      dragState.current.didDrag = false;
    }, 60);
  };

  return (
    <section
      id="metro-showcase"
      className="bg-light-grey py-24 lg:py-32 border-y border-border-grey overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[780px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-infra-blue">
              03 &middot; Mumbai Metro Focus Corridors
            </p>
            <h2 className="mt-4 font-heading text-[36px] sm:text-[48px] lg:text-[62px] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
              Where Mumbai needs better connections.
            </h2>
            <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.6] text-graphite max-w-[640px]">
              Explore Metro stations under connectivity assessment — current
              access conditions, who could benefit, and the types of
              interventions worth evaluating.
            </p>
          </div>

          {/* Controls & Counter */}
          <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0">
            <span className="font-mono text-[12px] tracking-[0.12em] text-graphite">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(stations.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollPrev}
                aria-label="Scroll to previous Metro station"
                className="inline-flex h-12 w-12 items-center justify-center border border-navy/25 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-navy cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollNext}
                aria-label="Scroll to next Metro station"
                className="inline-flex h-12 w-12 items-center justify-center border border-navy/25 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-navy cursor-pointer disabled:cursor-default"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Horizontally Scrollable Architectural Track */}
      <div className="mt-12 lg:mt-14">
        <div
          ref={trackRef}
          role="region"
          aria-label="Mumbai Metro stations under connectivity assessment"
          tabIndex={0}
          onScroll={updateScrollMetrics}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointerDrag}
          onPointerLeave={endPointerDrag}
          className={`editorial-track flex gap-7 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))] pb-4 select-none focus:outline-none ${
            isDragging ? "cursor-grabbing snap-none" : "cursor-grab"
          }`}
        >
          {stations.map((station) => (
            <article
              key={station.slug}
              data-station-card
              className="group w-[86vw] sm:w-[70vw] md:w-[56vw] lg:w-[45vw] xl:w-[42vw] max-w-[590px] shrink-0 snap-start bg-white border border-border-grey flex flex-col justify-between transition-colors duration-200 hover:border-navy/45"
            >
              <div>
                {/* Large Landscape Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                  <Image
                    src={station.imageSrc}
                    alt={`${station.stationName} (${station.metroLine}) — ${station.locality} urban context`}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 56vw, 590px"
                    draggable={false}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Top Metadata Strip */}
                  <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-navy">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: station.lineAccent }}
                        aria-hidden="true"
                      />
                      {station.lineBadge}
                    </span>
                    <span className="bg-[#082B55]/85 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/90">
                      {station.operationalStatus}
                    </span>
                  </div>

                  {/* Coordinate & Concept Transparency Strip */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#051B38]/82 to-transparent px-4 pt-8 pb-3 flex items-center justify-between gap-2 font-mono text-[10.5px] text-white/85">
                    <span>
                      {station.coordinates.lat.toFixed(4)}° N,{" "}
                      {station.coordinates.lng.toFixed(4)}° E
                    </span>
                    {station.imageIsConceptual && (
                      <span className="uppercase tracking-[0.08em] text-white/75">
                        Illustrative visual
                      </span>
                    )}
                  </div>
                </div>

                {/* Editorial Card Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-infra-blue">
                      {station.locality}
                    </p>
                    <h3 className="mt-1.5 font-heading text-[26px] sm:text-[31px] font-bold leading-[1.1] tracking-[-0.025em] text-navy group-hover:text-infra-blue transition-colors">
                      {station.stationName}
                    </h3>
                    <p className="mt-1 text-[13px] text-graphite/80">
                      {station.metroLine}
                    </p>
                  </div>

                  {/* Structured Station Assessment Ledger */}
                  <dl className="divide-y divide-border-grey border-t border-border-grey text-[14px]">
                    <div className="py-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite/70">
                        Current access &amp; issue under assessment
                      </dt>
                      <dd className="mt-1 leading-[1.5] text-navy">
                        {station.connectivityIssueAssessed}
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite/70">
                        Who could benefit
                      </dt>
                      <dd className="mt-1 leading-[1.5] text-graphite">
                        {station.whoCouldBenefit}
                      </dd>
                    </div>
                    <div className="pt-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-infra-blue">
                        Intervention worth exploring (conceptual)
                      </dt>
                      <dd className="mt-1 leading-[1.5] text-graphite">
                        {station.interventionWorthExploring}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Card Footer Status & Action */}
              <div className="px-6 sm:px-7 py-4 border-t border-border-grey flex items-center justify-between gap-4 bg-light-grey/40">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-energy-orange shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite">
                    Status: {station.publicAssessmentStatus}
                  </span>
                </div>

                <Link
                  href={`/stations/${station.slug}`}
                  onClick={(e) => {
                    if (dragState.current.didDrag) e.preventDefault();
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy hover:text-energy-orange transition-colors shrink-0"
                >
                  Explore station study
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Scroll Progress Affordance & All Stations Link */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="h-[2px] flex-1 bg-border-grey overflow-hidden">
              <div
                className="h-full bg-navy transition-all duration-200"
                style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
              />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite/75 shrink-0">
              Drag, swipe or use arrow keys
            </span>
          </div>

          <Link
            href="/atlas#station-studies"
            className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy hover:text-infra-blue transition-colors"
          >
            View all tracked Metro stations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

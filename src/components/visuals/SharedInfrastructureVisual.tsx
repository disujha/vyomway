import Image from "next/image";

export interface SharedInfrastructureLabels {
  developerA?: string;
  developerB?: string;
  developerC?: string;
  sharedInfrastructure?: string;
  metroStation?: string;
}

interface SharedInfrastructureVisualProps {
  labels?: SharedInfrastructureLabels;
  variant?: "light" | "dark";
  caption?: string;
}

const DEFAULT_LABELS: Required<SharedInfrastructureLabels> = {
  developerA: "Developer A",
  developerB: "Developer B",
  developerC: "Developer C",
  sharedInfrastructure: "Shared Access Infrastructure",
  metroStation: "Metro Station",
};

/**
 * Combines the text-free 3D isometric architectural rendering
 * (`/images/vw-shared-infrastructure-model.webp`) with editable HTML/SVG
 * architectural callouts so neighbouring developments, the shared pedestrian
 * connection, and the metro station read as one cohesive explanatory visual.
 */
export function SharedInfrastructureVisual({
  labels,
  variant = "light",
  caption = "Concept visualisation — multiple neighbouring developments linked through one shared elevated pedestrian access spine to a metro station. Illustrative only; alignments depend on site feasibility and statutory approvals.",
}: SharedInfrastructureVisualProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const isDark = variant === "dark";

  return (
    <figure className="space-y-4">
      <div
        className={`relative w-full overflow-hidden border ${
          isDark
            ? "border-white/15 bg-[#F6F6F4]"
            : "border-border-grey bg-[#F6F6F4]"
        }`}
      >
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/vw-shared-infrastructure-model.webp"
            alt="Conceptual 3D isometric architectural visualisation showing three neighbouring residential and commercial developments connected by a single shared elevated covered pedestrian walkway to an urban metro station"
            fill
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover object-center"
          />

          {/* Editable Architectural SVG Leader Lines (Desktop & Tablet) */}
          <svg
            viewBox="0 0 1000 562"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden md:block absolute inset-0 h-full w-full pointer-events-none"
          >
            {/* Developer A pointer -> Left residential tower */}
            <line
              x1="128"
              y1="142"
              x2="188"
              y2="186"
              stroke="#082B55"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <circle cx="188" cy="186" r="4.5" fill="#F58220" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Developer B pointer -> Middle residential tower */}
            <line
              x1="286"
              y1="72"
              x2="358"
              y2="112"
              stroke="#082B55"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <circle cx="358" cy="112" r="4.5" fill="#F58220" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Developer C pointer -> Commercial tower */}
            <line
              x1="744"
              y1="82"
              x2="652"
              y2="116"
              stroke="#082B55"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <circle cx="652" cy="116" r="4.5" fill="#F58220" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Shared Access Infrastructure pointer -> Central elevated spine junction */}
            <line
              x1="468"
              y1="472"
              x2="515"
              y2="340"
              stroke="#0879B9"
              strokeWidth="2"
            />
            <circle cx="515" cy="340" r="5" fill="#0879B9" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Metro Station pointer -> Elevated station canopy */}
            <line
              x1="842"
              y1="454"
              x2="795"
              y2="358"
              stroke="#1E6B52"
              strokeWidth="2"
            />
            <circle cx="795" cy="358" r="5" fill="#1E6B52" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>

          {/* Editable HTML Callout Tags (Desktop & Tablet) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {/* Developer A */}
            <div className="absolute left-[2.5%] top-[19%] bg-white/95 backdrop-blur-xs border border-navy/25 border-l-3 border-l-energy-orange px-3 py-1.5 shadow-[0_6px_18px_rgba(8,43,85,0.12)]">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel-grey">
                Residential Plot 01
              </span>
              <span className="font-heading text-[13px] font-bold text-navy">
                {text.developerA}
              </span>
            </div>

            {/* Developer B */}
            <div className="absolute left-[18%] top-[6.5%] bg-white/95 backdrop-blur-xs border border-navy/25 border-l-3 border-l-energy-orange px-3 py-1.5 shadow-[0_6px_18px_rgba(8,43,85,0.12)]">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel-grey">
                Residential Plot 02
              </span>
              <span className="font-heading text-[13px] font-bold text-navy">
                {text.developerB}
              </span>
            </div>

            {/* Developer C */}
            <div className="absolute right-[10%] top-[8.5%] bg-white/95 backdrop-blur-xs border border-navy/25 border-l-3 border-l-energy-orange px-3 py-1.5 shadow-[0_6px_18px_rgba(8,43,85,0.12)]">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel-grey">
                Commercial Tower
              </span>
              <span className="font-heading text-[13px] font-bold text-navy">
                {text.developerC}
              </span>
            </div>

            {/* Shared Access Infrastructure */}
            <div className="absolute left-[31%] bottom-[6.5%] bg-navy text-white border border-infra-blue px-3.5 py-2 shadow-[0_10px_24px_rgba(8,43,85,0.22)]">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#79C4EC]">
                Coordinated Spine &amp; Spurs
              </span>
              <span className="font-heading text-[13.5px] font-bold text-white">
                {text.sharedInfrastructure}
              </span>
            </div>

            {/* Metro Station */}
            <div className="absolute right-[4%] bottom-[10%] bg-urban-green text-white border border-white/25 px-3.5 py-2 shadow-[0_10px_24px_rgba(8,43,85,0.22)]">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/80">
                Transit Interface
              </span>
              <span className="font-heading text-[13.5px] font-bold text-white">
                {text.metroStation}
              </span>
            </div>
          </div>

          {/* Concept badge */}
          <span className="absolute top-3 left-3 md:top-auto md:bottom-3 md:left-3 bg-[#051D3B]/86 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/92">
            Concept visualisation
          </span>
        </div>

        {/* Structured Legend Bar (All viewports — guarantees clean mobile reading) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border-grey border-t border-border-grey bg-white text-navy">
          <div className="px-3.5 py-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-energy-orange shrink-0" aria-hidden="true" />
            <span className="font-heading text-[12.5px] font-bold">{text.developerA}</span>
          </div>
          <div className="px-3.5 py-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-energy-orange shrink-0" aria-hidden="true" />
            <span className="font-heading text-[12.5px] font-bold">{text.developerB}</span>
          </div>
          <div className="px-3.5 py-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-energy-orange shrink-0" aria-hidden="true" />
            <span className="font-heading text-[12.5px] font-bold">{text.developerC}</span>
          </div>
          <div className="px-3.5 py-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-infra-blue shrink-0" aria-hidden="true" />
            <span className="font-heading text-[12.5px] font-bold">
              {text.sharedInfrastructure}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 px-3.5 py-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-urban-green shrink-0" aria-hidden="true" />
            <span className="font-heading text-[12.5px] font-bold">
              {text.metroStation}
            </span>
          </div>
        </div>
      </div>

      <figcaption
        className={`font-mono text-[11px] leading-relaxed ${
          isDark ? "text-white/65" : "text-graphite/75"
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

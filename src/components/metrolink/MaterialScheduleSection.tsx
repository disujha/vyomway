"use client";

import { Download, Printer } from "lucide-react";
import { PRELIMINARY_MATERIAL_SCHEDULE } from "@/lib/metrolink-v2-data";

export function MaterialScheduleSection() {
  const handleDownloadCsv = () => {
    const headers = [
      "Component",
      "Material",
      "Preliminary Specification",
      "Surface Protection",
      "Purpose",
      "Maintenance Considerations",
      "Status",
    ];
    const escape = (val: string) => `"${val.replaceAll('"', '""')}"`;
    const rows = [
      [
        "VYOMWAY MetroLink ML-01 — Preliminary Material Schedule (Conceptual Reference — Subject to Final Engineering)",
      ],
      headers,
      ...PRELIMINARY_MATERIAL_SCHEDULE.map((r) => [
        r.component,
        r.material,
        r.preliminarySpec,
        r.surfaceProtection,
        r.purpose,
        r.maintenance,
        r.status,
      ]),
    ];
    const csv = rows.map((row) => row.map(escape).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "VYOMWAY-ML01-Preliminary-Material-Schedule.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel-grey">
          ML01-MAT-004 &middot; 8 Core Material Systems &middot; Subject to Final Engineering
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 border border-navy bg-navy px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-infra-blue hover:border-infra-blue transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Preliminary CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-border-grey bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-navy hover:bg-light-grey transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Schedule
          </button>
        </div>
      </div>

      {/* Structured Engineering Table */}
      <div className="overflow-x-auto border border-border-grey bg-white">
        <table className="w-full min-w-[960px] text-left border-collapse text-[13.5px]">
          <thead>
            <tr className="bg-navy text-white font-mono text-[10.5px] uppercase tracking-[0.12em]">
              <th className="px-4 py-3.5 font-semibold">Component</th>
              <th className="px-4 py-3.5 font-semibold">Material</th>
              <th className="px-4 py-3.5 font-semibold">
                Preliminary Specification
              </th>
              <th className="px-4 py-3.5 font-semibold">Surface Protection</th>
              <th className="px-4 py-3.5 font-semibold">Purpose</th>
              <th className="px-4 py-3.5 font-semibold">
                Maintenance Considerations
              </th>
              <th className="px-4 py-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-grey">
            {PRELIMINARY_MATERIAL_SCHEDULE.map((row) => (
              <tr key={row.component} className="hover:bg-light-grey/60 align-top">
                <td className="px-4 py-4 font-heading font-bold text-navy">
                  {row.component}
                </td>
                <td className="px-4 py-4 font-medium text-navy">
                  {row.material}
                </td>
                <td className="px-4 py-4 text-graphite leading-relaxed">
                  {row.preliminarySpec}
                </td>
                <td className="px-4 py-4 text-graphite leading-relaxed">
                  {row.surfaceProtection}
                </td>
                <td className="px-4 py-4 text-graphite leading-relaxed">
                  {row.purpose}
                </td>
                <td className="px-4 py-4 text-graphite leading-relaxed">
                  {row.maintenance}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-block bg-urban-green-soft text-urban-green font-mono text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1">
                    Preliminary
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-[11px] leading-relaxed text-steel-grey">
        All material grades, plate thicknesses, coating dry-film thickness
        (DFT), fastener classes, and electrical ratings remain subject to
        detailed project engineering, local exposure classification, and
        approved vendor specifications.
      </p>
    </div>
  );
}

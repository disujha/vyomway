/**
 * Minimal, zero-dependency, standards-compliant PDF 1.4 generator
 * for on-demand Station Assessment Summary downloads.
 * Produces clean A4 multi-page PDF documents with deep navy headers,
 * structured metadata blocks, wrapped body text, and mandatory disclaimers.
 */

function escapePdfText(input: string): string {
  // Transliterate common Unicode punctuation cleanly into WinAnsi / ASCII
  const cleaned = input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022|\u00B7/g, "-")
    .replace(/\u00B0/g, " deg ")
    .replace(/\u2192/g, "->")
    .replace(/[^\x20-\x7E]/g, " ");
  return cleaned
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!word) continue;
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface StationSummaryPdfInput {
  officialStationName: string;
  stationName: string;
  metroLine: string;
  transitOperator: string;
  stationStatus: string;
  connectivityAssessmentStatus: string;
  locality: string;
  coordinatesLabel: string;
  statusEvidence: string;
  surroundingClusters: string[];
  observations: Array<{ title: string; detail: string; evidenceClass: string }>;
  interventions: Array<{ title: string; detail: string }>;
  itemsPendingVerification: string[];
  sources: Array<{ title: string; publisher: string; date?: string }>;
  lastReviewedAt: string;
  disclaimer: string;
  stationUrl: string;
}

export function buildStationSummaryPdf(input: StationSummaryPdfInput): Buffer {
  // A4 in points: 595 x 842
  const PAGE_W = 595;
  const PAGE_H = 842;
  const MARGIN_X = 46;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;
  const BOTTOM_LIMIT = 64;

  const pages: string[][] = [];
  let cmds: string[] = [];
  let y = PAGE_H - 46;

  const startNewPage = (isFirst: boolean) => {
    if (cmds.length > 0) {
      pages.push(cmds);
    }
    cmds = [];
    if (isFirst) {
      // Deep Navy Banner
      cmds.push(`0.031 0.169 0.333 rg 0 ${PAGE_H - 118} ${PAGE_W} 118 re f`);
      // Orange Accent Rule
      cmds.push(`0.961 0.510 0.125 rg ${MARGIN_X} ${PAGE_H - 118} 72 3 re f`);
      // Header text
      cmds.push(
        `BT /F2 9 Tf 0.549 0.851 0.745 rg ${MARGIN_X} ${PAGE_H - 34} Td (${escapePdfText(
          "VYOMWAY CONNECTIVITY ATLAS  -  PRELIMINARY STATION ASSESSMENT SUMMARY"
        )}) Tj ET`
      );
      cmds.push(
        `BT /F2 21 Tf 1 1 1 rg ${MARGIN_X} ${PAGE_H - 64} Td (${escapePdfText(
          input.stationName
        )}) Tj ET`
      );
      cmds.push(
        `BT /F1 10 Tf 0.78 0.86 0.94 rg ${MARGIN_X} ${PAGE_H - 84} Td (${escapePdfText(
          `${input.metroLine}  |  ${input.transitOperator}`
        )}) Tj ET`
      );
      cmds.push(
        `BT /F1 8.5 Tf 0.75 0.82 0.89 rg ${MARGIN_X} ${PAGE_H - 102} Td (${escapePdfText(
          `Last Reviewed: ${input.lastReviewedAt}  |  Source: ${input.stationUrl}`
        )}) Tj ET`
      );
      y = PAGE_H - 140;
    } else {
      cmds.push(
        `BT /F2 8.5 Tf 0.031 0.169 0.333 rg ${MARGIN_X} ${PAGE_H - 36} Td (${escapePdfText(
          `VYOMWAY CONNECTIVITY ATLAS  -  ${input.stationName}`
        )}) Tj ET`
      );
      cmds.push(
        `0.85 0.88 0.91 RG 0.8 w ${MARGIN_X} ${PAGE_H - 44} m ${
          PAGE_W - MARGIN_X
        } ${PAGE_H - 44} l S`
      );
      y = PAGE_H - 66;
    }
  };

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < BOTTOM_LIMIT) {
      startNewPage(false);
    }
  };

  const addSectionHeading = (label: string) => {
    ensureSpace(34);
    y -= 6;
    cmds.push(
      `0.031 0.169 0.333 rg ${MARGIN_X} ${y - 2} 3 13 re f`
    );
    cmds.push(
      `BT /F2 11.5 Tf 0.031 0.169 0.333 rg ${MARGIN_X + 9} ${y} Td (${escapePdfText(
        label
      )}) Tj ET`
    );
    y -= 18;
  };

  const addKeyValue = (key: string, value: string) => {
    const valLines = wrapText(value, 68);
    ensureSpace(valLines.length * 13 + 6);
    cmds.push(
      `BT /F2 8.8 Tf 0.27 0.30 0.34 rg ${MARGIN_X} ${y} Td (${escapePdfText(
        key + ":"
      )}) Tj ET`
    );
    for (let i = 0; i < valLines.length; i++) {
      cmds.push(
        `BT /F1 9.2 Tf 0.05 0.12 0.22 rg ${MARGIN_X + 150} ${y - i * 13} Td (${escapePdfText(
          valLines[i]
        )}) Tj ET`
      );
    }
    y -= valLines.length * 13 + 5;
  };

  const addParagraph = (text: string, fontSize = 9.3, isMuted = false) => {
    const lines = wrapText(text, 92);
    ensureSpace(lines.length * 13 + 6);
    const color = isMuted ? "0.35 0.40 0.46" : "0.22 0.25 0.30";
    for (const line of lines) {
      cmds.push(
        `BT /F1 ${fontSize} Tf ${color} rg ${MARGIN_X} ${y} Td (${escapePdfText(
          line
        )}) Tj ET`
      );
      y -= 13;
    }
    y -= 4;
  };

  const addBullet = (prefix: string, text: string) => {
    const full = prefix ? `${prefix} - ${text}` : text;
    const lines = wrapText(full, 88);
    ensureSpace(lines.length * 13 + 5);
    cmds.push(`0.961 0.510 0.125 rg ${MARGIN_X + 2} ${y + 2} 3.5 3.5 re f`);
    for (let i = 0; i < lines.length; i++) {
      cmds.push(
        `BT /F1 9.1 Tf 0.20 0.24 0.29 rg ${MARGIN_X + 12} ${y - i * 13} Td (${escapePdfText(
          lines[i]
        )}) Tj ET`
      );
    }
    y -= lines.length * 13 + 4;
  };

  // Start Page 1
  startNewPage(true);

  // Dual Status Strip
  cmds.push(`0.955 0.965 0.975 rg ${MARGIN_X} ${y - 36} ${CONTENT_W} 40 re f`);
  cmds.push(`0.85 0.88 0.91 RG 0.7 w ${MARGIN_X} ${y - 36} ${CONTENT_W} 40 re S`);
  cmds.push(
    `BT /F2 8 Tf 0.118 0.420 0.322 rg ${MARGIN_X + 10} ${y - 12} Td (${escapePdfText(
      "A. STATION STATUS (TRANSIT)"
    )}) Tj ET`
  );
  cmds.push(
    `BT /F2 10.5 Tf 0.031 0.169 0.333 rg ${MARGIN_X + 10} ${y - 27} Td (${escapePdfText(
      input.stationStatus
    )}) Tj ET`
  );
  cmds.push(
    `BT /F2 8 Tf 0.604 0.259 0.000 rg ${MARGIN_X + 255} ${y - 12} Td (${escapePdfText(
      "B. CONNECTIVITY ASSESSMENT STATUS (VYOMWAY)"
    )}) Tj ET`
  );
  cmds.push(
    `BT /F2 10.5 Tf 0.031 0.169 0.333 rg ${MARGIN_X + 255} ${y - 27} Td (${escapePdfText(
      input.connectivityAssessmentStatus
    )}) Tj ET`
  );
  y -= 54;

  // 1. Verified Station Profile Metadata
  addSectionHeading("1. Station Identification & Verified Transit Context");
  addKeyValue("Official Station Name", input.officialStationName);
  addKeyValue("Metro Line & Operator", `${input.metroLine} (${input.transitOperator})`);
  addKeyValue("Station Status", `${input.stationStatus} — ${input.statusEvidence}`);
  addKeyValue("Locality", input.locality);
  addKeyValue("Coordinates", input.coordinatesLabel);
  addKeyValue("Last Reviewed Date", input.lastReviewedAt);

  // 2. Surrounding Development Clusters
  addSectionHeading("2. Relevant Surrounding Development Clusters");
  for (const cluster of input.surroundingClusters) {
    addBullet("", cluster);
  }

  // 3. Preliminary Access Observations
  addSectionHeading("3. Preliminary Access Observations (Evidence-Labelled)");
  for (const obs of input.observations) {
    addBullet(`[${obs.evidenceClass}] ${obs.title}`, obs.detail);
  }

  // 4. Potential Connectivity Interventions
  addSectionHeading("4. Potential Connectivity Interventions (Preliminary Concept Only)");
  for (const item of input.interventions) {
    addBullet(`[Preliminary concept] ${item.title}`, item.detail);
  }

  // 5. Items Pending Field Verification
  addSectionHeading("5. Items Pending Field Verification");
  for (const pending of input.itemsPendingVerification) {
    addBullet("", pending);
  }

  // 6. Evidence & Information Sources
  addSectionHeading("6. Evidence & Information Sources");
  for (const src of input.sources) {
    addBullet(
      src.title,
      `${src.publisher}${src.date ? ` (${src.date})` : ""}`
    );
  }

  // 7. Governance & Preliminary Notice
  addSectionHeading("7. Preliminary Scope & Independence Notice");
  addParagraph(input.disclaimer, 8.6, true);
  addParagraph(
    "Contact VyomWay (A venture of Rethela Technology): sunil@vyomway.com | enquiry@vyomway.com | +91 85858 10708 | https://vyomway.com",
    8.6,
    false
  );

  if (cmds.length > 0) {
    pages.push(cmds);
  }

  // Add page footers to each page
  const totalPages = pages.length;
  for (let idx = 0; idx < totalPages; idx++) {
    const p = pages[idx];
    p.push(
      `0.85 0.88 0.91 RG 0.6 w ${MARGIN_X} 44 m ${PAGE_W - MARGIN_X} 44 l S`
    );
    p.push(
      `BT /F1 7.8 Tf 0.36 0.40 0.45 rg ${MARGIN_X} 30 Td (${escapePdfText(
        "VyomWay Connectivity Atlas - Preliminary Screening Summary (Not Government Approved)"
      )}) Tj ET`
    );
    p.push(
      `BT /F1 7.8 Tf 0.36 0.40 0.45 rg ${PAGE_W - MARGIN_X - 58} 30 Td (${escapePdfText(
        `Page ${idx + 1} of ${totalPages}`
      )}) Tj ET`
    );
  }

  // Assemble PDF 1.4 objects
  // Obj 1: Catalog, Obj 2: Pages, Obj 3: F1 Helvetica, Obj 4: F2 Helvetica-Bold
  // For each page i: Content stream = 5 + i*2, Page obj = 6 + i*2
  const objects: string[] = [];
  const pageObjIds: number[] = [];

  for (let i = 0; i < totalPages; i++) {
    pageObjIds.push(6 + i * 2);
  }

  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds
      .map((id) => `${id} 0 R`)
      .join(" ")}] /Count ${totalPages} >>\nendobj\n`
  );
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );

  for (let i = 0; i < totalPages; i++) {
    const streamData = pages[i].join("\n");
    const streamLen = Buffer.byteLength(streamData, "utf8");
    const contentId = 5 + i * 2;
    const pageId = 6 + i * 2;
    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamData}\nendstream\nendobj\n`
    );
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
  }

  let body = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, "utf8"));
    body += obj;
  }

  const xrefOffset = Buffer.byteLength(body, "utf8");
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    body += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(body, "utf8");
}

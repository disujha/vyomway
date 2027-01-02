import { NextResponse } from "next/server";
import { getStationCaseStudyBySlug } from "@/lib/public-catalog";
import { normalizeAtlasStationStatus } from "@/lib/editorial-stations";
import { buildStationSummaryPdf } from "@/lib/pdf-generator";
import { SITE_CONFIG } from "@/lib/site-config";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: "Invalid station slug." }, { status: 400 });
  }

  const study = await getStationCaseStudyBySlug(slug);
  if (!study) {
    return NextResponse.json({ error: "Station profile not found." }, { status: 404 });
  }

  const { station: st, editorial, relatedOpportunities } = study;
  const stationStatus =
    editorial?.stationStatus ?? normalizeAtlasStationStatus(st.operationalStatus);
  const connectivityAssessmentStatus =
    editorial?.connectivityAssessmentStatus ??
    (relatedOpportunities.length > 0
      ? "Preliminary assessment"
      : "Desktop screening");

  const pdfBuffer = buildStationSummaryPdf({
    officialStationName: editorial?.officialStationName ?? st.stationName,
    stationName: st.stationName,
    metroLine: st.metroLine,
    transitOperator: st.transitOperator,
    stationStatus,
    connectivityAssessmentStatus,
    locality: editorial?.locality ?? st.regionName,
    coordinatesLabel: `${st.location.lat.toFixed(5)} deg N, ${st.location.lng.toFixed(5)} deg E`,
    statusEvidence: st.statusVerificationNote,
    surroundingClusters: editorial?.surroundingDevelopmentClusters ?? [
      st.surroundingContext,
    ],
    observations: editorial?.observations ?? [
      {
        title: "Existing Pedestrian Access Summary",
        detail: st.verifiedAccessInfo,
        evidenceClass: "Verified public transport data",
      },
    ],
    interventions:
      editorial?.possibleInterventions ?? [
        {
          title: "Site-appropriate pedestrian access improvements",
          detail:
            "Subject to on-site survey, beneficiary alignment, licensed engineering, and statutory approvals.",
        },
      ],
    itemsPendingVerification: editorial?.itemsPendingFieldVerification ?? [
      "On-site entry/exit gate and footpath continuity audit",
      "Peak pedestrian crossing counts and safety review",
      "Right-of-way, utility, and adjacent property interface verification",
    ],
    sources: st.sourceAttribution,
    lastReviewedAt: st.lastReviewedAt.slice(0, 10),
    disclaimer: st.disclaimer,
    stationUrl: `${SITE_CONFIG.url}/stations/${st.slug}`,
  });

  const fileName = `VyomWay-Station-Assessment-${st.slug}.pdf`;

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

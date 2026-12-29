import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { getPublishedAtlasData } from "@/lib/public-api/atlas";
import { getApprovedEditorialStations } from "@/lib/editorial-stations";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/atlas`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/developers`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/stations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/participate`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/project-development`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/approach`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/partnerships`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/compare-solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/public-infrastructure`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/precedents`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/opportunities`, lastModified: now, changeFrequency: "weekly", priority: 0.65 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const editorialStations = getApprovedEditorialStations();
  const seenStationSlugs = new Set<string>();

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  // Dynamically include verified published station, corridor & opportunity slugs from UCI Public API
  const atlas = await getPublishedAtlasData();
  if (atlas.status === "ok") {
    for (const st of atlas.data.stations) {
      seenStationSlugs.add(st.slug);
      dynamicRoutes.push({
        url: `${baseUrl}/stations/${st.slug}`,
        lastModified: new Date(st.lastReviewedAt),
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
    for (const c of atlas.data.corridors) {
      dynamicRoutes.push({
        url: `${baseUrl}/corridors/${c.slug}`,
        lastModified: new Date(c.lastReviewedAt),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const opp of atlas.data.opportunities) {
      dynamicRoutes.push({
        url: `${baseUrl}/opportunities/${opp.slug}`,
        lastModified: new Date(opp.lastReviewedAt),
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  }

  for (const ed of editorialStations) {
    if (!seenStationSlugs.has(ed.slug)) {
      dynamicRoutes.push({
        url: `${baseUrl}/stations/${ed.slug}`,
        lastModified: new Date(`${ed.lastReviewedAt}T00:00:00.000Z`),
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  return [...staticRoutes, ...dynamicRoutes];
}

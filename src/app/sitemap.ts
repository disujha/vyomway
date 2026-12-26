import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/compare-solutions", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/approach", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/developers", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/public-infrastructure", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/partnerships", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

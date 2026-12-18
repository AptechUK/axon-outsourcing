import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { SERVICES } from "@/data/services";
import { SEGMENTS } from "@/data/segments";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/who-we-help",
    "/how-we-work",
    "/security-compliance",
    "/insights",
    "/careers",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/insights" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/services" || route === "/contact" ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const segmentRoutes = SEGMENTS.map((segment) => ({
    url: `${baseUrl}/who-we-help/${segment.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const insightRoutes = INSIGHTS.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.publishedDate),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...segmentRoutes, ...insightRoutes];
}

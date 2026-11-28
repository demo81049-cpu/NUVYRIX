import type { MetadataRoute } from "next";
import { services, siteConfig } from "@/lib/site";

const publicPages = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/kolkata-web-development", priority: 0.9 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...publicPages,
    ...services.map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.8,
    })),
  ].map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));
}

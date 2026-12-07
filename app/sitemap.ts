import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/tv-repair", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/cameras-installation",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/dish-installation",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/iptv-subscriptions",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/warranty-terms",
      priority: 0.5,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/privacy-policy",
      priority: 0.5,
      changeFrequency: "yearly" as const,
    },
  ];

  return routes.map((route) => ({
    url: getCanonicalUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

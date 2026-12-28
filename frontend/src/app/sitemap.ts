import type { MetadataRoute } from "next";

import { TOOL_PAGES } from "@/lib/tool-pages";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fastmediadownload.local").replace(/\/$/, "");

const POLICY_ROUTES = [
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/copyright",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...TOOL_PAGES.map((tool) => ({
      url: `${SITE_URL}/${tool.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...POLICY_ROUTES.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}

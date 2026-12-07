import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!business.siteUrl) return [];
  return [
    { url: business.siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${business.siteUrl}/privasi`, changeFrequency: "yearly", priority: 0.3 },
  ];
}

import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  return business.siteUrl
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${business.siteUrl}/sitemap.xml`, host: business.siteUrl }
    : { rules: { userAgent: "*", disallow: "/" } };
}

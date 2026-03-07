import type { MetadataRoute } from "next";
import { getPortfolioItems } from "@/lib/portfolio";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://videomoment.kr";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getPortfolioItems();

  const portfolioEntries: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${SITE_URL}/portfolio/${item.id}`,
    lastModified: new Date(item.updated_at),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...portfolioEntries,
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

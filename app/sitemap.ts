import { MetadataRoute } from "next"
import { leatherDatabase } from "../lib/leather-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.vtiexports.com"

  const leatherUrls = leatherDatabase.map((item) => ({
    url: `${baseUrl}/leather/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    ...leatherUrls,
  ]
}

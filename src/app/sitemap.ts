import type { MetadataRoute } from "next";

import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // public/read-understood/ — Marketplace listesinin gösterdiği destek ve
    // hukuki sayfalar. Atlassian bu adresleri incelemede doğruluyor.
    ...["", "privacy", "terms", "dpa"].map((yol) => ({
      url: `${site.url}/read-understood/${yol ? `${yol}/` : ""}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: yol ? 0.3 : 0.5,
    })),
  ];
}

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
    {
      // public/karlilik-analizi/index.html — ürünün kendi tanıtım sayfası
      url: `${site.url}/karlilik-analizi/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}

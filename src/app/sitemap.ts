import type { MetadataRoute } from "next";
import { dataset, duyuru, ilSlug, meta } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const sonDerleme = new Date(`${meta.insaTarihi}T00:00:00`);
  const duyuruTarihi = new Date(`${duyuru.yayinTarihi}T00:00:00`);
  return [
    {
      url: SITE_URL,
      lastModified: sonDerleme,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/duyuru/${duyuru.slug}`,
      lastModified: duyuruTarihi,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...dataset.iller.map((il) => ({
      url: `${SITE_URL}/il/${ilSlug(il)}`,
      lastModified: sonDerleme,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/gizlilik`,
      lastModified: sonDerleme,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

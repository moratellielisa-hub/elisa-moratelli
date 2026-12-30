import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { servizi } from "@/lib/servizi";

export const revalidate = 3600;

const BASE = "https://elisamoratelli.it";

// Date reali di ultima modifica: Google ignora i lastmod "sempre oggi".
const UPDATED = new Date("2026-09-09");

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  const ultimo = articles.length > 0 ? new Date(articles[0].date) : UPDATED;

  return [
    { url: BASE, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/servizi`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...servizi.map((s) => ({
      url: `${BASE}/servizi/${s.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${BASE}/edilizia`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/chi-sono`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/per-aziende`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/faq`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: ultimo > UPDATED ? ultimo : UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...articles.map((a) => ({
      url: `${BASE}/blog/${a.slug}`,
      lastModified: new Date(a.updated ?? a.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/contatti`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.2 },
  ];
}
